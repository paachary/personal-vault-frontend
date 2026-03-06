const TheLabel = ({ inputName, title, ...restProps }) => {
    return (
        <>
            <label htmlFor={inputName} {...restProps}>
                {title}
            </label>
        </>
    );
};

export default TheLabel;
