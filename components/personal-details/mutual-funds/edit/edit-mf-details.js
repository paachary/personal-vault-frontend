import AddEditMutualFundPage from "../common/add-edit-mf-page";

function EditMutualFundDetailsPage({ item, data, itemSearched }) {
    return (
        <AddEditMutualFundPage
            mode="edit"
            data={data}
            item={item}
            itemSearched={itemSearched}
        />
    );
}

export default EditMutualFundDetailsPage;
