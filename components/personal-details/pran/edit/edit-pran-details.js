import AddEditPRANPage from "../common/add-edit-pran-page";

function EditPRANDetailsPage({ item, data }) {
    return <AddEditPRANPage mode="edit" data={data} item={item} />;
}

export default EditPRANDetailsPage;
