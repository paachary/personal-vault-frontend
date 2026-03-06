import DeleteItem from "@/components/layout/delete-item";
import DeletePANDetailsForm from "./delete_pan_details_form";

function DeletePANDetails({ isModalOpen, setIsModalOpen, data, item }) {
    return (
        <>
            <DeletePANDetailsForm item={item} initialData={data}>
                <DeleteItem
                    id={data?.id}
                    item={item}
                    setIsModalOpen={setIsModalOpen}
                    isModalOpen={isModalOpen}
                    attribute="pan_number"
                    value={data?.pan_number}
                ></DeleteItem>
            </DeletePANDetailsForm>
        </>
    );
}

export default DeletePANDetails;
