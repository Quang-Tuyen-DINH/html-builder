import { useEffect, useState, useRef } from "react";
import { useParams, Navigate, Link } from "react-router-dom";
import {
  fetchTemplateById,
  type FetchTemplateError,
} from "../../api/templates";
import { getTemplateById } from "../../templates";
import { useEditorStore } from "../../store/editorStore";
import { Editor } from "../Editor/Editor";
import "./EditorRoute.css";

export type Status = "loading" | "error" | "success";

interface EditorRouteProps {
  onStatusChange?: (status: Status) => void;
}

export function EditorRoute({ onStatusChange }: EditorRouteProps) {
  const { templateId } = useParams<{ templateId: string }>();
  const { loadTemplate, templateId: loadedId } = useEditorStore();
  const [status, setStatus] = useState<Status>("loading");
  const [error, setError] = useState<FetchTemplateError | null>(null);
  const cancelledRef = useRef(false);

  const updateStatus = (s: Status) => {
    setStatus(s);
    onStatusChange?.(s);
  };

  useEffect(() => {
    if (!templateId) return;
    cancelledRef.current = false;
    updateStatus("loading");
    setError(null);

    fetchTemplateById(templateId, { delayMs: 500 })
      .then((template) => {
        if (cancelledRef.current) return;
        loadTemplate(template);
        updateStatus("success");
      })
      .catch((err: FetchTemplateError) => {
        if (cancelledRef.current) return;
        setError(err);
        updateStatus("error");
      });

    return () => {
      cancelledRef.current = true;
    };
  }, [templateId]);

  useEffect(() => {
    if (status === "success" && templateId) {
      const name = getTemplateById(templateId)?.name ?? templateId;
      const prev = document.title;
      document.title = `Editor - ${name}`;
      return () => {
        document.title = prev;
      };
    }
  }, [status, templateId]);

  if (!templateId) {
    return <Navigate to="/" replace />;
  }

  if (status === "loading") {
    return (
      <div
        className="editor-route editor-route--loading"
        aria-live="polite"
        aria-busy="true"
      >
        <div className="editor-route__spinner" aria-hidden="true" />
        <p className="editor-route__message">Loading template…</p>
      </div>
    );
  }

  if (status === "error" && error) {
    return (
      <div className="editor-route editor-route--error" role="alert">
        <p className="editor-route__message editor-route__message--error">
          {error.message}
        </p>
        <div className="editor-route__actions">
          <Link to="/" className="editor-route__back">
            Back to templates
          </Link>
        </div>
      </div>
    );
  }

  if (status === "success" && loadedId === templateId) {
    return <Editor />;
  }

  return null;
}
