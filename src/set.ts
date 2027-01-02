const BLOCKED = new Set(['__proto__', 'constructor', 'prototype']);

/** Splits `a.b[0]["c.d"]` into its segments. */
function toPath(key: string): string[] {
    const path: string[] = [];
    key.replace(
        /[^.[\]]+|\[(?:(["'])((?:(?!\1)[^\\]|\\.)*?)\1|([^\]]*))\]/g,
        (match: string, quote?: string, quoted?: string, bare?: string) => {
            path.push(quote ? quoted!.replace(/\\(\\)?/g, '$1') : bare ?? match);
            return match;
        }
    );
    return path;
}

/**
 * Set a value at a dot/bracket path, creating missing objects and arrays.
 * Paths containing `__proto__`, `constructor` or `prototype` are ignored.
 *
 * @param target - Object to write into.
 * @param key - The key or dot-notated path.
 * @param value - The value to store.
 * @returns The target object.
 */
export default function set<T extends object>(target: T, key: string, value: unknown): T {
    // An existing literal key such as "a.b" wins over the nested path.
    const path = Object.prototype.hasOwnProperty.call(target, key) ? [key] : toPath(key);
    if (path.length === 0 || path.some((segment) => BLOCKED.has(segment))) {
        return target;
    }

    let node = target as Record<string, any>;
    for (let i = 0; i < path.length - 1; i++) {
        const segment = path[i];
        const child = node[segment];
        if (child === null || (typeof child !== 'object' && typeof child !== 'function')) {
            node[segment] = /^(?:0|[1-9]\d*)$/.test(path[i + 1]) ? [] : {};
        }
        node = node[segment];
    }
    node[path[path.length - 1]] = value;
    return target;
}
