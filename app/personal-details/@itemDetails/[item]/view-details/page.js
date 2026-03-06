"use client";

import { use } from "react";
import { useSearchParams } from "next/navigation";

import ItemHeaderPage from "@/components/layout/item-header";
import RowColContainer from "@/components/common/container/row-col-container";
import useDataComponent from "@/hooks/useDataComponent";

function ViewDetails({ params }) {
    const { item } = use(params);

    const searchParam = useSearchParams();

    const itemSearched = searchParam.get("search");

    const [Component, data, isMulti, pk] = useDataComponent(
        item,
        "viewDetails"
    );

    let computedData = data;

    if (itemSearched && computedData && pk) {
        computedData = data?.filter(
            (dt) => dt[pk]?.trim() === itemSearched.trim()
        )[0];
    }

    return (
        <>
            <ItemHeaderPage item={`View ${item}`} />

            {data && isMulti && (
                <RowColContainer
                    style={{
                        display: "flex",
                        flexDirection: "column",
                        alignItems: "center",
                        justifyContent: "center",
                        marginTop: "3rem",
                    }}
                >
                    <Component
                        key="1"
                        data={computedData}
                        item={item}
                        itemSearched={itemSearched}
                    />
                </RowColContainer>
            )}
        </>
    );
}

export default ViewDetails;
