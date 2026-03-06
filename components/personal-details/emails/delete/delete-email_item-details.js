import DeleteItem from "@/components/layout/delete-item";
import DeleteEmailItemDetailsForm from "./delete_email_item_details_form";

function DeleteEmailItemDetails({
    isModalOpen,
    setIsModalOpen,
    data,
    item,
    itemSearched,
}) {
    return (
        <>
            <DeleteEmailItemDetailsForm item={item} initialData={data}>
                <DeleteItem
                    id={itemSearched}
                    item={item}
                    setIsModalOpen={setIsModalOpen}
                    isModalOpen={isModalOpen}
                    attribute="id"
                    value={itemSearched}
                ></DeleteItem>
            </DeleteEmailItemDetailsForm>
        </>
    );
}

export default DeleteEmailItemDetails;
