"use client";

import { useAppSelector } from "@/hooks/hooks";

import { useNewDetailsData } from "@/hooks/useReportsData";

import BaseReportPage from "@/components/report/base-report";

export default function DisplayReportPage() {
    const userDocument = useAppSelector(
        (state) => state.details.newPersonalDetails,
    );
    const newItems = useAppSelector((state) => state.details.newItems);

    const itemsList = useAppSelector((state) => state.details.newItemsList);

    return (
        <>
            <BaseReportPage
                newItems={newItems}
                userDocument={userDocument}
                itemsList={itemsList}
                fn={useNewDetailsData}
            />
        </>
    );
}
