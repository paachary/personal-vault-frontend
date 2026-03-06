import DeleteItem from "@/components/layout/delete-item";
import DeleteIRTCTCItemDetailsForm from "./delete_irctc_item_details_form";

function DeleteIRCTCItemDetails({
    isModalOpen,
    setIsModalOpen,
    data,
    item,
    itemSearched,
}) {
    return (
        <>
            <DeleteIRTCTCItemDetailsForm item={item} initialData={data}>
                <DeleteItem
                    id={itemSearched}
                    item={item}
                    setIsModalOpen={setIsModalOpen}
                    isModalOpen={isModalOpen}
                    attribute="id"
                    value={itemSearched}
                ></DeleteItem>
            </DeleteIRTCTCItemDetailsForm>
        </>
    );
}

export default DeleteIRCTCItemDetails;
