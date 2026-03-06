import DeleteItem from "@/components/layout/delete-item";
import DeleteAadhaarDetailsForm from "./delete_aadhaar_details_form";

function DeleteAdhaarDetails({ isModalOpen, setIsModalOpen, data, item }) {
    return (
        <>
            <DeleteAadhaarDetailsForm item={item} initialData={data}>
                <DeleteItem
                    id={data?.id}
                    item={item}
                    setIsModalOpen={setIsModalOpen}
                    isModalOpen={isModalOpen}
                    attribute="aadhaar_number"
                    value={data?.aadhaar_number}
                ></DeleteItem>
            </DeleteAadhaarDetailsForm>
        </>
    );
}

export default DeleteAdhaarDetails;
