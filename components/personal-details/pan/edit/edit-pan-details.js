import AddEditPanPage from "../common/add-edit-pan-page";

function EditPanDetailsPage({ item, data }) {
    return <AddEditPanPage mode="edit" data={data} item={item} />;
}

export default EditPanDetailsPage;
