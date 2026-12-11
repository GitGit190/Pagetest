import "@fontsource/dm-sans/100.css";
import "@fontsource/dm-sans/400.css";
import "@fontsource/dm-sans/700.css";
import "@fontsource/lato/400.css";
import "@fontsource/lato/700.css";
import { StrictMode, Suspense } from "react";
import { createRoot } from "react-dom/client";
import { Provider } from "react-redux";
import { store } from "./store";
import { BrowserRouter } from "react-router-dom";
import { UserProvider } from "./context/UserContext";
import "./index.css";
import "./theme/theme";
import "./i18n";
import App from "./App";

const root = document.getElementById("root");

if (!root) {
  throw new Error("Missing app root.");
}

createRoot(root).render(
  <StrictMode>
    <Provider store={store}>
      <BrowserRouter basename={import.meta.env.BASE_URL}>
        <UserProvider>
          <Suspense
            fallback={
              <p className="route-loading" role="status">
                Loading… / Đang tải…
              </p>
            }
          >
            <App />
          </Suspense>
        </UserProvider>
      </BrowserRouter>
    </Provider>
  </StrictMode>,
);
