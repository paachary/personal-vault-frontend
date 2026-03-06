"use client";

import { useAppDispatch, useAppSelector } from "@/hooks/hooks";
import usePersonalDetailsData from "@/hooks/usePersonalDetailsData";
import { getPersonalDetails } from "@/lib/actions/personal-details";
import { sortDataArrays } from "@/util/sort-data";
import { SORTING_RULES } from "@/util/sorting-rules";
import { getReportsData } from "@/util/util";
import { trimStringsInObject } from "@/util/validate-text";
import { useQuery } from "@tanstack/react-query";
import { redirect } from "next/navigation";
import { useEffect } from "react";

export default function DataFetching({ children }) {
    const token = useAppSelector((state) => state.auth.token);
    const isAuthenticated = useAppSelector(
        (state) => state.auth.isAuthenticated
    );
    const { data: personalDetailsdata } = useQuery({
        queryKey: ["personalDetailsData"],
        queryFn: () => getPersonalDetails(token),
        refetchOnMount: "always",
        enabled: !!token,
    });
    if (!isAuthenticated) {
        redirect("/login");
    }

    const personalDetails = trimStringsInObject(personalDetailsdata);

    // Sort arrays in personalDetails
    const sortedPersonalDetails = sortDataArrays(
        personalDetails,
        SORTING_RULES
    );

    const dispatch = useAppDispatch();

    useEffect(() => {
        dispatch({ type: "details/setItemsList" });

        dispatch({
            type: "details/setPersonalDetails",
            payload: sortedPersonalDetails ?? sortedPersonalDetails,
        });

        dispatch({
            type: "auth/setUserData",
            payload: {
                user_name: sortedPersonalDetails?.user_name,
                first_name: sortedPersonalDetails?.first_name,
                last_name: sortedPersonalDetails?.last_name,
                email: sortedPersonalDetails?.email,
                date_of_birth: sortedPersonalDetails?.date_of_birth,
                mobile_number: sortedPersonalDetails?.mobile_number,
                is_admin: sortedPersonalDetails?.is_admin,
                address: sortedPersonalDetails?.address,
            },
        });
    }, [dispatch, sortedPersonalDetails]);

    const miscData = usePersonalDetailsData("Misc");

    const items = useAppSelector((state) => state.details.items);

    const itemsList = useAppSelector((state) => state.details.itemsList);

    const [newItems, newItemsList, newPersonalDetails] = getReportsData(
        sortedPersonalDetails,
        miscData,
        items,
        itemsList
    );

    useEffect(() => {
        dispatch({
            type: "details/setNewPersonalData",
            payload: newPersonalDetails,
        });

        dispatch({
            type: "details/setNewItemsList",
            payload: newItemsList,
        });

        dispatch({
            type: "details/setNewItems",
            payload: newItems,
        });
    }, [dispatch, newItems, newItemsList, newPersonalDetails]);

    return <>{children}</>;
}
