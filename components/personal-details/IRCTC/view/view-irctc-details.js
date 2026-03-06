import AddEditIRCTCPage from "../common/add-edit-irctc-page";

function ViewIRCTCDetails({ item, data, itemSearched }) {
    return (
        <AddEditIRCTCPage
            mode="view"
            data={data}
            item={item}
            itemSearched={itemSearched}
        />
    );
}

export default ViewIRCTCDetails;
