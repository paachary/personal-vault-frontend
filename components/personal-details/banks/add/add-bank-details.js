import AddEditBankPage from "../common/add-edit-bank-page";

const AddBankDetailsPage = ({ item, data }) => {
    return <AddEditBankPage mode="add" item={item} data={data} />;
};

export default AddBankDetailsPage;
