"use client";

import { X } from "lucide-react";
import { useEffect, useId, useRef, type ReactNode } from "react";

type ModalProps = { title: string; children: ReactNode; onClose: () => void; busy?: boolean };

export function Modal({ title, children, onClose, busy }: ModalProps) {
  const id = useId();
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const dialog = ref.current!;
    dialog.showModal();
    return () => dialog.close();
  }, []);

  return (
    <dialog
      ref={ref}
      aria-labelledby={id}
      className="surface m-auto p-6 w-[min(94%,440px)] text-ink backdrop:bg-slate-950/40"
      onCancel={(event) => {
        event.preventDefault();
        if (!busy) onClose();
      }}
    >
      <div className="flex justify-between items-center mb-5">
        <h2 id={id}>{title}</h2>
        <button className="icon-button" disabled={busy} aria-label="Close" onClick={onClose}>
          <X size={19} />
        </button>
      </div>
      {children}
    </dialog>
  );
}
