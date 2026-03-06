function LabelValueItem({ label, value }) {
    return (
        <>
            <div>
                <label>{label}</label>
            </div>
            <div>{value}</div>
        </>
    );
}

export default LabelValueItem;
