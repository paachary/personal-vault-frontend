import AddEditPassportPage from "../common/add-edit-passport-page";

function AddPassportDetailsPage({ item, data, itemSearched }) {
    return (
        <AddEditPassportPage
            mode="add"
            data={data}
            item={item}
            itemSearched={itemSearched}
        />
    );
}

export default AddPassportDetailsPage;
