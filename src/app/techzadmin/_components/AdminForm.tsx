"use client";

import { useRouter } from "next/navigation";
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  useSyncExternalStore,
  useTransition,
  type ReactNode,
} from "react";

/** Where to go once saved, or what went wrong. */
export type SaveResult = { to: string } | { error: string };

const FormState = createContext({
  pending: false,
  uploading: false,
  /** Adds or removes one running upload. */
  track: (() => {}) as (change: 1 | -1) => void,
});

const never = () => () => {};
/**
 * False until the page's code has loaded. Until then a form would be sent the
 * browser's own way, so its button stays off.
 */
export const useReady = () =>
  useSyncExternalStore(never, () => true, () => false);

export const useFormState = () => useContext(FormState);

/** Holds back Save while a file is still uploading. */
export function useUploading(busy: boolean) {
  const { track } = useContext(FormState);
  useEffect(() => {
    if (!busy) return;
    track(1);
    return () => track(-1);
  }, [busy, track]);
}

/**
 * Every admin form. If a save fails it says why and keeps what was typed,
 * which a plain `<form action>` would clear.
 */
export function AdminForm({
  action,
  className = "space-y-4",
  children,
}: {
  action: (fd: FormData) => Promise<SaveResult>;
  className?: string;
  children: ReactNode;
}) {
  const router = useRouter();
  const [pending, start] = useTransition();
  const [uploads, setUploads] = useState(0);
  const [error, setError] = useState("");
  const errorRef = useRef<HTMLParagraphElement>(null);

  const track = useCallback((change: 1 | -1) => setUploads((n) => n + change), []);
  const state = useMemo(
    () => ({ pending, uploading: uploads > 0, track }),
    [pending, uploads, track],
  );

  useEffect(() => {
    if (error) errorRef.current?.focus();
  }, [error]);

  return (
    <FormState.Provider value={state}>
      <form
        method="post" // never put what was typed in the address bar
        className={className}
        onSubmit={(e) => {
          e.preventDefault();
          if (pending || uploads > 0) return;
          const fd = new FormData(e.currentTarget);
          setError("");
          start(async () => {
            let result: SaveResult;
            try {
              result = await action(fd);
            } catch {
              result = {
                error: "Couldn't reach the site, so nothing was saved. Check your internet and press Save again.",
              };
            }
            if ("error" in result) setError(result.error);
            else router.push(result.to);
          });
        }}
      >
        {children}
        {error && (
          <p
            ref={errorRef}
            tabIndex={-1}
            role="alert"
            className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm font-medium text-red-700"
          >
            {error}
          </p>
        )}
      </form>
    </FormState.Provider>
  );
}
