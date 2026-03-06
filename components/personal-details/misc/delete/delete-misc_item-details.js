import DeleteItem from "@/components/layout/delete-item";

import DeleteMiscItemDetailsForm from "./delete_misc_item_details_form";

function DeleteMiscItemDetails({
    isModalOpen,
    setIsModalOpen,
    data,
    item,
    itemSearched,
}) {
    return (
        <>
            <DeleteMiscItemDetailsForm item={item} initialData={data}>
                <DeleteItem
                    id={itemSearched}
                    item={item}
                    setIsModalOpen={setIsModalOpen}
                    isModalOpen={isModalOpen}
                    attribute="id"
                    value={itemSearched}
                ></DeleteItem>
            </DeleteMiscItemDetailsForm>
        </>
    );
}

export default DeleteMiscItemDetails;
