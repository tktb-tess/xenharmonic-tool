export function __set_tag<T>(o: T, name: string) {
  Object.defineProperty(o, Symbol.toStringTag, { value: name, enumerable: true });
}
