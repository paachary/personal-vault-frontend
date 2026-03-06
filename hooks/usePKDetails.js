import { useAppSelector } from "./hooks";

export default function usePrimaryKeyDetails(item) {
    const pkDetails = useAppSelector((state) => {
        if (!state.details?.items[`${item}`]) {
            return null;
        }
        return state.details.items[`${item}`]["pk"];
    });
    return pkDetails;
}
