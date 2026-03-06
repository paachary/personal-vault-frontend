import classes from "./input.module.css";

function InputPage({ label, name, value, placeholder, type, ...restProps }) {
    return (
        <>
            <div className={classes["form-group"]}>
                <label htmlFor={name}>{label}</label>
                <input
                    type={type}
                    id={name}
                    name={name}
                    placeholder={placeholder}
                    defaultValue={value}
                    {...restProps}
                />
            </div>
        </>
    );
}

export default InputPage;
