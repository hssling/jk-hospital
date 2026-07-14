"use client";

import { useEffect, useRef, useState } from "react";

import { hospital } from "@/content/hospital";

export function Brand() {
  return (
    <span className="brand" aria-label="JK Hospital">
      <span className="brandMark" aria-hidden="true">
        <span>J</span>
        <span>K</span>
        <i />
      </span>
      <span className="brandWords">
        <strong>JK Hospital</strong>
        <small>Healing hands. Caring hearts.</small>
      </span>
    </span>
  );
}

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        menuButton.current?.focus();
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

  return (
    <header className="siteHeader">
      <div className="headerInner container">
        <a className="brandLink" href="#main-content" aria-label="JK Hospital home">
          <Brand />
        </a>
        <nav id="site-navigation" className={`siteNav ${open ? "isOpen" : ""}`} aria-label="Primary navigation">
          {hospital.navigation.map((item) => (
            <a key={item.href} href={item.href} onClick={() => setOpen(false)}>
              {item.label}
            </a>
          ))}
          <a className="navCall" href={hospital.phones[0].href}>
            <span>Call hospital</span>
            <strong>{hospital.phones[0].label}</strong>
          </a>
        </nav>
        <button
          ref={menuButton}
          className="menuButton"
          type="button"
          aria-expanded={open}
          aria-controls="site-navigation"
          aria-label={open ? "Close navigation" : "Open navigation"}
          onClick={() => setOpen((value) => !value)}
        >
          <span />
          <span />
        </button>
      </div>
    </header>
  );
}
