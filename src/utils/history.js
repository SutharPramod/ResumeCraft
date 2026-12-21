export const MAX_HISTORY_LENGTH = 50;

export function createHistoryState(initialPresent) {
  return {
    past: [],
    present: initialPresent,
    future: [],
  };
}

export function pushHistoryState(state, nextPresent, options = {}) {
  const { coalesce = false, maxLength = MAX_HISTORY_LENGTH } = options;

  if (Object.is(state.present, nextPresent)) {
    return state;
  }

  // When coalescing continuous typing bursts, replace present without growing past stack
  if (coalesce && state.past.length > 0) {
    return {
      past: state.past,
      present: nextPresent,
      future: [],
    };
  }

  const nextPast = [...state.past, state.present];
  const trimmedPast =
    nextPast.length > maxLength
      ? nextPast.slice(nextPast.length - maxLength)
      : nextPast;

  return {
    past: trimmedPast,
    present: nextPresent,
    future: [],
  };
}

export function undoHistoryState(state) {
  if (state.past.length === 0) return state;

  const previous = state.past[state.past.length - 1];
  const newPast = state.past.slice(0, -1);

  return {
    past: newPast,
    present: previous,
    future: [state.present, ...state.future],
  };
}

export function redoHistoryState(state) {
  if (state.future.length === 0) return state;

  const next = state.future[0];
  const newFuture = state.future.slice(1);

  return {
    past: [...state.past, state.present],
    present: next,
    future: newFuture,
  };
}

export function canUndo(state) {
  return state.past.length > 0;
}

export function canRedo(state) {
  return state.future.length > 0;
}
