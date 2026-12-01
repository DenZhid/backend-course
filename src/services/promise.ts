export function taskSource(): string {
  return 'function task(x){ return x < 18 ? Promise.resolve("yes") : Promise.reject("no"); }';
}
