import classes from "./layout.module.css";

function RegisterUserLayoutPage({ children }) {
    return (
        <div className={classes["register-layout-container"]}>{children}</div>
    );
}
export default RegisterUserLayoutPage;
