import { useAppSelector } from "./hooks";

export default function useMultiDetailsData(item) {
    const isMulti = useAppSelector((state) => {
        if (!state.details?.items[`${item}`]) {
            return null;
        }
        return state.details.items[`${item}`]["multi"];
    });
    return isMulti;
}
