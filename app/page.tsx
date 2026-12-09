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
        <section>
          <h1>新着記事</h1>

          <nav>
            <ul>
              <ol>
                <button
                  type="button"
                  onClick={() => setSelected("diary")}
                  className={selected === "diary" ? styles.newArticle : ""}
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
                  className={
                    selected === "programming" ? styles.newArticle : ""
                  }
                >
                  <span>プログラミング</span>
                </button>
              </ol>

              <ol>
                <button type="button" onClick={() => setSelected("game")}>
                  <span>ゲーム</span>
                </button>
              </ol>

              <ol>
                <button type="button" onClick={() => setSelected("stationery")}>
                  <span>文具</span>
                </button>
              </ol>

              <ol>
                <button type="button" onClick={() => setSelected("etc")}>
                  <span>その他の趣味</span>
                </button>
              </ol>
            </ul>
          </nav>
        </section>
      </main>
    </>
  );
}
