import AddEditMiscPage from "../common/add-edit-misc-page";

function EditMiscDetailsPage({ item, data, itemSearched }) {
    return (
        <AddEditMiscPage
            mode="edit"
            data={data}
            item={item}
            itemSearched={itemSearched}
        />
    );
}

export default EditMiscDetailsPage;
