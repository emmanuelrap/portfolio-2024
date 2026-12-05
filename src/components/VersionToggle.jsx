import { useEffect, useRef } from "react";

export function VersionToggle({ onShowLegacy, onShowCurrent, legacyOpen }) {
  return (
    <div className="version-toggle" role="group" aria-label="Versión del sitio">
      <button
        type="button"
        className={`version-toggle__btn ${legacyOpen ? "is-active" : ""}`}
        aria-pressed={legacyOpen}
        onClick={onShowLegacy}
        title="Ver la versión anterior del portfolio"
      >
        2024
      </button>
      <button
        type="button"
        className={`version-toggle__btn ${legacyOpen ? "" : "is-active"}`}
        aria-pressed={!legacyOpen}
        onClick={onShowCurrent}
        title="Ver la versión actual del portfolio"
      >
        2026
      </button>
    </div>
  );
}

export function LegacyViewer({ onClose }) {
  const closeRef = useRef(null);
  const restoreRef = useRef(null);

  useEffect(() => {
    restoreRef.current = document.activeElement;
    closeRef.current?.focus();
    document.body.classList.add("no-scroll");

    const onKeyDown = (event) => {
      if (event.key === "Escape") onClose();
    };

    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.classList.remove("no-scroll");
      restoreRef.current?.focus?.();
    };
  }, [onClose]);

  return (
    <div
      className="legacy"
      role="dialog"
      aria-modal="true"
      aria-labelledby="legacy-title"
    >
      <div className="legacy__bar">
        <p className="legacy__info" id="legacy-title">
          <span className="legacy__dot" aria-hidden="true" />
          Estás viendo la <strong>versión 2024</strong>
          <span className="legacy__sep">·</span>
          <span className="legacy__note">rediseño 2026</span>
        </p>
        <button
          ref={closeRef}
          type="button"
          className="btn btn--primary legacy__close"
          onClick={onClose}
        >
          Volver a la versión actual
        </button>
      </div>
      <iframe
        className="legacy__frame"
        src="/v1/index.html"
        title="Portfolio de Carlos Zambrano, versión 2024"
      />
    </div>
  );
}
