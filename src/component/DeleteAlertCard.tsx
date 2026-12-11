import { useTranslation } from "react-i18next";
import { Trash2 } from "lucide-react";
import { useEffect, useId, useRef } from "react";
import "./DeleteAlertCard.css";

export function DeleteAlertCard({
  message,
  onConfirm,
  onCancel,
}: {
  message: string;
  onConfirm: () => void;
  onCancel: () => void;
}) {
  const { t } = useTranslation("commerce");
  const dialogRef = useRef<HTMLDialogElement>(null);
  const titleId = useId();
  const messageId = useId();

  useEffect(() => {
    dialogRef.current?.showModal();
  }, []);

  return (
    <dialog
      ref={dialogRef}
      className="page-panel delete-alert-card"
      role="alertdialog"
      aria-labelledby={titleId}
      aria-describedby={messageId}
      onClose={(event) => {
        if (event.currentTarget.returnValue === "delete") onConfirm();
        else onCancel();
      }}
    >
      <span className="delete-alert-icon" aria-hidden="true">
        <Trash2 size={20} />
      </span>
      <h2 id={titleId} className="section-heading">
        {t("deleteProduct")}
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
          {t("cancel")}
        </button>
        <button
          type="submit"
          className="page-button delete-alert-confirm"
          value="delete"
        >
          {t("delete")}
        </button>
      </form>
    </dialog>
  );
}
