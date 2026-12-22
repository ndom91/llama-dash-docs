import { useState } from "react";

/**
 * Returns "swap" once `value` has changed, so content doesn't animate on load.
 * Pass undefined until the initial value is known.
 */
export function useSwapClass(value: string | undefined) {
  const [state, setState] = useState({ value, swapped: false });
  if (state.value !== value) {
    setState({ value, swapped: state.value !== undefined });
  }
  return state.swapped ? "swap" : undefined;
}
