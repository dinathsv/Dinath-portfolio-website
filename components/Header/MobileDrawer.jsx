import { useEffect, useRef } from "react";
import Link from "next/link";
import styles from "./MobileDrawer.module.css";

export default function MobileDrawer({ navigation, pathname }) {
  const panel = useRef(null);

  useEffect(() => {
    const desktop = window.matchMedia("(min-width: 821px)");
    const closeOnDesktop = event => {
      if (event.matches) panel.current?.hidePopover?.();
    };
    desktop.addEventListener("change", closeOnDesktop);
    return () => desktop.removeEventListener("change", closeOnDesktop);
  }, []);

  const items = [
    ...navigation,
    { id: "experience", label: "Experience", href: "/#experience" },
    { id: "contact", label: "Contact", href: "/contact", current: pathname === "/contact" ? "page" : undefined },
  ];

  return (
    <div className={styles.drawer}>
      <button className={styles.trigger} type="button" popovertarget="mobile-navigation" aria-label="Mobile menu">
        <span className={styles.lines} aria-hidden="true"><span /><span /></span>
      </button>
      <div id="mobile-navigation" ref={panel} popover="auto" className={styles.panel}>
        <nav aria-label="Mobile primary">
          <ul className={styles.list}>
            {items.map(({ id, label, mobileLabel, href, current }, index) => (
              <li key={id} className={styles.item} style={{ "--order": index }}>
                <Link href={href} aria-current={current} className={styles.link} onClick={() => panel.current?.hidePopover?.()}>
                  <span>{mobileLabel || label}</span>
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </div>
  );
}
