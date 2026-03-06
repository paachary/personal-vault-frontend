import DeleteItem from "@/components/layout/delete-item";
import DeletePassportDetailsForm from "./delete_passport_details_form";

function DeletePassportDetails({
    isModalOpen,
    setIsModalOpen,
    data,
    item,
    itemSearched,
}) {
    return (
        <>
            <DeletePassportDetailsForm item={item} initialData={data}>
                <DeleteItem
                    id={itemSearched}
                    item={item}
                    setIsModalOpen={setIsModalOpen}
                    isModalOpen={isModalOpen}
                    attribute="id"
                    value={itemSearched}
                ></DeleteItem>
            </DeletePassportDetailsForm>
        </>
    );
}

export default DeletePassportDetails;
