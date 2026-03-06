import AddEditMutualFundPage from "../common/add-edit-mf-page";

function ViewMutualFundDetails({ item, data, itemSearched }) {
    return (
        <AddEditMutualFundPage
            mode="view"
            data={data}
            item={item}
            itemSearched={itemSearched}
        />
    );
}

export default ViewMutualFundDetails;
