/**
 * Sorts an array of objects based on a specified field
 * @param {Array} array - Array to sort
 * @param {string} field - Field name to sort by
 * @param {string} order - 'asc' or 'desc' (default: 'asc')
 * @returns {Array} - Sorted array
 */
export function sortArrayByField(array, field, order = "asc") {
    if (!Array.isArray(array) || array.length === 0) return array;

    return [...array].sort((a, b) => {
        const aValue = a[field];
        const bValue = b[field];

        // Handle null/undefined values
        if (aValue == null) return 1;
        if (bValue == null) return -1;

        // Compare values
        if (typeof aValue === "string" && typeof bValue === "string") {
            return order === "asc"
                ? aValue.localeCompare(bValue)
                : bValue.localeCompare(aValue);
        }

        if (order === "asc") {
            return aValue < bValue ? -1 : aValue > bValue ? 1 : 0;
        } else {
            return aValue > bValue ? -1 : aValue < bValue ? 1 : 0;
        }
    });
}

/**
 * Sorts arrays within an object based on predefined sorting rules
 * @param {Object} data - Data object containing arrays
 * @param {Object} sortingRules - Object mapping array keys to sort config
 * @returns {Object} - Data with sorted arrays
 */
export function sortDataArrays(data, sortingRules) {
    if (!data || typeof data !== "object") return data;

    const sortedData = { ...data };

    Object.entries(sortingRules).forEach(([key, config]) => {
        if (Array.isArray(sortedData[key]) && sortedData[key].length > 0) {
            sortedData[key] = sortArrayByField(
                sortedData[key],
                config.field,
                config.order || "asc"
            );
        }
    });

    return sortedData;
}
