"use client";

import { useTransition } from "react";
import { setMessageRead } from "../actions";
import { toast } from "./toast";

export function ReadButton({ id, read }: { id: string; read: boolean }) {
  const [pending, start] = useTransition();

  function change() {
    start(async () => {
      try {
        const fd = new FormData();
        fd.set("id", id);
        fd.set("read", String(!read));
        await setMessageRead(fd);
      } catch {
        toast("Couldn't change it. Refresh the page and try again.", "error");
      }
    });
  }

  return (
    <button
      type="button"
      onClick={change}
      disabled={pending}
      className="py-2 text-sm font-medium text-muted hover:text-accent disabled:opacity-60"
    >
      {read ? "Mark as unread" : "Mark as read"}
    </button>
  );
}
