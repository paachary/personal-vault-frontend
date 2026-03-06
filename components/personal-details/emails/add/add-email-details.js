import AddEditEmailPage from "../common/add-edit-email-page";

const AddEmailDetailsPage = ({ item, data }) => {
    return <AddEditEmailPage mode="add" item={item} data={data} />;
};

export default AddEmailDetailsPage;
