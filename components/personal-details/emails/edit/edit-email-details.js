import AddEditBankPage from "../common/add-edit-email-page";

function EditEmailDetailsPage({ item, data, itemSearched }) {
    return (
        <AddEditBankPage
            mode="edit"
            data={data}
            item={item}
            itemSearched={itemSearched}
        />
    );
}

export default EditEmailDetailsPage;
