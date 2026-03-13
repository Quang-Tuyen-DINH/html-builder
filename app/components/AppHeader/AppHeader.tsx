import { useNavigate, useLocation } from "react-router-dom";
import "./AppHeader.css";

interface AppHeaderProps {
  onExport: () => void;
  canExport: boolean;
}

export function AppHeader({ onExport, canExport }: AppHeaderProps) {
  const navigate = useNavigate();
  const location = useLocation();
  const isEditor = location.pathname.startsWith("/editor/");

  return (
    <header className="app-header">
      {isEditor && (
        <button
          className="app-header__logo"
          onClick={() => navigate("/")}
          aria-label="Back to templates"
        >
          <svg
            width="32"
            height="32"
            viewBox="0 0 32 32"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <circle cx="16" cy="16" r="16" fill="#1a1a2e" />
            <path
              d="M10 16h12M10 16l5-5M10 16l5 5"
              stroke="#fff"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </button>
      )}

      {isEditor && (
        <button
          className="app-header__export"
          onClick={onExport}
          disabled={!canExport}
        >
          Export
        </button>
      )}
    </header>
  );
}
