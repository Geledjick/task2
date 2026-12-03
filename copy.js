
function deepClone(obj, visited = new WeakMap()) {
    if (obj === null || typeof obj !== "object") {
        return obj;
    }

    if (visited.has(obj)) {
        return visited.get(obj);
    }

    let copy;

    switch (true) {

        case Array.isArray(obj):
            copy = new Array(obj.length);
            break;

        case obj instanceof Date:
            copy = new Date(obj.getTime());
            break;

        case obj instanceof Map:
            copy = new Map();
            break;

        case obj instanceof Set:
            copy = new Set();
            break;

        default:
            copy = Object.create(Object.getPrototypeOf(obj));
            break;
    }

    if (Object.getPrototypeOf(copy) !== Object.getPrototypeOf(obj)) {
        Object.setPrototypeOf(copy, Object.getPrototypeOf(obj));
    }

    visited.set(obj, copy);

    if (obj instanceof Map) {
        for (const [key, value] of obj) {
            copy.set(
                deepClone(key, visited),
                deepClone(value, visited)
            );
        }
    }

    if (obj instanceof Set) {
        for (const value of obj) {
            copy.add(deepClone(value, visited));
        }
    }

    for (const key of Reflect.ownKeys(obj)) {

        const descriptor =
            Object.getOwnPropertyDescriptor(obj, key);

        if ("value" in descriptor) {
            descriptor.value = deepClone(
                descriptor.value,
                visited
            );
        }

        Object.defineProperty(copy, key, descriptor);
    }

    return copy;
}