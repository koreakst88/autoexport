"use client";

import { useEffect, useRef } from "react";
import { ArrowUpRight, CloseIcon, ExpandIcon } from "./icons";

interface PreviewModalProps {
  src: string;
  title: string;
  subtitle?: string;
  href?: string;
  ctaLabel?: string;
  width: number;
  height: number;
  mobile?: boolean;
}

export default function PreviewModal({
  src,
  title,
  subtitle,
  href,
  ctaLabel,
  width,
  height,
  mobile = false,
}: PreviewModalProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    const handleClose = () => {
      document.body.style.overflow = "";
    };
    dialog.addEventListener("close", handleClose);
    return () => {
      dialog.removeEventListener("close", handleClose);
      document.body.style.overflow = "";
    };
  }, []);

  function openModal() {
    document.body.style.overflow = "hidden";
    dialogRef.current?.showModal();
  }

  function closeModal() {
    dialogRef.current?.close();
  }

  return (
    <>
      <button
        type="button"
        className="preview-btn"
        onClick={openModal}
        aria-label={`Увеличить скриншот: ${title}`}
      >
        <ExpandIcon />
        <span>Увеличить</span>
      </button>

      <dialog
        ref={dialogRef}
        className="lightbox"
        aria-label={`Интерфейс проекта ${title}`}
        onClick={(event) => {
          if (event.target === event.currentTarget) closeModal();
        }}
      >
        <div className="lightbox-inner">
          <div className="lightbox-header">
            <div className="lightbox-meta">
              <strong translate="no">{title}</strong>
              {subtitle ? <span>{subtitle}</span> : null}
            </div>
            <div className="lightbox-actions">
              {href && ctaLabel ? (
                <a
                  className="btn btn-secondary btn-sm"
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <span>{ctaLabel}</span>
                  <ArrowUpRight />
                </a>
              ) : null}
              <button
                type="button"
                className="icon-btn"
                onClick={closeModal}
                aria-label="Закрыть просмотр"
              >
                <CloseIcon />
              </button>
            </div>
          </div>

          <div className={`lightbox-media ${mobile ? "lightbox-media-mobile" : ""}`}>
            <img src={src} alt={`Интерфейс ${title}`} width={width} height={height} />
          </div>
        </div>
      </dialog>
    </>
  );
}
