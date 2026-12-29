"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import {
  ArrowUpRight,
  ArrowRight,
  ArrowLeft,
  Play,
  Camera,
  MapPin,
  Code2,
  Clapperboard,
  PanelsTopLeft,
  ChevronRight,
  Pause,
  RotateCcw,
} from "lucide-react";
export const shipped = [
  {
    key: "reelfold",
    name: "Reelfold",
    category: "MotionKit · Creator tools",
    url: "https://reelfold.pages.dev/",
    title: "A motion kit for video creators",
    summary:
      "Turn raw footage into an edit with animated captions, scene cards and sound effects using Claude.",
    brief:
      "I built Reelfold so creators could see how a motion kit changes a video before downloading it. The website puts the example footage first, then walks through setup and access.",
    rows: [
      [
        "Preview the edit",
        "A short reel pairs animated titles with sample footage. Viewers can change clips, replay the sequence and compare styles.",
      ],
      [
        "Choose a kit",
        "The pricing and examples pages explain the differences between options. Creators sign in to find their downloads in one place.",
      ],
      [
        "Manage releases",
        "In the admin dashboard I can update covers and plans, replace a ZIP and manage customer access without rebuilding the website.",
      ],
    ],
  },
  {
    key: "ma-developers",
    name: "MA Developers",
    category: "Studio · Client platform",
    url: "https://madevelopers.pages.dev/",
    title: "From a service list to a project brief",
    summary:
      "My studio website brings service pricing, project planning and client enquiries together.",
    brief:
      "I wanted a business owner to be able to compare an online store with a simpler website, estimate their costs and send a useful brief in one visit.",
    rows: [
      [
        "Compare services",
        "Visitors browse websites, applications, creative services and maintenance. Each service explains what is included and what to prepare.",
      ],
      [
        "Estimate the cost",
        "The quote builder separates one-time project costs from monthly maintenance, so the two numbers are easy to compare.",
      ],
      [
        "Follow up",
        "A shared Turso database connects incoming enquiries to the studio dashboard. I can review a request alongside the services the customer selected.",
      ],
    ],
  },
];
export function Intro() {
  const [motion, setMotion] = useState(true);
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches)
      setMotion(false);
  }, []);
  return (
    <section className={"welcome " + (!motion ? "still" : "")}>
      <div className="atmosphere" aria-hidden="true">
        <svg viewBox="0 0 1200 660" preserveAspectRatio="none">
          {Array.from({ length: 18 }, (_, n) => (
            <path
              key={n}
              d={
                "M -40 " +
                (490 + n * 8) +
                " Q 315 " +
                (850 + n * 5) +
                " 720 " +
                (352 + n * 10) +
                " T 1340 " +
                (206 + n * 5)
              }
            />
          ))}
        </svg>
      </div>
      <div className="wrap debut">
        <div className="hello">
          <div className="available">
            <i />
            Available for projects
          </div>
          <h1>
            Muhammad
            <br />
            <em>Ayan.</em>
          </h1>
          <h3>Full-stack developer & designer</h3>
          <p>
            I build tools for creators and websites for businesses. I’m the
            founder of <a href={shipped[1].url}>MA Developers</a> and the
            developer behind <a href="/reelfold">Reelfold</a>.
          </p>
          <div className="actions">
            <Link className="primary" href="#live">
              View projects <ArrowRight size={18} />
            </Link>
            <Link className="outline" href="/profile">
              Résumé <ArrowUpRight size={17} />
            </Link>
          </div>
        </div>
        <div className="identity">
          <div className="portraitBox">
            <div className="rim" />
            <div className="portraitCrop">
              <img
                src={motion ? "/motion.gif" : "/ayan.jpg"}
                alt={
                  motion
                    ? "Animated portrait of Muhammad Ayan"
                    : "Muhammad Ayan"
                }
                className={motion ? "loop" : "real"}
              />
            </div>
            <div className="talent devtag" aria-hidden="true">
              <Code2 />
            </div>
            <div className="talent movtag" aria-hidden="true">
              <Clapperboard />
            </div>
            <div className="modes">
              <button aria-pressed={motion} onClick={() => setMotion(true)}>
                <Play size={13} fill="currentColor" />
                Motion
              </button>
              <button aria-pressed={!motion} onClick={() => setMotion(false)}>
                <Camera size={15} />
                Photo
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
function Preview({ index }: { index: number }) {
  return (
    <div
      aria-hidden="true"
      className={"window " + (index ? "companyShot" : "filmShot")}
    >
      <div className="miniBrowser">
        <div className="miniBar">
          <b />
          <b />
          <b />
          <span>{shipped[index].url.split("/")[2]}</span>
        </div>
        {index === 0 ? (
          <div className="miniFilm">
            <img src="/reel.webp" alt="" />
            <div>
              <b>
                <img src="/reelfold.svg" alt="" />
                Reelfold
              </b>
              <strong>
                Above the <em>clouds.</em>
              </strong>
              <div className="tracker">
                <Play fill="white" size={12} />
                <i />
                00:04 / 00:12
              </div>
            </div>
          </div>
        ) : (
          <div className="miniStudio">
            <div>
              <b>MA DEVELOPERS</b>
              <strong>
                Websites & apps
                <br />
                for{" "}
                <em>
                  growing
                  <br />
                  businesses.
                </em>
              </strong>
              <span>Explore services ↗</span>
            </div>
            <div className="fold">
              {Array.from({ length: 25 }, (_, i) => (
                <i
                  key={i}
                  style={{
                    transform: "rotate(" + i * 7 + "deg) translateX(25%)",
                  }}
                />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
export function LiveWork({ home = false }: { home?: boolean }) {
  return (
    <section className="wrap featured" id="live">
      <div className="split">
        <div>
          <div className="label">Selected projects</div>
          {home ? (
            <h2>
              Live <em>work.</em>
            </h2>
          ) : (
            <h1>
              Live <em>work.</em>
            </h1>
          )}
        </div>
        {home && (
          <Link className="link" href="/work">
            Project archive <ArrowUpRight size={18} />
          </Link>
        )}
      </div>
      <div className="liveGrid">
        {shipped.map((p, i) => (
          <article key={p.key}>
            <Link
              href={"/" + p.key}
              className="projectCover"
              aria-label={"Read about " + p.name}
            >
              <Preview index={i} />
            </Link>
            <div className="split">
              <Link href={"/" + p.key}>
                <h3>{p.name}</h3>
              </Link>
              <a
                className="direct"
                href={p.url}
                target="_blank"
                rel="noreferrer"
              >
                Visit site <ArrowUpRight size={16} />
              </a>
            </div>
            <small>{p.category}</small>
            <p>{p.summary}</p>
            <Link className="link" href={"/" + p.key}>
              View case study <ChevronRight size={16} />
            </Link>
          </article>
        ))}
      </div>
    </section>
  );
}
export function CaseStudy({ index }: { index: number }) {
  const p = shipped[index],
    next = shipped[1 - index];
  return (
    <section className="wrap case">
      <Link className="link" href="/work">
        <ArrowLeft size={17} />
        All work
      </Link>
      <div className="dual">
        <div>
          <div className="label">{p.category}</div>
          <h1>{p.name}</h1>
          <p>{p.summary}</p>
          <a className="primary" href={p.url} target="_blank" rel="noreferrer">
            Visit {p.name}
            <ArrowUpRight size={17} />
          </a>
        </div>
        <Preview index={index} />
      </div>
      <div className="dual backgroundBrief">
        <div>
          <h3>{p.title}</h3>
          <p>{p.brief}</p>
        </div>
        <div>
          {p.rows.map(([t, d], i) => (
            <section key={t}>
              <small>0{i + 1}</small>
              <h4>{t}</h4>
              <p>{d}</p>
            </section>
          ))}
        </div>
      </div>
      <Link href={"/" + next.key} className="link">
        Next project · {next.name}
        <ArrowRight size={17} />
      </Link>
    </section>
  );
}
