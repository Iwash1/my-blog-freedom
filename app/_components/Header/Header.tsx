import Link from "next/link";
import styles from "./Header.module.css";
import IconButton from "../Menu/Menu";

export default function Header() {
  return (
    <header className={styles.headerSettings}>
      <div className={styles.headerContainer}>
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
