"use client";

import { use } from "react";

import ItemHeaderPage from "@/components/layout/item-header";
import RowColContainer from "@/components/common/container/row-col-container";
import useDataComponent from "@/hooks/useDataComponent";
import { useSearchParams } from "next/navigation";

function EditItemPage({ params }) {
    const { item } = use(params);

    const searchParam = useSearchParams();

    const itemSearched = searchParam.get("search");

    const [Component, data, isMulti, pk] = useDataComponent(item, "edit");

    let computedData = data;

    if (itemSearched) {
        computedData = data.filter(
            (dt) => dt[pk].trim() === itemSearched.trim()
        )[0];
    }

    return (
        <>
            <ItemHeaderPage item={`Edit ${item}`} />

            {data && !isMulti && (
                <RowColContainer
                    style={{
                        display: "flex",
                        flexDirection: "column",
                        alignItems: "center",
                        justifyContent: "center",
                        marginTop: "3rem",
                    }}
                >
                    <Component key="1" data={computedData[0]} item={item} />
                </RowColContainer>
            )}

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

export default EditItemPage;
