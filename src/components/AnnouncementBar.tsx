"use client";

import { useSyncExternalStore } from "react";

export type AnnouncementBarProps = {
  message: string;
  href?: string;
  actionLabel?: string;
  dismissible?: boolean;
  storageKey?: string;
};

const DEFAULT_STORAGE_KEY = "ember-leaf-announcement-dismissed";
const ANNOUNCEMENT_EVENT = "ember-leaf-announcement";
const noopSubscribe = () => () => {};
const inMemoryDismissals = new Set<string>();

function readDismissed(storageKey: string) {
  if (inMemoryDismissals.has(storageKey)) return true;
  try {
    return window.sessionStorage.getItem(storageKey) === "true";
  } catch {
    return false;
  }
}

export function AnnouncementBar({
  message,
  href,
  actionLabel = "Learn more",
  dismissible = true,
  storageKey = DEFAULT_STORAGE_KEY,
}: AnnouncementBarProps) {
  const dismissed = useSyncExternalStore(
    dismissible
      ? (onStoreChange) => {
          window.addEventListener(ANNOUNCEMENT_EVENT, onStoreChange);
          return () =>
            window.removeEventListener(
              ANNOUNCEMENT_EVENT,
              onStoreChange,
            );
        }
      : noopSubscribe,
    dismissible ? () => readDismissed(storageKey) : () => false,
    () => false,
  );

  const handleDismiss = () => {
    inMemoryDismissals.add(storageKey);
    try {
      window.sessionStorage.setItem(storageKey, "true");
    } catch {
      // The visual dismissal still works when session storage is unavailable.
    }
    window.dispatchEvent(new Event(ANNOUNCEMENT_EVENT));
  };

  if (dismissed) return null;

  return (
    <aside
      className="announcement"
      aria-label="Store announcement"
      role="status"
    >
      <div className="announcement-inner">
        <span className="announcement-kicker">Ember &amp; Leaf note</span>
        <span className="announcement-message">{message}</span>
        {href && (
          <a className="announcement-link" href={href}>
            {actionLabel} <span aria-hidden="true">&rarr;</span>
          </a>
        )}
        {dismissible && (
          <button
            className="announcement-dismiss"
            type="button"
            onClick={handleDismiss}
            aria-label="Dismiss announcement"
          >
            <span aria-hidden="true">&times;</span>
          </button>
        )}
      </div>
    </aside>
  );
}
