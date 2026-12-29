"use client";

import { ArrowUpRight, X } from "lucide-react";
import { useRef, type ReactNode } from "react";
import styles from "@/app/home.module.css";
import { SessionPicker } from "./SessionPicker";

export function Topic({ title, slug, artwork, children }: {
  title: string;
  slug: string;
  artwork: ReactNode;
  children: ReactNode;
}) {
  const dialog = useRef<HTMLDialogElement>(null);

  return (
    <div>
      <button type="button" className={styles.topic} onClick={() => dialog.current?.showModal()} aria-haspopup="dialog">
        {artwork}
        <span>{title}</span>
        <ArrowUpRight aria-hidden size={16} />
      </button>
      <dialog
        className={styles.dialog}
        ref={dialog}
        aria-labelledby={slug}
        onClick={(event) => {
          if (event.target === event.currentTarget || (event.target as Element).closest("a")) dialog.current?.close();
        }}
      >
        <div>
          <button className={styles.close} type="button" onClick={() => dialog.current?.close()} aria-label="Close details"><X size={21} /></button>
          {artwork}
          <h3 id={slug}>{title}</h3>
          {children}
          <SessionPicker session={slug} />
        </div>
      </dialog>
    </div>
  );
}
