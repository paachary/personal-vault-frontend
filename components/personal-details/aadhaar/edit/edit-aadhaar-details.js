import AddEditAadhaarPage from "../common/add-edit-aadhaar-page";

function EditAadhaarDetailsPage({ item, data }) {
    return <AddEditAadhaarPage mode="edit" data={data} item={item} />;
}

export default EditAadhaarDetailsPage;
