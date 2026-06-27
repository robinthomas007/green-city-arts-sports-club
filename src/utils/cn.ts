/**
 * Tiny className combiner — joins truthy class strings with a space.
 * Keeps component markup readable without adding a dependency.
 */
export function cn(...classes: Array<string | false | null | undefined>): string {
  return classes.filter(Boolean).join(' ')
}
