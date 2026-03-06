import AddEditPassportPage from "../common/add-edit-passport-page";

function ViewPassportetails({ item, data, itemSearched }) {
    return (
        <AddEditPassportPage
            mode="view"
            data={data}
            item={item}
            itemSearched={itemSearched}
        />
    );
}

export default ViewPassportetails;
