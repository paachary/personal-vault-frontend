import Reports from "@/components/report/page";
import { useState } from "react";

// Safe helper to extract component key
function getComponentKey(newItems, user, item) {
    // Check if user exists in newItems
    if (!newItems) return undefined;

    // Check if item exists for that user
    const entry = newItems[item];
    if (!entry || typeof entry !== "object") return undefined;

    // Get first value from the entry object
    const values = Object.values(entry);
    return values.length > 0 ? values[0] : undefined;
}

export default function AdminItemWiseReport({
    user,
    data,
    newItems,
    newItemsList,
}) {
    const [open, setOpen] = useState(newItemsList.map((newItem) => false));

    return (
        <>
            <ul
                style={{
                    listStyle: "none",
                    height: "500px",
                    overflowY: "auto",
                }}
            >
                {newItemsList.map((newItem, iChild) => {
                    return (
                        <li key={iChild}>
                            <Reports
                                key={iChild}
                                item={newItem}
                                open={open}
                                index={iChild}
                                setOpen={setOpen}
                                data={
                                    getComponentKey(newItems, user, newItem)
                                        ? data?.[
                                              getComponentKey(
                                                  newItems,
                                                  user,
                                                  newItem
                                              )
                                          ]
                                        : undefined
                                }
                            />
                        </li>
                    );
                })}
            </ul>
        </>
    );
}
