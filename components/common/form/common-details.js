import useEntityMutation from "@/hooks/useEntityMutation";
import { useState } from "react";
import CommonForm from "./common-form";
import { validateInputs } from "@/util/validate-inputs";
import Error from "@/components/error/page";
import { usePathname } from "next/navigation";
import { useAppDispatch } from "@/hooks/hooks";
import { trimFormDataStrings } from "@/util/validate-text";

export default function CommonDetailsFunction({
    item,
    initialData,
    actionFn,
    returnURL,
    children,
}) {
    const pathname = usePathname();

    const parts = pathname.split("/");

    parts.pop();
    const newPath = parts.join("/");

    const dispatch = useAppDispatch();

    dispatch({
        type: "common/setRedirectURL",
        payload: newPath,
    });

    const [errors, setErrors] = useState();
    const {
        handleSubmit,
        mutation,
        errors: mutationErrors,
    } = useEntityMutation(actionFn, returnURL, item);

    function handleFormSubmit(event) {
        if (mutationErrors) {
            setErrors(mutationErrors);
            event.preventDefault();
            return;
        }

        const formData = new FormData(event.currentTarget);
        const editedFormData = trimFormDataStrings(formData);
        const err = validateInputs(editedFormData);
        if (err && err.length > 0) {
            setErrors(err);
            event.preventDefault();
        } else {
            handleSubmit(event, editedFormData, initialData);
        }
    }
    return (
        <CommonForm
            item={item}
            onSubmit={handleFormSubmit}
            isPending={mutation.isPending}
            route={returnURL}
        >
            {children}
            <Error errors={errors} />
        </CommonForm>
    );
}
