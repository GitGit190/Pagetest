import "./StepIndicator.css";

// Thanh tiến trình của wizard và đơn hàng.
export function StepIndicator({
  labels,
  active,
  connected = false,
}: {
  labels: readonly string[];
  active: number;
  connected?: boolean;
}) {
  return (
    <ol
      className="step-indicator"
      data-connected={connected || undefined}
      aria-label="Progress"
    >
      {labels.map((label, index) => (
        <li
          key={label}
          aria-current={index === active ? "step" : undefined}
          data-reached={index <= active}
        >
          <span aria-hidden="true">{index + 1}</span>
          {label}
        </li>
      ))}
    </ol>
  );
}
