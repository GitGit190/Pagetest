import { type ReactNode, useEffect, useId, useRef } from "react";
import "./ConfirmAlertCard.css";

export function ConfirmAlertCard({
  title,
  message,
  icon,
  confirmLabel,
  cancelLabel,
  onConfirm,
  onCancel,
}: {
  title: string;
  message: string;
  icon: ReactNode;
  confirmLabel: string;
  cancelLabel: string;
  onConfirm: () => void;
  onCancel: () => void;
}) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const titleId = useId();
  const messageId = useId();

  useEffect(() => {
    dialogRef.current?.showModal();
  }, []);

  return (
    <dialog
      ref={dialogRef}
      className="page-panel confirm-alert-card"
      role="alertdialog"
      aria-labelledby={titleId}
      aria-describedby={messageId}
      onClose={(event) => {
        if (event.currentTarget.returnValue === "confirm") onConfirm();
        else onCancel();
      }}
    >
      <span className="confirm-alert-icon" aria-hidden="true">
        {icon}
      </span>
      <h2 id={titleId} className="section-heading">
        {title}
      </h2>
      <p id={messageId}>{message}</p>
      <form method="dialog" className="page-actions">
        <button
          type="submit"
          className="page-button"
          data-variant="outline-dark"
          value="cancel"
          autoFocus
        >
          {cancelLabel}
        </button>
        <button
          type="submit"
          className="page-button confirm-alert-action"
          value="confirm"
        >
          {confirmLabel}
        </button>
      </form>
    </dialog>
  );
}
