import AddEditIRCTCPage from "../common/add-edit-irctc-page";

function EditIRCTCDetailsPage({ item, data, itemSearched }) {
    return (
        <AddEditIRCTCPage
            mode="edit"
            data={data}
            item={item}
            itemSearched={itemSearched}
        />
    );
}

export default EditIRCTCDetailsPage;
