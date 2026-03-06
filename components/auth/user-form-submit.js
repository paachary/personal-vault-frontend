import ButtonComponent from "../common/button/button";
import Error from "../error/page";

function UserFormSubmit({
    pending,
    type,
    errors,
    loginError,
    children,
    ...props
}) {
    let btnText = "";
    if (type === "login") {
        btnText = (
            <>
                <button type="submit" disabled={pending} {...props}>
                    {pending ? "Logging in..." : "Login"}
                </button>

                <p className="note">
                    Ensure you are on a trusted network before logging in.
                </p>
            </>
        );
    } else if (type === "register") {
        btnText = (
            <>
                <div className="btn-container">
                    <ButtonComponent
                        title="Reset"
                        btnType="cancel"
                        disabled={pending}
                        type="reset"
                    />

                    <ButtonComponent
                        title={pending ? "Register User..." : "Register"}
                        btnType="save"
                        disabled={pending}
                        type="submit"
                    />
                </div>
            </>
        );
    }

    return (
        <>
            {btnText}
            {errors && <Error errors={errors} />}
            {loginError && <Error errors={loginError} />}
        </>
    );
}
export default UserFormSubmit;
