export function formDataToObject(formData) {
    const obj = {};

    for (let [key, value] of formData.entries()) {
        if (key.includes(".")) {
            const [parent, child] = key.split(".");
            obj[parent] = obj[parent] || {};
            obj[parent][child] = value;
        } else {
            obj[key] = value;
        }
    }

    return obj;
}

export const CustomJSONStringfy = (data) => {
    return data instanceof FormData
        ? JSON.stringify(Object.fromEntries(data.entries()))
        : data;
};

export function hasDataChanged(obj1, obj2) {
    const keys1 = Object.keys(obj1);

    const keys2 = Object.keys(obj2); // If number of keys differ → not equal

    if (keys1.length !== keys2.length) return true; // Check each key/value pair
    for (const key of keys1) {
        if (obj1[key] !== obj2[key]) return true;
    }
    return false;
}

export function getObject(input) {
    const output = {};

    for (const [k, v] of Object.entries(input)) {
        if (k.startsWith("key_")) {
            const index = k.split("_")[1];
            const valueKey = "val_" + index;
            output[v] = input[valueKey];
        }
    }
    return output;
}

export const stripIdFromArrays = (itemsList, data) => {
    const updated = { ...data };

    itemsList.forEach((key) => {
        if (Array.isArray(updated[key])) {
            updated[key] = updated[key].map(({ id, ...rest }) => rest);
        }
    });

    return updated;
};
