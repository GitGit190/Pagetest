import type { ReactNode } from "react";
import portrait from "../assets/woman 1.png";
import "./AuthLayout.css";

export function AuthLayout({
  children,
  reset = false,
}: {
  children: ReactNode;
  reset?: boolean;
}) {
  return (
    <main className="auth-layout">
      <div className="auth-card" data-reset={reset}>
        <div className="auth-content">{children}</div>
        {!reset && (
          <aside className="auth-aside">
            <p>
              Very good works are
              <br />
              waiting for you
              <br />
              Sign up Now
            </p>
            <img src={portrait} alt="" width={619} height={616} />
          </aside>
        )}
      </div>
    </main>
  );
}
