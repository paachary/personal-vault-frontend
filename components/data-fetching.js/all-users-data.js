"use client";

import { useAppDispatch, useAppSelector } from "@/hooks/hooks";
import { getAllUsersData } from "@/lib/actions/user";
import { sortDataArrays } from "@/util/sort-data";
import { SORTING_RULES } from "@/util/sorting-rules";
import { getReportsData } from "@/util/util";
import { stripIdFromArrays } from "@/util/validate-object";
import { useQuery } from "@tanstack/react-query";
import { redirect } from "next/navigation";
import { useEffect, useMemo } from "react";

export default function AllUsersData({ children }) {
    const dispatch = useAppDispatch();
    const token = useAppSelector((state) => state.auth.token);
    const isAuthenticated = useAppSelector(
        (state) => state.auth.isAuthenticated
    );

    // Call hooks unconditionally
    const { data } = useQuery({
        queryKey: ["getAllUsersData"],
        queryFn: () => getAllUsersData(token),
        refetchOnMount: "always",
        enabled: !!token, // Prevents the query from running if token is falsy
    });

    const items = useAppSelector((state) => state.details.items);
    const itemsList = useAppSelector((state) => state.details.itemsList);

    // Ensure useMemo is called unconditionally
    const { usersData, newItems, newItemsList } = useMemo(() => {
        if (!data) {
            return {
                usersData: {},
                newItems: [],
                newItemsList: [],
            };
        }

        const usersDataLocal = {};
        const newItemsLocal = [];
        const newItemsListLocal = [];

        data.forEach((item) => {
            // Sort arrays in item before processing
            const sortedItem = sortDataArrays(item, SORTING_RULES);

            const [nItems, nItemsList, nPersonalDetails] = getReportsData(
                sortedItem,
                sortedItem["misc_details"],
                items,
                itemsList
            );

            delete nPersonalDetails["misc_details"];

            const cleaned = stripIdFromArrays(
                Object.keys(nPersonalDetails),
                nPersonalDetails
            );

            usersDataLocal[item.user_name] = cleaned;
            newItemsListLocal[item.user_name] = nItemsList;
            const localitems = {};

            Object.keys(cleaned).forEach((key) => {
                if (Array.isArray(cleaned[key])) {
                    const item = nItemsList.filter((item) => {
                        let localKey = key;
                        if (key === "bank_details") localKey = "banks";
                        if (key === "mutual_funds") localKey = "mfs";
                        if (key === "passport_details") localKey = "passports";
                        return localKey
                            .toLocaleLowerCase()
                            .includes(item.toLocaleLowerCase());
                    });

                    localitems[item] = {
                        component: key,
                    };
                }
            });

            // Merge items into localitems, excluding "Misc" and not overriding existing keys
            Object.entries(items).forEach(([itemKey, itemValue]) => {
                // Skip "Misc" entry
                if (itemKey === "Misc") return;

                // Only add if this key doesn't already exist in localitems
                if (!localitems[itemKey]) {
                    localitems[itemKey] = {
                        component: itemValue.component,
                    };
                }
            });

            newItemsLocal[item.user_name] = localitems;
        });

        return {
            usersData: usersDataLocal,
            newItems: newItemsLocal,
            newItemsList: newItemsListLocal,
        };
    }, [data, items, itemsList]);

    useEffect(() => {
        dispatch({
            type: "details/setUsersData",
            payload: usersData,
        });

        dispatch({
            type: "details/setNewItemsList",
            payload: newItemsList,
        });

        dispatch({
            type: "details/setNewItems",
            payload: newItems,
        });
    }, [dispatch, newItems, newItemsList, usersData]);

    // Redirect if not authenticated
    if (!isAuthenticated) {
        redirect("/login");
    }

    // Render nothing until the token is available
    if (!token) {
        return <>{children}</>; // Still render children to maintain hook order
    }

    return <>{children}</>;
}
