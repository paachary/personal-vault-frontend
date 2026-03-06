"use client";

import useDataComponent from "@/hooks/useDataComponent";
import { useSearchParams } from "next/navigation";
import { use, useState } from "react";

function DeleteItemPage({ params }) {
    const [isModalOpen, setIsModalOpen] = useState(true);

    const { item } = use(params);

    const searchParam = useSearchParams();

    const itemSearched = searchParam.get("search");

    const [Component, data, isMulti, pk] = useDataComponent(item, "delete");

    let computedData = data;

    if (itemSearched) {
        computedData = data.filter(
            (dt) => dt[pk].trim() === itemSearched.trim()
        )[0];
    }

    return (
        <>
            {data && !isMulti && isModalOpen && (
                <Component
                    key="1"
                    data={computedData[0]}
                    isModalOpen={isModalOpen}
                    setIsModalOpen={setIsModalOpen}
                    item={item}
                />
            )}

            {data && isMulti && isModalOpen && (
                <Component
                    key="1"
                    data={computedData[0]}
                    isModalOpen={isModalOpen}
                    setIsModalOpen={setIsModalOpen}
                    item={item}
                    itemSearched={itemSearched}
                />
            )}
        </>
    );
}

export default DeleteItemPage;
