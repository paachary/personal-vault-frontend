import AddEditBankPage from "../common/add-edit-bank-page";

function EditBankDetailsPage({ item, data, itemSearched }) {
    return (
        <AddEditBankPage
            mode="edit"
            data={data}
            item={item}
            itemSearched={itemSearched}
        />
    );
}

export default EditBankDetailsPage;
