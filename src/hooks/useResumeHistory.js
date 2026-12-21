import { useCallback, useEffect, useRef, useState } from 'react';
import {
  canRedo,
  canUndo,
  createHistoryState,
  pushHistoryState,
  redoHistoryState,
  undoHistoryState,
} from '../utils/history.js';

const COALESCE_WINDOW_MS = 600;

export function useResumeHistory(initialResume) {
  const [history, setHistory] = useState(() => createHistoryState(initialResume));

  const lastGroupRef = useRef(null);

  const updateResume = useCallback((updater, options = {}) => {
    const { groupKey, immediate = false } = options;
    const now = Date.now();

    const shouldCoalesce =
      !immediate &&
      Boolean(groupKey) &&
      lastGroupRef.current !== null &&
      lastGroupRef.current.key === groupKey &&
      now - lastGroupRef.current.timestamp < COALESCE_WINDOW_MS;

    if (immediate || !groupKey) {
      lastGroupRef.current = null;
    } else {
      lastGroupRef.current = { key: groupKey, timestamp: now };
    }

    setHistory((prev) => {
      const nextPresent =
        typeof updater === 'function' ? updater(prev.present) : updater;
      return pushHistoryState(prev, nextPresent, { coalesce: shouldCoalesce });
    });
  }, []);

  const undo = useCallback(() => {
    lastGroupRef.current = null;
    setHistory((prev) => undoHistoryState(prev));
  }, []);

  const redo = useCallback(() => {
    lastGroupRef.current = null;
    setHistory((prev) => redoHistoryState(prev));
  }, []);

  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.isComposing) return;
      const isModifier = event.ctrlKey || event.metaKey;
      if (!isModifier || event.altKey) return;

      const key = event.key.toLowerCase();
      if (key === 'z' && !event.shiftKey) {
        event.preventDefault();
        undo();
      } else if (key === 'y' || (key === 'z' && event.shiftKey)) {
        event.preventDefault();
        redo();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [undo, redo]);

  return {
    resume: history.present,
    updateResume,
    undo,
    redo,
    canUndo: canUndo(history),
    canRedo: canRedo(history),
    historyLength: history.past.length,
    futureLength: history.future.length,
  };
}
