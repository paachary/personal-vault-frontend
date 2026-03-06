import DeleteItem from "@/components/layout/delete-item";
import DeleteBankItemDetailsForm from "./delete_bank_item_details_form";

function DeleteBankItemDetails({
    isModalOpen,
    setIsModalOpen,
    data,
    item,
    itemSearched,
}) {
    return (
        <>
            <DeleteBankItemDetailsForm item={item} initialData={data}>
                <DeleteItem
                    id={itemSearched}
                    item={item}
                    setIsModalOpen={setIsModalOpen}
                    isModalOpen={isModalOpen}
                    attribute="id"
                    value={itemSearched}
                ></DeleteItem>
            </DeleteBankItemDetailsForm>
        </>
    );
}

export default DeleteBankItemDetails;
