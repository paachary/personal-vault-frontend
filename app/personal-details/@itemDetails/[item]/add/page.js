"use client";

import { use } from "react";

import ItemHeaderPage from "@/components/layout/item-header";
import RowColContainer from "@/components/common/container/row-col-container";
import useDataComponent from "@/hooks/useDataComponent";

function AddItemPage({ params }) {
    const { item } = use(params);

    const [Component] = useDataComponent(item, "add");

    return (
        <>
            <ItemHeaderPage item={`Add ${item}`} />
            <RowColContainer
                style={{
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    justifyContent: "center",
                    marginTop: "3rem",
                }}
            >
                <Component key="1" item={item} />
            </RowColContainer>
        </>
    );
}

export default AddItemPage;
