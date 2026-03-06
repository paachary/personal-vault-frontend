"use server";

import Api from "@/lib/Api";
import { CustomJSONStringfy, hasDataChanged } from "@/util/validate-object";

export const serverAction = async (
    action = "update",
    formData,
    token,
    apiEndPoint,
    initialData
) => {
    let data = formData;

    if (action === "update" || action == "add" || action === "delete") {
        data = CustomJSONStringfy(formData);
    }
    try {
        if (apiEndPoint) {
            let response = "";
            if (data) {
                if (action === "add") {
                    response = await Api(token).post(apiEndPoint, data);
                } else if (action === "update") {
                    let modified = true;
                    if (initialData) {
                        modified = hasDataChanged(
                            typeof data !== "object" ? JSON.parse(data) : data,
                            initialData
                        );
                    }
                    if (modified) {
                        response = await Api(token).put(apiEndPoint, data);
                    } else {
                        return {
                            message: [
                                `No change in data.
                                No update performed!`,
                            ],
                            error: [
                                `No change in data.
                                No update performed!`,
                            ],
                            success: false,
                            warning: true,
                            user_name: null,
                        };
                    }
                } else if (action === "delete") {
                    response = await Api(token).delete(apiEndPoint, {
                        data,
                    });
                } else {
                    response = null;
                }
            } else {
                return {
                    message: [
                        `Invalid Operation! Please check with your administrator!`,
                    ],
                    error: [
                        `Invalid Operation! Please check with your administrator!`,
                    ],
                    success: false,
                    warning: true,
                    user_name: null,
                };
            }

            return {
                message: [response.data.message],
                error: null,
                success: true,
                user_name: response.data.userId,
            };
        } else {
            return {
                message: ["Api end point is not specified!"],
                error: ["Api end point is not specified!"],
                success: false,
                warning: true,
                user_name: null,
            };
        }
    } catch (error) {
        return {
            message: [`${error?.response?.data?.error}`],
            error: [`${error?.response?.data?.error}`],
            success: false,
            warning: true,
            user_name: null,
        };
    }
};
