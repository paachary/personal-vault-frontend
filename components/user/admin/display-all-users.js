"use client";

import { useAppSelector } from "@/hooks/hooks";

import DisplayAllUsersAccordionPage from "./display-all-users-accordion";

export default function DisplayAllUsersPage({}) {
    const usersData = useAppSelector((state) => state.details.usersData);
    const userCount = Object.keys(usersData).length;

    return (
        <DisplayAllUsersAccordionPage
            usersData={usersData}
            key={userCount}
        ></DisplayAllUsersAccordionPage>
    );
}
