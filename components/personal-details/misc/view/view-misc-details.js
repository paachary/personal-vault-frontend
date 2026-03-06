import AddEditMiscPage from "../common/add-edit-misc-page";

function ViewMiscDetails({ item, data, itemSearched }) {
    return (
        <AddEditMiscPage
            mode="view"
            data={data}
            item={item}
            itemSearched={itemSearched}
        />
    );
}

export default ViewMiscDetails;
