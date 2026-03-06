import { useAppSelector } from "./hooks";

export function useNewDetailsData(item) {
    const data = useAppSelector((state) => {
        if (!state.details?.newPersonalDetails) {
            return null;
        }

        if (!state.details?.newItems[`${item}`]) {
            return null;
        }
        return state.details?.newPersonalDetails[
            state.details?.newItems[`${item}`]["component"]
        ];
    });

    return data;
}
