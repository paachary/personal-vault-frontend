import usePersonalDetailsData from "./usePersonalDetailsData";
import useMultiDetailsData from "./useMutliDetails";
import usePrimaryKeyDetails from "./usePKDetails";
import getComponentMap from "./useComponentMap";

const useDataComponent = (item, operationType) => {
    const data = usePersonalDetailsData(item);

    const isMulti = useMultiDetailsData(item);

    const pk = usePrimaryKeyDetails(item);

    if (item !== undefined && getComponentMap(item)) {
        const Component = getComponentMap(item)[operationType];

        return [Component, data, isMulti, pk];
    }
    return [null, null, null, null];
};

export default useDataComponent;
