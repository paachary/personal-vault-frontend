import DeleteItem from "@/components/layout/delete-item";
import DeletePRANDetailsForm from "./delete_pran_details_form";

function DeletePRANDetails({ isModalOpen, setIsModalOpen, data, item }) {
    return (
        <>
            <DeletePRANDetailsForm>
                <DeleteItem
                    id={data?.id}
                    item={item}
                    setIsModalOpen={setIsModalOpen}
                    isModalOpen={isModalOpen}
                    attribute="pran_number"
                    value={data?.pran_number}
                ></DeleteItem>
            </DeletePRANDetailsForm>
        </>
    );
}

export default DeletePRANDetails;
