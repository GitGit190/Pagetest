import { useId, useState, type ReactNode } from "react";
import CloudIcon from "../assets/upload.svg?react";
import "./PageForm.css";

export function Field({
  label,
  error,
  children,
}: {
  label: string;
  error?: string;
  children: ReactNode;
}) {
  return (
    <label className="page-form-field">
      <span>{label}</span>
      {children}
      {error && <small role="alert">{error}</small>}
    </label>
  );
}

export function UploadDashedBorder({ pattern = "20 8" }: { pattern?: string }) {
  return (
    <svg className="upload-dashed-border" aria-hidden="true">
      <rect
        x="0.5"
        y="0.5"
        rx="7.5"
        fill="none"
        stroke="currentColor"
        strokeDasharray={pattern}
      />
    </svg>
  );
}

export function UploadField({
  title,
  accept,
  onSelect,
  hint = "SVG, PNG, JPG or GIF",
  prompt = "Click to upload or drag and drop",
  dashPattern,
  icon,
}: {
  title: string;
  accept: string;
  onSelect?: (file: File) => void;
  hint?: ReactNode;
  prompt?: ReactNode;
  dashPattern?: string;
  icon?: ReactNode;
}) {
  const id = useId();
  const [filename, setFilename] = useState("");

  function select(file?: File) {
    if (!file) return;
    setFilename(file.name);
    onSelect?.(file);
  }

  return (
    <div className="page-form-upload-container">
      <strong>{title}</strong>
      <label
        className="page-form-upload"
        data-svg-border={dashPattern ? "" : undefined}
        htmlFor={id}
        onDragOver={(event) => event.preventDefault()}
        onDrop={(event) => {
          event.preventDefault();
          select(event.dataTransfer.files[0]);
        }}
      >
        {dashPattern && <UploadDashedBorder pattern={dashPattern} />}
        {icon ?? <CloudIcon className="page-form-upload-icon" aria-hidden="true" />}
        <span>{filename || prompt}</span>
        <small>{hint}</small>
        <input
          id={id}
          type="file"
          accept={accept}
          onChange={(event) => select(event.target.files?.[0])}
        />
      </label>
    </div>
  );
}
