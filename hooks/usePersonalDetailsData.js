import { useAppSelector } from "./hooks";

export default function usePersonalDetailsData(item) {
    const data = useAppSelector((state) => {
        if (!state.details?.personalDetails) {
            return null;
        }

        if (!state.details?.items[`${item}`]) {
            return null;
        }
        return state.details?.personalDetails[
            state.details?.items[`${item}`]["component"]
        ];
    });

    return data;
}
