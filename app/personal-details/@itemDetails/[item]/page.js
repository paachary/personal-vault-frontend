"use client";

import classes from "./styles.module.css";

import { use, useEffect } from "react";

import { useAppDispatch } from "@/hooks/hooks";

import ItemHeaderPage from "@/components/layout/item-header";

import NavigationLink from "@/components/navigation/nav-link";
import UserDetailsPage from "@/components/personal-details/users/user-details";
import RowColContainer from "@/components/common/container/row-col-container";
import useDataComponent from "@/hooks/useDataComponent";
import NoSelectedItemPage from "../no-selected-item";

function ItemPage({ params }) {
    const dispatch = useAppDispatch();

    useEffect(() => {
        dispatch({ type: "common/resetStatus" });
        dispatch({
            type: "common/setRedirectURL",
            payload: `/personal-details`,
        });
    }, [dispatch]);

    const { item } = use(params);

    const [Component, data, isMulti] = useDataComponent(item, "view");

    const showAddButton = data === undefined ? true : false;

    return (
        <div className={classes["main-container"]}>
            {Component && <ItemHeaderPage item={`View ${item}`} />}
            {!Component && <NoSelectedItemPage />}

            {!showAddButton && !isMulti && (
                <div className="btn-container">
                    <NavigationLink
                        type="button"
                        btnType="update"
                        href={`/personal-details/${item}/edit`}
                        title="Edit"
                    ></NavigationLink>

                    <NavigationLink
                        type="button"
                        btnType="delete"
                        href={`/personal-details/${item}/delete`}
                        title="Delete"
                    ></NavigationLink>
                </div>
            )}
            {(showAddButton || isMulti) && (
                <div className="btn-container">
                    <NavigationLink
                        type="button"
                        btnType="add"
                        href={`/personal-details/${item}/add`}
                        title="Add"
                    ></NavigationLink>
                </div>
            )}
            {data && (
                <div
                    style={{
                        display: "flex",
                        flexDirection: "column",
                        alignItems: "center",
                        justifyContent: "center",
                        marginTop: "2rem",
                        gap: "3rem",
                    }}
                >
                    <UserDetailsPage />
                    {!isMulti && (
                        <RowColContainer>
                            <Component key="1" data={data} item={item} />
                        </RowColContainer>
                    )}

                    {isMulti && (
                        <RowColContainer
                            style={{
                                overflowY: "scroll",
                                height: "500px",
                                overlowX: "hidden",
                            }}
                        >
                            <Component key="1" data={data} item={item} />
                        </RowColContainer>
                    )}
                </div>
            )}
        </div>
    );
}

export default ItemPage;
