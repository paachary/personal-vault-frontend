import classes from "./button.module.css";

function ButtonComponent({
    type,
    btnType,
    title,
    className = null,
    children,
    ...restProps
}) {
    let btnClass;

    if (btnType === "add") {
        btnClass = `${classes["add-btn"]}`;
    }

    if (btnType === "delete") {
        btnClass = `${classes["delete-btn"]}`;
    }

    if (btnType === "update") {
        btnClass = `${classes["update-btn"]}`;
    }

    if (btnType === "cancel") {
        btnClass = `${classes["cancel-btn"]}`;
    }

    if (btnType === "save") {
        btnClass = `${classes["save-btn"]}`;
    }

    if (btnType === "back") {
        btnClass = `${classes["back-btn"]}`;
    }

    if (!className) {
        btnClass = `${classes.btn} ${btnClass}`;
    } else {
        btnClass = `${className}`;
    }

    return (
        <button className={`${btnClass}`} type={type} {...restProps}>
            {title}
            {children}
        </button>
    );
}

export default ButtonComponent;
