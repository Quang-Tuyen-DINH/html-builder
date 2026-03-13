import { useState, useCallback, useRef, useEffect, lazy, Suspense } from "react";
import { Routes, Route, Navigate, useLocation } from "react-router-dom";
import { AppHeader } from "./components/AppHeader/AppHeader";
import { TemplateGallery } from "./components/TemplateGallery/TemplateGallery";
import { Toast } from "./components/Toast/Toast";
import { useEditorStore } from "./store/editorStore";
import { exportToHtml } from "./utils/htmlExporter";
import { downloadFile } from "./utils/downloadFile";
import { ErrorBoundary } from "./components/ErrorBoundary/ErrorBoundary";
import type { Status as EditorStatus } from "./components/EditorRoute/EditorRoute";
import "./components/EditorRoute/EditorRoute.css";

const EditorRoute = lazy(() =>
  import("./components/EditorRoute/EditorRoute").then((m) => ({
    default: m.EditorRoute,
  }))
);

function RouteLoadingFallback() {
  return (
    <div
      className="editor-route editor-route--loading"
      aria-live="polite"
      aria-busy="true"
    >
      <div className="editor-route__spinner" aria-hidden="true" />
      <p className="editor-route__message">Loading…</p>
    </div>
  );
}

const TOAST_HIDE_MS = 2500;

export function App() {
  const location = useLocation();
  const { templateId, pageSettings, elements } = useEditorStore();
  const [toastVisible, setToastVisible] = useState(false);
  const toastTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const [editorStatus, setEditorStatus] = useState<EditorStatus | null>(null);
  const canExport = editorStatus === "success";

  useEffect(() => {
    return () => {
      if (toastTimeoutRef.current !== null) {
        clearTimeout(toastTimeoutRef.current);
        toastTimeoutRef.current = null;
      }
    };
  }, []);

  const handleExport = useCallback(() => {
    const html = exportToHtml({
      templateId,
      pageSettings,
      elements,
      selectedElementId: null,
    });
    downloadFile(html, "my-page.html", "text/html");
    if (toastTimeoutRef.current !== null) {
      clearTimeout(toastTimeoutRef.current);
      toastTimeoutRef.current = null;
    }
    setToastVisible(true);
    toastTimeoutRef.current = setTimeout(() => {
      toastTimeoutRef.current = null;
      setToastVisible(false);
    }, TOAST_HIDE_MS);
  }, [templateId, pageSettings, elements]);

  return (
    <>
      <AppHeader onExport={handleExport} canExport={canExport} />
      <ErrorBoundary key={location.pathname}>
        <Suspense fallback={<RouteLoadingFallback />}>
          <Routes>
            <Route path="/" element={<TemplateGallery />} />
            <Route path="/editor" element={<Navigate to="/" replace />} />
            <Route
              path="/editor/:templateId"
              element={<EditorRoute onStatusChange={setEditorStatus} />}
            />
          </Routes>
        </Suspense>
      </ErrorBoundary>
      <Toast message="Page exported successfully!" visible={toastVisible} />
    </>
  );
}
