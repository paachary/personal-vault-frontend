function TheInput({ inputName, inputType = "text", inputValue, ...restProps }) {
    return (
        <>
            <input
                type={inputType}
                id={inputName}
                name={inputName}
                defaultValue={inputValue}
                {...restProps}
            />
        </>
    );
}

export default TheInput;
