import DeleteItem from "@/components/layout/delete-item";
import DeleteMutualFundItemDetailsForm from "./delete_mf_item_details_form";

function DeleteMutualFundItemDetails({
    isModalOpen,
    setIsModalOpen,
    data,
    item,
    itemSearched,
}) {
    return (
        <>
            <DeleteMutualFundItemDetailsForm item={item} initialData={data}>
                <DeleteItem
                    id={itemSearched}
                    item={item}
                    setIsModalOpen={setIsModalOpen}
                    isModalOpen={isModalOpen}
                    attribute="id"
                    value={itemSearched}
                ></DeleteItem>
            </DeleteMutualFundItemDetailsForm>
        </>
    );
}

export default DeleteMutualFundItemDetails;
