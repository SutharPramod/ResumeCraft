import { useCallback, useEffect, useRef, useState } from 'react';
import {
  serializeResumeDocument,
  STORAGE_KEY,
  validateAndNormalizeResume,
} from '../utils/storage.js';

const AUTOSAVE_DEBOUNCE_MS = 550;

export function useAutosave(resume, options = {}) {
  const [saveStatus, setSaveStatus] = useState('saved');
  const [lastSavedAt, setLastSavedAt] = useState(null);
  const [storageWarning, setStorageWarning] = useState(
    options.hadCorruptedInitialData
      ? 'Previous saved data was unreadable and has been safely recovered with default sample content.'
      : null
  );

  const isFirstRenderRef = useRef(true);
  const debounceTimerRef = useRef(null);
  const latestResumeRef = useRef(resume);
  latestResumeRef.current = resume;

  const persistNow = useCallback((target) => {
    const validated = validateAndNormalizeResume(target);
    if (!validated) {
      setSaveStatus('error');
      return false;
    }

    try {
      setSaveStatus('saving');
      const serialized = serializeResumeDocument(validated);
      localStorage.setItem(STORAGE_KEY, serialized);
      setLastSavedAt(new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }));
      setSaveStatus('saved');
      return true;
    } catch {
      setSaveStatus('error');
      return false;
    }
  }, []);

  useEffect(() => {
    if (isFirstRenderRef.current) {
      isFirstRenderRef.current = false;
      // Do not overwrite corrupted storage blindly on first mount unless user edits;
      // if storage was empty, persist initial sample state cleanly.
      if (!options.hadCorruptedInitialData) {
        try {
          if (!localStorage.getItem(STORAGE_KEY)) {
            localStorage.setItem(STORAGE_KEY, serializeResumeDocument(resume));
          }
          setSaveStatus('saved');
        } catch {
          setSaveStatus('error');
        }
      }
      return;
    }

    setSaveStatus('unsaved');

    if (debounceTimerRef.current !== null) {
      window.clearTimeout(debounceTimerRef.current);
    }

    debounceTimerRef.current = window.setTimeout(() => {
      persistNow(latestResumeRef.current);
      debounceTimerRef.current = null;
    }, AUTOSAVE_DEBOUNCE_MS);

    return () => {
      if (debounceTimerRef.current !== null) {
        window.clearTimeout(debounceTimerRef.current);
      }
    };
  }, [resume, persistNow, options.hadCorruptedInitialData]);

  const forceSave = useCallback(() => {
    if (debounceTimerRef.current !== null) {
      window.clearTimeout(debounceTimerRef.current);
      debounceTimerRef.current = null;
    }
    return persistNow(latestResumeRef.current);
  }, [persistNow]);

  const dismissWarning = useCallback(() => {
    setStorageWarning(null);
  }, []);

  return {
    saveStatus,
    lastSavedAt,
    storageWarning,
    dismissWarning,
    forceSave,
  };
}
