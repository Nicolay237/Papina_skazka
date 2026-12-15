import { useEffect, useState } from "react";
import KidSwitch from "./KidSwitch";

export default function TopAppBar({ title, kidMode, onKidModeChange, onBack, children }) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 4);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className={`app-header${scrolled ? " app-header--scrolled" : ""}`}>
      <div className="md-top-app-bar">
        {onBack && (
          <button type="button" className="md-icon-button md-state app-header__back" onClick={onBack} aria-label="На главную" title="На главную">
            <span className="md-icon" aria-hidden="true">arrow_back</span>
          </button>
        )}
        <p className="md-top-app-bar__title">{title}</p>
        <KidSwitch checked={kidMode} onChange={onKidModeChange} />
      </div>
      {children}
    </header>
  );
}
