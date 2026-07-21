/**
 * Shared compile-time helpers. Keep runtime surface tiny (`assertNever` only).
 */

declare const __brand: unique symbol;

/** Nominal / opaque wrapper — prevents mixing plain `string` with validated IDs. */
export type Brand<T, B extends string> = T & { readonly [__brand]: B };

/** Expand intersections / mapped types for readable IDE hover. */
export type Prettify<T> = { [K in keyof T]: T[K] } & {};

/**
 * Exhaustiveness helper for `switch` / discriminated unions.
 * Passing a non-`never` value is a compile error.
 */
export function assertNever(value: never, message = "Unexpected value"): never {
  throw new Error(`${message}: ${String(value)}`);
}

/** Cast after a trusted runtime check (prefer Zod / type guards). */
export function brandAs<T, B extends string>(value: T): Brand<T, B> {
  return value as Brand<T, B>;
}
