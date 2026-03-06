import AddEditBankPage from "../common/add-edit-bank-page";

function ViewBankDetails({ item, data, itemSearched }) {
    return (
        <AddEditBankPage
            mode="view"
            data={data}
            item={item}
            itemSearched={itemSearched}
        />
    );
}

export default ViewBankDetails;
