"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { nav, site } from "@/data/site";
import { IconPhone } from "./icons";

export default function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Toate paginile încep cu o zonă închisă la culoare (sau cu poza, pe prima pagină): meniul stă
  // transparent peste ea până la derulare sau deschiderea meniului ☰.
  const overPhoto = !scrolled && !open;

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <header className={`site-header ${overPhoto ? "over-photo" : ""}`} data-tone={pathname === "/" ? process.env.HERO_TONE_TOP : "dark"}>
      <div className="container topbar">
        <Link href="/" className="brand" aria-label="Alice Necula - acasă">
          <span className="brand-mark">N</span>
          <span className="brand-name">{site.name}</span>
        </Link>
        <nav className={`mainnav ${open ? "open" : ""}`} aria-label="Navigație principală">
          <div className="mainnav-links">
            {nav.map((item) =>
              item.children ? (
                <div className="has-dropdown" key={item.href}>
                  <Link
                    href={item.href}
                    className={`navlink ${[item, ...item.children].some((c) => isActive(c.href)) ? "active" : ""}`}
                    onClick={() => setOpen(false)}
                  >
                    {item.label} ▾
                  </Link>
                  <div className="dropdown">
                    {item.children.map((c) => (
                      <div key={c.href} className={c.children ? "has-flyout" : undefined}>
                        <Link href={c.href} onClick={() => setOpen(false)}>
                          {c.label}
                        </Link>
                        {c.children && (
                          <div className="flyout">
                            {c.children.map((sub) => (
                              <Link
                                href={sub.href}
                                key={sub.href}
                                className={sub.href === c.href ? "all" : undefined}
                                onClick={() => setOpen(false)}
                              >
                                {sub.label}
                              </Link>
                            ))}
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              ) : (
                <Link
                  href={item.href}
                  key={item.href}
                  className={`navlink ${isActive(item.href) ? "active" : ""}`}
                  onClick={() => setOpen(false)}
                >
                  {item.label}
                </Link>
              )
            )}
          </div>
        </nav>
        <a href={site.phoneHref} className="header-phone">
          <IconPhone style={{ width: 15, height: 15, verticalAlign: "-2px", marginRight: 6 }} />
          {site.phone}
        </a>
        <button
          className="nav-toggle"
          aria-label="Meniu"
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? "✕" : "☰"}
        </button>
      </div>
    </header>
  );
}
