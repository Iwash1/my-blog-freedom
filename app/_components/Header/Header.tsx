"use client";
import { useEffect, useRef } from "react";
import Link from "next/link";
import styles from "./Header.module.css";
import IconButton from "../Menu/Menu";

export default function Header() {
  const titleRowRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const titleRow = titleRowRef.current;
    if (!titleRow) return;

    const Options = {
      root: null,
      rootMargin: "-15px 0px 0px 0px",
    };

    const observer = new IntersectionObserver((entries) => {
      console.log(entries[0].isIntersecting);
    }, Options);

    observer.observe(titleRow);

    return () => observer.disconnect();
  }, []);

  return (
    <header className={styles.headerSettings}>
      <div className={styles.headerContainer} ref={titleRowRef}>
        <Link href="/" className={`${styles.cf} ${styles.titleCf}`}>
          <span className={styles.blogTitle}>イワシの自由基地</span>
        </Link>

        <div className={styles.menuPosition}>
          <IconButton />
        </div>
      </div>

      <nav>
        <ul className={styles.categoryList}>
          <li>
            <Link href="/diary" className={styles.cf}>
              <span>日記</span>
            </Link>
          </li>

          <li>
            <Link href="/programming" className={styles.cf}>
              <span>プログラミング</span>
            </Link>
          </li>

          <li>
            <Link href="/game" className={styles.cf}>
              <span>ゲーム</span>
            </Link>
          </li>

          <li>
            <Link href="/stationery" className={styles.cf}>
              <span>文具</span>
            </Link>
          </li>

          <li>
            <Link href="/etc" className={styles.cf}>
              <span>その他の趣味</span>
            </Link>
          </li>
        </ul>
      </nav>
    </header>
  );
}
