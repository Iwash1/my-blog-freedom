"use client";
import { useState } from "react";
import Link from "next/link";
import styles from "./HomePage.module.css";

export default function HomePage() {
  type Choice = "diary" | "programming" | "game" | "stationery" | "etc";

  const [selected, setSelected] = useState<Choice>("diary");
  console.log(selected);

  return (
    <>
      <main>
        <section className={styles.newArticles}>
          <div className={styles.newArticlesTitle}>新着記事</div>

          <nav>
            <ul className={styles.newArticlesTab}>
              <ol>
                <button
                  type="button"
                  onClick={() => setSelected("diary")}
                  className={`${
                    selected === "diary" ? styles.newArticlesTabButton : ""
                  } ${styles.tabButton} `}
                >
                  <span>日記</span>
                </button>
                <div>
                  <li>1番</li>
                  <li>2番</li>
                </div>
              </ol>

              <ol>
                <button
                  type="button"
                  onClick={() => setSelected("programming")}
                  className={`${
                    selected === "programming"
                      ? styles.newArticlesTabButton
                      : ""
                  } ${styles.tabButton} `}
                >
                  <span>プログラミング</span>
                </button>
              </ol>

              <ol>
                <button
                  type="button"
                  onClick={() => setSelected("game")}
                  className={` ${
                    selected === "game" ? styles.newArticlesTabButton : ""
                  } ${styles.tabButton} `}
                >
                  <span>ゲーム</span>
                </button>
              </ol>

              <ol>
                <button
                  type="button"
                  onClick={() => setSelected("stationery")}
                  className={` ${
                    selected === "stationery" ? styles.newArticlesTabButton : ""
                  } ${styles.tabButton} `}
                >
                  <span>文具</span>
                </button>
              </ol>

              <ol>
                <button
                  type="button"
                  onClick={() => setSelected("etc")}
                  className={` ${
                    selected === "etc" ? styles.newArticlesTabButton : ""
                  } ${styles.tabButton} `}
                >
                  <span>その他の趣味</span>
                </button>
              </ol>
            </ul>
          </nav>
        </section>
        <div style={{ height: "150vh" }} />
      </main>
    </>
  );
}
