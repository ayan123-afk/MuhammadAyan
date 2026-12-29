"use client";
import { Intro, LiveWork, CaseStudy, shipped } from "./Showcase";
import React, { useEffect, useState } from "react";
import studioData from "../lib/content.json";
import { Moon, Sun } from "lucide-react";
const company = "https://madevelopers.pages.dev",
  email = "madevelopersofficial@gmail.com",
  github = "https://github.com/ayan123-afk",
  youtube = "https://www.youtube.com/@ma-developers";
const projects = [
  [
    "taskflow",
    "TaskFlow",
    "Web apps",
    "A shared task board with real-time updates.",
    "People working on the same list need to see what changed without asking each other for an update.",
    "Sign in to a workspace|Organize tasks by status|Sync changes in real time",
  ],
  [
    "nova",
    "Nova Studio",
    "Branding",
    "A visual identity built to move.",
    "A studio identity has to work on a still cover and in a short sequence. The graphic mark is the link between the two.",
    "Brand identity|Graphic elements|Motion graphics",
  ],
  [
    "karyana",
    "Karyana Store",
    "Commerce",
    "A grocery store with a checkout and admin dashboard.",
    "Customers need to keep track of quantities and totals as they shop. The store team needs a separate place to manage orders.",
    "Browse the catalogue|Review quantities in the cart|Check out and manage orders",
  ],
  [
    "fitzone",
    "FitZone",
    "Websites",
    "A gym landing page with a booking flow.",
    "Someone choosing a class on their phone should be able to go straight from a description to a booking.",
    "Explore training options|Choose a session|Submit a booking",
  ],
  [
    "bitebox",
    "BiteBox",
    "Commerce",
    "An online menu and ordering experience.",
    "The menu doubles as a storefront. Diners can decide what to eat, review their choices and order in one visit.",
    "Browse the menu|Build an order|Review and submit",
  ],
  [
    "folio",
    "Portfolio Pro",
    "Websites",
    "A personal site for a freelance designer.",
    "A potential client needs to see the work first, understand the designer’s specialty and know how to get in touch.",
    "Selected projects|Designer profile|Contact section",
  ],
] as const;
type Project = (typeof projects)[number];
const skills = [
  ["Front end", "React, JavaScript, HTML5, CSS3"],
  ["Back end", "Firebase, Firestore, PHP, Java, REST APIs"],
  ["Design", "Figma, Canva, prototyping, UI design"],
  ["Workflow", "Git, GitHub, AI integration"],
];
const routes = [
  ["index", "Home"],
  ["work", "Work"],
  ["about", "About"],
  ["services", "Services"],
  ["studio", "Studio"],
];
function Arrow({ angle = 0 }: { angle?: number }) {
  return (
    <svg
      aria-hidden="true"
      width="19"
      height="19"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.65"
      style={{ transform: "rotate(" + angle + "deg)" }}
    >
      <path d="M4 12h16m-7-7 7 7-7 7" />
    </svg>
  );
}
function Clock() {
  const [now, set] = useState<Date | null>(null);
  useEffect(() => {
    let id = setInterval(() => set(new Date()), 1000);
    return () => clearInterval(id);
  }, []);
  return (
    <time>
      {now?.toLocaleTimeString("en-GB", { timeZone: "Asia/Karachi" })} PKT
    </time>
  );
}
type Note = {
  published: boolean;
  slug: string;
  title: string;
  intro: string;
  category: string;
  body: string;
  cover: string;
};
const images: Record<string, string> = {
  speed: "laptop",
  motion: "motion",
  stack: "server",
  spacing: "layout",
  security: "security",
  mobile: "phone",
};
const covers: Record<string, string> = {
  taskflow: "taskflow",
  nova: "nova",
  karyana: "groceries",
  fitzone: "fitness",
  bitebox: "burger",
  folio: "designer",
};
function Resume() {
  return (
    <section className="wrap dossier">
      <div className="split noprint">
        <a className="link" href="about">
          <Arrow angle={180} />
          About me
        </a>
        <button className="primary" onClick={() => window.print()}>
          Print / Save PDF <Arrow angle={90} />
        </button>
      </div>
      <article className="cv">
        <div className="cvtitle">
          <div>
            <div className="label">Founder · MA Developers</div>
            <h1>
              Muhammad <em>Ayan</em>
            </h1>
            <h3>Full Stack Developer & AI Tools Builder</h3>
          </div>
          <div className="headshot">
            <img src="/ayan.jpg" alt="Muhammad Ayan" />
          </div>
        </div>
        <div className="cvgrid">
          <aside>
            <h4>Contact</h4>
            <a href={"mailto:" + email}>{email}</a>
            <a href={company}>madevelopers.pages.dev</a>
            <a href={github}>github.com/ayan123-afk</a>
            <a href={youtube}>YouTube / MA Developers</a>
            <p>Pakistan · Remote</p>
            <h4>Technical skills</h4>
            {skills.map(([name, items]) => (
              <div key={name}>
                <strong>{name}</strong>
                <p>{items}</p>
              </div>
            ))}
            <h4>Focus areas</h4>
            <p>
              Responsive web design, e-commerce, business automation and
              interface prototyping.
            </p>
          </aside>
          <div>
            <h4>Profile</h4>
            <p>
              I design websites and web applications for small businesses. My
              work spans customer-facing screens, the databases behind them and
              the tools staff use to manage orders and content.
            </p>
            <h4>Experience</h4>
            <h3>Founder & lead developer</h3>
            <small>MA Developers · 2024 – Present</small>
            <List
              rows={[
                "Lead projects from the first client brief to launch, training and support.",
                "Build responsive storefronts, dashboards and custom integrations for teams in Pakistan and abroad.",
                "Prototype AI workflows with human review and document how clients can use them.",
              ]}
            />
            <h3>Freelance web developer</h3>
            <small>Independent · 2022 – 2024</small>
            <p>
              Built landing pages and portfolios for local businesses, then
              expanded into web applications, databases and payment
              integrations.
            </p>
            <h4>Live projects</h4>
            {shipped.map((p) => (
              <p key={p.key}>
                <a href={p.url}>
                  <strong>{p.name} ↗</strong>
                </a>{" "}
                — {p.summary}
              </p>
            ))}
          </div>
        </div>
      </article>
    </section>
  );
}
function Notes({ home = false }) {
  return (
    <section className="wrap notes">
      {home ? (
        <div className="split">
          <h3>Studio notes</h3>
          <a href="journal" className="link">
            All articles <Arrow />
          </a>
        </div>
      ) : (
        <Head tag="Journal · MA Developers" title="Studio" end="notes.">
          Practical guides from the studio on mobile design, development and
          maintaining a business website.
        </Head>
      )}
      <div className="cards">
        {studioData.articles.slice(0, home ? 3 : 6).map((a: Note) => (
          <a className="story" key={a.slug} href={a.slug}>
            <img
              src={"media/" + images[a.cover] + ".webp"}
              loading="lazy"
              alt=""
            />
            <small>{a.category}</small>
            <h4>{a.title}</h4>
            <p>{a.intro}</p>
            <span className="link">
              Read article <Arrow />
            </span>
          </a>
        ))}
      </div>
    </section>
  );
}
function ReadNote({ article: a }: { article: Note }) {
  const next =
    studioData.articles[
      (studioData.articles.indexOf(a) + 1) % studioData.articles.length
    ];
  return (
    <section className="wrap reading">
      <a href="journal" className="link">
        <Arrow angle={180} /> Studio notes
      </a>
      <div className="label">{a.category}</div>
      <h1>{a.title}</h1>
      <p>{a.intro}</p>
      <img src={"media/" + images[a.cover] + ".webp"} alt="" />
      {a.body.split(/\n\s*\n/).map((para, i) => {
        const [name, ...body] = para.split("\n");
        return (
          <section key={i}>
            <h3>{name}</h3>
            <p>{body.join(" ")}</p>
          </section>
        );
      })}
      <a href={next.slug} className="link">
        Next · {next.title} <Arrow />
      </a>
    </section>
  );
}
function Feature({ p }: { p: Project }) {
  const s = studioData.projects.find((v) => v.title.startsWith(p[1]));
  return (
    <>
      <img className="widepic" alt="" src={"media/" + covers[p[0]] + ".webp"} />
      <div className="dual feature">
        <div>
          <div className="label">Objective</div>
          <p>{s?.objective}</p>
        </div>
        <div>
          <div className="label">Approach</div>
          <p>{s?.approach}</p>
        </div>
      </div>
    </>
  );
}

function Art({ id }: { id: string }) {
  return (
    <div aria-hidden="true" className={"art " + id}>
      {id === "taskflow" ? (
        <div className="board">
          <strong>▰ TaskFlow</strong>
          <small>Workspace　 /　 Design team</small>
          <h4>Product launch</h4>
          <div>
            {["To do", "In progress", "Done"].map((s, i) => (
              <div key={s}>
                <b>●　{s}</b>
                {[
                  ["Landing page", "Brand photos"],
                  ["App design", "Motion study"],
                  ["Wireframes", "Team brief"],
                ][i].map((t) => (
                  <div key={t}>
                    {t}
                    <hr />
                    ◷　Today　　　 ●
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>
      ) : id === "nova" ? (
        <>
          <div className="sculpt">
            {Array.from({ length: 21 }, (_, i) => (
              <i
                key={i}
                style={{
                  transform: "rotate(" + i * 8 + "deg) translateX(23%)",
                }}
              />
            ))}
          </div>
          <strong>
            nova<sup>®</sup>
          </strong>
        </>
      ) : id === "karyana" ? (
        <>
          <div className="bag">
            Karyana<span>Fresh groceries</span>
          </div>
          <div className="fruit" />
        </>
      ) : id === "fitzone" ? (
        <strong>
          FIT<span>ZONE</span>
        </strong>
      ) : id === "bitebox" ? (
        <>
          <strong>BiteBox</strong>
          <div className="burger">
            <i />
            <i />
            <i />
            <i />
          </div>
        </>
      ) : (
        <>
          <strong>
            Selected
            <br />
            <em>Works.</em>
          </strong>
          <div className="paper" />
        </>
      )}
    </div>
  );
}
function Gallery({ home = false }) {
  const [category, choose] = useState("All");
  return (
    <section className="wrap block" id="selected">
      <div className="label">Design studies</div>
      <div className="split">
        <h2>
          Concept <em>projects.</em>
        </h2>
        {home && (
          <a className="link" href="work">
            All projects <Arrow />
          </a>
        )}
      </div>
      {!home && (
        <div className="filters">
          {["All", "Web apps", "Branding", "Commerce", "Websites"].map((x) => (
            <button
              key={x}
              aria-pressed={category === x}
              onClick={() => choose(x)}
            >
              {x}
            </button>
          ))}
        </div>
      )}
      <div className="grid">
        {projects
          .filter((p) => category === "All" || p[2] === category)
          .slice(0, home ? 2 : 6)
          .map(([id, name, category, description]) => (
            <a className="project" href={id} key={id}>
              <div className="cover">
                <img src={"/media/" + covers[id] + ".webp"} alt="" />
                <span>Concept · {category}</span>
              </div>
              <div className="split">
                <h3>{name}</h3>
                <span>
                  {category} <Arrow angle={-45} />
                </span>
              </div>
              <p>{description}</p>
            </a>
          ))}
      </div>
    </section>
  );
}
function Detail({ project: p }: { project: Project }) {
  const next = projects[(projects.indexOf(p) + 1) % projects.length];
  return (
    <section className="wrap block">
      <a href="work" className="link">
        <Arrow angle={180} /> All work
      </a>
      <h2>
        {p[1]}
        <b>.</b>
      </h2>
      <p>{p[3]}</p>
      <Feature p={p} />
      <Art id={p[0]} />
      <small>Concept artwork · {p[2]}</small>
      <div className="columns">
        <div>
          <div className="label">Design brief</div>
          <p>{p[4]}</p>
        </div>
        <div>
          {p[5].split("|").map((line, i) => (
            <div className="line" key={line}>
              <small>0{i + 1}</small>
              {line}
            </div>
          ))}
        </div>
      </div>
      <Walkthrough p={p} />
      <a href={next[0]} className="link">
        Next project · {next[1]} <Arrow />
      </a>
    </section>
  );
}
function About({ cv = false }) {
  return (
    <section className="wrap block">
      <div className="label">{cv ? "Résumé" : "About me"}</div>
      <h2>
        Muhammad <em>Ayan.</em>
      </h2>
      <div className="columns about">
        <div>
          <h3>Full Stack Developer & AI Tools Builder</h3>
          <p>
            I started by wondering how websites worked. Today I run{" "}
            <a href="studio">MA Developers</a> from Pakistan, working with
            clients remotely from the first sketch through launch.
          </p>
          <p>
            I like problems that connect a screen to the work behind it. A
            customer checks out, an order appears in a dashboard, and the store
            owner can act on it.
          </p>
          {cv ? (
            <>
              <p>{email} · github.com/ayan123-afk</p>
              <button className="primary" onClick={() => window.print()}>
                Print or save PDF <Arrow angle={90} />
              </button>
            </>
          ) : (
            <a className="primary" href="profile">
              View résumé <Arrow />
            </a>
          )}
        </div>
        {!cv && <img src="/ayan.jpg" alt="Muhammad Ayan" />}
      </div>
      <div className="stats">
        {[
          "50+|Projects completed",
          "39+|Happy clients",
          "15+|Technologies",
          "3+|Years of experience",
        ].map((x) => (
          <div key={x}>
            <strong>{x.split("|")[0]}</strong>
            {x.split("|")[1]}
          </div>
        ))}
      </div>
      <h3>Tools and skills</h3>
      {skills.map(([title, items]) => (
        <div className="line" key={title}>
          <strong>{title}</strong>
          <span>{items}</span>
        </div>
      ))}
      {cv && (
        <>
          <h3>Selected projects</h3>
          {projects.slice(0, 3).map((p) => (
            <div className="line" key={p[0]}>
              <strong>{p[1]}</strong>
              {p[3]}
            </div>
          ))}
        </>
      )}
    </section>
  );
}
function Studio() {
  return (
    <section className="wrap block">
      <div className="label">My company</div>
      <div className="columns studio">
        <div>
          <h2>
            MA
            <br />
            <em>Developers.</em>
          </h2>
          <p>
            I founded MA Developers to bring design, development and launch
            support together for small businesses.
          </p>
          <a className="primary" href={company}>
            madevelopers.pages.dev <Arrow angle={-45} />
          </a>
        </div>
        <img
          src="/logo.png"
          alt="MA Developers — Building your digital future"
        />
      </div>
      <a className="link" href="/ma-developers">
        See the studio case study <Arrow />
      </a>
      <h3>From brief to launch</h3>
      {[
        ["Discover", "We agree on the audience, goals, scope and quote."],
        ["Design", "You review wireframes and the visual direction."],
        [
          "Develop",
          "I build the site, share progress and test across screens.",
        ],
        ["Deliver", "We launch, walk through the handover and plan support."],
      ].map(([name, body]) => (
        <div className="line" key={name}>
          <strong>{name}</strong>
          {body}
        </div>
      ))}
      <a href="services" className="link">
        Explore services <Arrow />
      </a>
    </section>
  );
}

const source = [
  ["web", "globe", "Business Websites", 75000],
  ["web", "cart", "E-Commerce", 200000],
  ["web", "user", "Portfolio Websites", 50000],
  ["web", "target", "Landing Pages", 35000],
  ["web", "code", "Frontend Development", 75000],
  ["apps", "app", "Custom Web Apps", 200000],
  ["apps", "db", "Backend & Databases", 100000],
  ["apps", "phone", "Mobile Apps", 250000],
  ["creative", "pen", "UI/UX Design", 60000],
  ["creative", "video", "Video & Motion Graphics", 15000],
  ["support", "gear", "Maintenance & Support", 25000],
  ["apps", "ai", "AI Tools", 0],
] as const;
const scope = [
  [
    "Introduce your business, show what you do and give visitors a clear way to request a quote.",
    "Page structure and navigation|Service pages and enquiry forms|Search titles and social previews",
    "Send your business description, service area, logo and the questions customers ask most often.",
    "fitzone",
  ],
  [
    "Take an order from the product catalogue through payment and into a dashboard your team can use.",
    "Product options and inventory|Shopping cart and checkout|Payment gateway and order management",
    "List your products, variants, delivery areas and preferred payment provider.",
    "karyana",
  ],
  [
    "Give potential clients a quick way to see your strongest work, your role in it and how to reach you.",
    "Personal introduction|Project gallery and case studies|Résumé and contact links",
    "Choose three to six projects. For each one, share your role, visuals and a link if it is public.",
    "folio",
  ],
  [
    "Give one campaign a focused page with a clear offer and one main action.",
    "Campaign copy structure|Mobile signup or booking form|Thank-you state and conversion tracking plan",
    "What should visitors do after clicking your ad? Include the offer, deadline and any brand assets.",
    "fitzone",
  ],
  [
    "Turn an approved design into a responsive interface with reusable components and accessible navigation.",
    "React components and layouts|Keyboard and touch interactions|Loading, empty and error states",
    "Share the design file, supported devices and any API documentation.",
    "taskflow",
  ],
  [
    "Replace spreadsheets and scattered messages with a dashboard, booking system or client portal.",
    "User roles and access|Dashboard and live data|Search, filters and forms",
    "Describe one job from start to finish. Include who does each step and what they need to see.",
    "taskflow",
  ],
  [
    "Connect your interface to the data it needs and define who can read or change each record.",
    "REST APIs and data models|Firebase authentication and Firestore|Third-party integrations",
    "Send a sample record with fictional data and the actions each user role needs.",
    "karyana",
  ],
  [
    "Plan a mobile product around the actions customers take on the go, for Android, iOS or both.",
    "Screen map and interactive prototype|Device layouts and API integration|Test builds and release preparation",
    "Specify platforms, offline needs and any existing website or backend.",
    "bitebox",
  ],
  [
    "Test the path from first visit to checkout, enquiry or signup before committing to development.",
    "User flows and wireframes|Interactive Figma prototype|Component states and design handoff",
    "Bring existing screens and one example of where customers get stuck.",
    "folio",
  ],
  [
    "Give a product launch or channel a recognizable visual style across short videos and branded graphics.",
    "Storyboard and visual direction|Logo motion and titles|Exports for agreed platforms",
    "Send the target platform, duration, brand files and any footage you own.",
    "nova",
  ],
  [
    "Keep an existing website working as content, browsers and business needs change.",
    "Content and dependency updates|Bug fixes and layout checks|Performance reviews",
    "Share the page URL, device, browser and steps that reproduce the issue. Never send passwords in the brief.",
    "fitzone",
  ],
  [
    "Turn a repeated task into a small tool that drafts an answer or organizes information for human review.",
    "Workflow and model selection|Input form and review screen|Sample testing and integration",
    "Describe the task with a fictional example and show what a good result looks like.",
    "taskflow",
  ],
];
const catalog = source.map(([group, icon, name, price], id) => ({
  group,
  icon,
  name,
  price,
  id,
  desc: scope[id][0],
  items: scope[id][1].split("|"),
  brief: scope[id][2],
  example: scope[id][3],
}));
type Offering = (typeof catalog)[number];
const groups: Record<string, string> = {
  all: "All services",
  web: "Websites",
  apps: "Apps & AI",
  creative: "Design & motion",
  support: "Support",
};
const money = (n: number) => "PKR " + n.toLocaleString("en-US");
const cost = (s: Offering) =>
  s.price
    ? money(s.price) + (s.group === "support" ? " / month" : "+")
    : "Custom quote";
const plans = [
  [
    "Starter",
    "35,000",
    "For one offer, an introduction or a short campaign.",
    "Up to 3 pages|Responsive layouts|Contact form|Basic SEO",
    "7",
  ],
  [
    "Business",
    "75,000",
    "For a company that publishes services and updates.",
    "Up to 8 pages|Custom design|Blog and CMS|Advanced SEO",
    "30",
  ],
  [
    "E-Commerce",
    "200,000",
    "For a shop managing products and orders online.",
    "Product catalogue|Cart and checkout|Payment gateway|Admin dashboard",
    "60",
  ],
];
const answers = [
  [
    "How long will the build take?",
    "Most business sites take 2–4 weeks. Stores and custom web apps usually need 4–8 weeks. We agree on dates once the scope, content and integrations are clear.",
  ],
  [
    "What should I prepare?",
    "A short brief, your logo and a few examples are enough to begin. If your writing or photos are unfinished, we can plan which pages to prioritize.",
  ],
  [
    "Can I work with you outside Pakistan?",
    "Yes. I work remotely through email, WhatsApp and video calls. We can arrange payments in PKR or USD.",
  ],
  [
    "How do payments work?",
    "The usual split is 50% to begin and 50% on delivery. Larger projects can be divided into three milestones.",
  ],
  [
    "Can I request changes?",
    "Each stage includes two rounds of revisions. Send one list of changes per round so I can keep the schedule clear. We agree on any extra features separately.",
  ],
  [
    "What happens at launch?",
    "You get the source files, account handover and a short guide to editing your content. Starter includes 7 days of support, Business includes 30 and E-Commerce includes 60.",
  ],
  [
    "Can you maintain an existing site?",
    "Yes. Share the URL and the issue first so I can check the existing setup. Ongoing maintenance starts at PKR 25,000 per month.",
  ],
  [
    "How do I report a problem?",
    "Include the page link, device, browser, steps and what you expected to happen. Hide personal details in screenshots. Use the support form to prepare a report.",
  ],
];
const phases = [
  [
    "Discovery",
    "What should change for your customers?",
    "We walk through the current process, identify the audience and agree on one main outcome. For a gym, that might be getting a visitor from the class list to a confirmed booking.",
    "A written scope, timeline and fixed quote.",
  ],
  [
    "Design",
    "How will someone use it?",
    "I map the steps on a small screen first. You review the wireframes and a clickable design before I write the interface.",
    "An approved prototype, including feedback and error states.",
  ],
  [
    "Development",
    "What needs to work behind the screen?",
    "I connect the interface to the data, test forms and check the critical paths across devices. Each Friday you get a progress update and a list of decisions I need from you.",
    "A working preview you can test with realistic examples.",
  ],
  [
    "Launch",
    "Can your team run it independently?",
    "Together we check links, enquiries, mobile layouts and any checkout steps. I deploy the approved version and walk your team through routine updates.",
    "Source files, account handover, a guide and a support window.",
  ],
];
const icons = [
  "M3 12h18M12 3a9 9 0 1 0 .01 0M12 3q-8 9 0 18 8-9 0-18",
  "M3 4h3l3 12h9l3-9H7M10 20h.2M17 20h.2",
  "M5 21v-3a7 5 0 0 1 14 0v3M12 3a4 4 0 1 0 .01 0",
  "M12 3a9 9 0 1 0 9 9M12 8a4 4 0 1 0 4 4M12 12l9-9m-5 1v4h5",
  "M7 6l-6 6 6 6M17 6l6 6-6 6M14 3l-4 18",
  "M3 3h8v8H3zM15 3h6v6h-6zM3 15h8v6H3zM15 13h6v8h-6z",
  "M3 6a9 3 0 1 0 18 0 9 3 0 1 0-18 0v12c0 4 18 4 18 0V6M3 12c0 4 18 4 18 0",
  "M6 2h12v20H6zM11 19h2",
  "M4 20l2-6L17 3l4 4-11 11zM13 7l4 4",
  "M3 5h18v14H3zM10 9l5 3-5 3z",
  "M3 15v-3a9 9 0 1 1 18 0v5q0 4-8 4M3 12h4v6H3zM17 12h4v6h-4z",
  "M10 3q0 9 9 9-9 0-9 9 0-9-9-9 9 0 9-9M19 1v6m-3-3h6",
];
function SymbolIcon({ id }: { id: number }) {
  return (
    <svg
      className="symbol"
      width="28"
      height="28"
      viewBox="0 0 24 24"
      stroke="currentColor"
      fill="none"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d={icons[id]} />
    </svg>
  );
}
function Wave() {
  return (
    <svg className="wave" viewBox="0 0 620 330" aria-hidden="true">
      <defs>
        <linearGradient id="silk" x1="0" x2="1" y1="0" y2=".3">
          <stop stopColor="#062dd1" stopOpacity="0" />
          <stop offset=".28" stopColor="#1c6fff" />
          <stop offset=".66" stopColor="#8fdfff" />
          <stop offset=".85" stopColor="#4974ff" />
          <stop offset="1" stopColor="#493aff" stopOpacity="0" />
        </linearGradient>
      </defs>
      <g fill="none" stroke="url(#silk)">
        {Array.from({ length: 64 }, (_, i) => (
          <path
            key={i}
            d={
              "M-40 " +
              (178 + i * 1.9) +
              " C180 " +
              (550 - i * 8) +
              " 250 " +
              (-240 + i * 5.6) +
              " 440 " +
              (145 + i * 1.6) +
              " S610 " +
              (300 - i * 5) +
              " 700 " +
              (20 + i * 4)
            }
          />
        ))}
      </g>
    </svg>
  );
}
function Head({
  tag,
  title,
  end,
  children,
}: {
  tag: string;
  title: string;
  end: string;
  children: React.ReactNode;
}) {
  return (
    <div className="pagehead">
      <Wave />
      <div className="label">{tag}</div>
      <h1>
        {title} <em>{end}</em>
      </h1>
      <p>{children}</p>
    </div>
  );
}
function List({ rows }: { rows: string[] }) {
  return (
    <ul className="ticks">
      {rows.map((x) => (
        <li key={x}>{x}</li>
      ))}
    </ul>
  );
}
function Faq({ from = 0, to = 8 }) {
  return (
    <div className="chunk faq">
      <div>
        <div className="label">FAQ</div>
        <h3>Common questions</h3>
        <a className="link" href="support">
          Support centre <Arrow />
        </a>
      </div>
      <div>
        {answers.slice(from, to).map(([q, a]) => (
          <details key={q}>
            <summary>{q}</summary>
            <p>{a}</p>
          </details>
        ))}
      </div>
    </div>
  );
}
function Packages() {
  return (
    <div className="chunk" id="packages">
      <div className="label">Package comparison</div>
      <h3>Choose a starting point</h3>
      <div className="cards">
        {plans.map(([name, rate, desc, features, days]) => (
          <article key={name} className="plan">
            <h4>{name}</h4>
            <p>{desc}</p>
            <strong>PKR {rate}+</strong>
            <List rows={[...features.split("|"), days + " days of support"]} />
            <a href={"contact?plan=" + name} className="outline">
              Discuss {name} <Arrow />
            </a>
          </article>
        ))}
      </div>
      <p className="note">
        Starting prices in Pakistani rupees. We confirm the final scope,
        third-party costs and timeline before work begins.
      </p>
    </div>
  );
}
function Card({
  s,
  selected,
  toggle,
}: {
  s: Offering;
  selected?: boolean;
  toggle?: (id: number) => void;
}) {
  return (
    <article className={"offer " + (selected ? "chosen" : "")}>
      <div className="split">
        <SymbolIcon id={s.id} />
        <small>{groups[s.group]}</small>
      </div>
      <h4>
        <a href={s.icon}>{s.name}</a>
      </h4>
      <p>{s.desc}</p>
      <strong>{cost(s)}</strong>
      <div className="split">
        <a href={s.icon} className="link">
          Details <Arrow angle={-45} />
        </a>
        {toggle && (
          <button aria-pressed={selected} onClick={() => toggle(s.id)}>
            {selected ? "✓ Added" : "+ Quote"}
          </button>
        )}
      </div>
    </article>
  );
}
function Quote({
  selected,
  toggle,
  clear,
}: {
  selected: Offering[];
  toggle: (id: number) => void;
  clear: () => void;
}) {
  const [open, set] = useState(false),
    total = selected.reduce(
      (v, s) => v + (s.group === "support" ? 0 : s.price),
      0,
    );
  return (
    <aside className="quote">
      <div className="wrap">
        {open && (
          <div className="selection">
            {selected.map((s) => (
              <button key={s.id} onClick={() => toggle(s.id)}>
                {s.name} ×
              </button>
            ))}
            <button onClick={clear}>Clear all</button>
          </div>
        )}
        <div className="split">
          <button onClick={() => set(!open)} aria-expanded={open}>
            {open ? "Hide" : "Review"} ({selected.length}) {open ? "−" : "+"}
          </button>
          <strong aria-live="polite">
            {[
              total ? money(total) + "+" : "",
              selected.some((s) => s.group === "support")
                ? "PKR 25,000/mo"
                : "",
              selected.some((s) => !s.price) ? "AI by quote" : "",
            ]
              .filter(Boolean)
              .join(" · ")}
          </strong>
          <a
            className="primary"
            href={"contact?items=" + selected.map((s) => s.icon).join(",")}
          >
            Request quote <Arrow />
          </a>
        </div>
      </div>
    </aside>
  );
}
function Services() {
  const [category, choose] = useState("all"),
    [search, find] = useState(""),
    [sort, order] = useState("default"),
    [ids, change] = useState<number[]>([]),
    [ready, init] = useState(false);
  useEffect(() => {
    try {
      const data = JSON.parse(sessionStorage.getItem("quote") || "[]");
      if (Array.isArray(data)) change(data);
    } catch {}
    init(true);
  }, []);
  useEffect(() => {
    if (!ready) return;
    try {
      sessionStorage.setItem("quote", JSON.stringify(ids));
    } catch {}
  }, [ids, ready]);
  function toggle(id: number) {
    change(ids.includes(id) ? ids.filter((x) => x !== id) : [...ids, id]);
  }
  const chosen = catalog.filter((s) => ids.includes(s.id));
  const result = catalog.filter(
    (s) =>
      (category === "all" || category === s.group) &&
      [s.name, s.desc, ...s.items]
        .join(" ")
        .toLowerCase()
        .includes(search.toLowerCase().trim()),
  );
  if (sort !== "default")
    result.sort((a, b) =>
      !a.price
        ? 1
        : !b.price
          ? -1
          : (a.price - b.price) * (sort === "asc" ? 1 : -1),
    );
  return (
    <section className="wrap inner">
      <Head tag="MA Developers / Services" title="Services &" end="pricing.">
        Explore 12 services or <a href="#packages">compare packages</a>. Add
        services to build an estimate, then send me your brief.
      </Head>
      <div className="tools">
        <input
          type="search"
          aria-label="Search services"
          placeholder="Search services or features"
          value={search}
          onChange={(e) => find(e.target.value)}
        />
        <select
          aria-label="Sort services"
          value={sort}
          onChange={(e) => order(e.target.value)}
        >
          <option value="default">Recommended</option>
          <option value="asc">Lowest price first</option>
          <option value="desc">Highest price first</option>
        </select>
      </div>
      <div className="filters">
        {Object.entries(groups).map(([id, g]) => (
          <button
            key={id}
            aria-pressed={category === id}
            onClick={() => choose(id)}
          >
            {g}
          </button>
        ))}
        <small aria-live="polite">{result.length} results</small>
      </div>
      <div className="cards">
        {result.map((s) => (
          <Card
            s={s}
            key={s.id}
            selected={ids.includes(s.id)}
            toggle={toggle}
          />
        ))}
      </div>
      {!result.length && (
        <p>
          No services matched.{" "}
          <button
            onClick={() => {
              choose("all");
              find("");
            }}
          >
            Clear filters
          </button>
        </p>
      )}
      {chosen.length > 0 && (
        <Quote selected={chosen} toggle={toggle} clear={() => change([])} />
      )}
      <Packages />
      <Faq />
    </section>
  );
}
function ServiceDetail({ s }: { s: Offering }) {
  const example = projects.find((p) => p[0] === s.example)!;
  return (
    <section className="wrap inner">
      <a href="services" className="link">
        <Arrow angle={180} /> All services
      </a>
      <Head tag={groups[s.group]} title={s.name} end="">
        {s.desc}
      </Head>
      <div className="dual">
        <div>
          <h3>What’s included</h3>
          <List rows={s.items} />
          <h3>Before we start</h3>
          <p>{s.brief}</p>
        </div>
        <article className="plan">
          <small>Starting price</small>
          <strong>{cost(s)}</strong>
          <p>
            {s.group === "support"
              ? "Monthly scope depends on the size of your site and how often it changes."
              : "I’ll confirm the scope and timeline after reviewing your brief."}
          </p>
          <a className="primary" href={"contact?items=" + s.icon}>
            Discuss this service <Arrow />
          </a>
          <a className="link" href="process">
            How we work <Arrow />
          </a>
        </article>
      </div>
      <div className="chunk dual">
        <div>
          <div className="label">From the portfolio</div>
          <h3>{example[1]}</h3>
          <p>{example[3]}</p>
          <a className="link" href={example[0]}>
            Explore project <Arrow />
          </a>
        </div>
        <Art id={example[0]} />
      </div>
      <Faq
        from={s.group === "support" ? 5 : 0}
        to={s.group === "support" ? 8 : 3}
      />
    </section>
  );
}

function Journey() {
  return (
    <div className="chunk">
      <div className="label">My journey</div>
      <h3>How the studio grew</h3>
      {[
        [
          "2022",
          "I started freelancing with landing pages and portfolios for friends and local businesses.",
        ],
        [
          "2023",
          "My work expanded to web applications, databases and payment integrations.",
        ],
        [
          "2024",
          "I launched MA Developers with a focus on e-commerce and design.",
        ],
        [
          "2025",
          "The studio began working with clients across Pakistan, the Gulf and beyond.",
        ],
      ].map(([date, t]) => (
        <div className="line" key={date}>
          <strong>{date}</strong>
          {t}
        </div>
      ))}
    </div>
  );
}
function Pathways() {
  return (
    <div className="chunk">
      <div className="label">Work with me</div>
      <h3>Plan your project</h3>
      <div className="cards">
        {[
          [
            "process",
            "The process",
            "See what happens at each stage and when you can request changes.",
          ],
          [
            "pricing",
            "Pricing guide",
            "Compare three packages and see which features and support periods are included.",
          ],
          [
            "support",
            "After launch",
            "Check maintenance options or prepare a report about a page that needs attention.",
          ],
        ].map(([link, t, d]) => (
          <a className="panel" key={link} href={link}>
            <h4>
              {t} <Arrow angle={-45} />
            </h4>
            <p>{d}</p>
          </a>
        ))}
      </div>
    </div>
  );
}
function HomeMore() {
  return (
    <div className="wrap">
      <div className="split">
        <h3>Services at MA Developers</h3>
        <a className="link" href="services">
          All 12 services <Arrow />
        </a>
      </div>
      <div className="cards">
        {[0, 1, 5].map((i) => (
          <Card key={i} s={catalog[i]} />
        ))}
      </div>
      <Pathways />
      <Faq to={4} />
    </div>
  );
}
function Pricing() {
  const [pick, select] = useState(0);
  return (
    <section className="wrap inner">
      <Head tag="Pricing guide" title="Plan your" end="budget.">
        Choose a goal to see a suggested package. For individual features or
        custom work, use the <a href="services">service estimator</a>.
      </Head>
      <h3>What do you need?</h3>
      <div className="filters">
        {[
          "Launch a small site",
          "Publish company updates",
          "Sell products",
        ].map((t, i) => (
          <button key={t} onClick={() => select(i)} aria-pressed={i === pick}>
            {t}
          </button>
        ))}
      </div>
      <div className="panel split" aria-live="polite">
        <div>
          <small>Suggested package</small>
          <h4>
            {plans[pick][0]} · PKR {plans[pick][1]}+
          </h4>
          <p>
            {plans[pick][2]} Includes {plans[pick][4]} days of support.
          </p>
        </div>
        <a className="primary" href={"contact?plan=" + plans[pick][0]}>
          Ask for a quote <Arrow />
        </a>
      </div>
      <Packages />
      <Faq from={3} />
    </section>
  );
}
function Process() {
  return (
    <section className="wrap inner">
      <Head tag="Project process" title="Brief to" end="launch.">
        Most business websites take 2–4 weeks. For a store or a web app, allow
        4–8 weeks depending on integrations and content.
      </Head>
      {phases.map(([stage, question, body, out], i) => (
        <div className="phase dual" key={stage}>
          <div>
            <small>Phase 0{i + 1}</small>
            <h3>{stage}</h3>
          </div>
          <div>
            <h4>{question}</h4>
            <p>{body}</p>
            <strong>{out}</strong>
          </div>
        </div>
      ))}
      <div className="chunk">
        <h3>Project kickoff checklist</h3>
        <Checklist
          rows={[
            "Identify your main audience and one action they should take.",
            "Collect logos, approved content and brand colours.",
            "List essential pages and any existing tools to connect.",
            "Set a target date, budget range and approval contact.",
          ]}
        />
        <a className="primary" href="contact">
          Share your brief <Arrow />
        </a>
      </div>
      <Faq from={3} to={6} />
    </section>
  );
}
function Checklist({ rows }: { rows: string[] }) {
  const [checks, set] = useState<number[]>([]);
  return (
    <div className="checklist">
      {rows.map((t, i) => (
        <label key={t}>
          <input
            type="checkbox"
            checked={checks.includes(i)}
            onChange={(e) =>
              set(
                e.target.checked
                  ? [...checks, i]
                  : checks.filter((v) => v !== i),
              )
            }
          />
          {t}
        </label>
      ))}
      <small aria-live="polite">
        {checks.length} of {rows.length} ready
      </small>
    </div>
  );
}
function Support() {
  return (
    <section className="wrap inner">
      <Head tag="Client support" title="After" end="launch.">
        Get help with an existing build, plan regular updates or check what your
        original package covers.
      </Head>
      <div className="dual">
        <div>
          <h3>Included support</h3>
          <p>
            After launch, get in touch directly by WhatsApp or email. Include
            your project name and launch date so I can check your coverage.
          </p>
          {plans.map((p) => (
            <div className="split line" key={p[0]}>
              <strong>{p[0]}</strong>
              {p[4]} days
            </div>
          ))}
        </div>
        <article className="plan">
          <small>Ongoing maintenance</small>
          <h4>From PKR 25,000 / month</h4>
          <List rows={catalog[10].items} />
          <a className="outline" href="gear">
            Maintenance details <Arrow />
          </a>
        </article>
      </div>
      <div className="chunk">
        <h3>Report a problem</h3>
        <p>
          Use this checklist before sending a report. Avoid sharing passwords,
          payment information or private customer data.
        </p>
        <Checklist
          rows={[
            "Copy the affected page link.",
            "Note your device, browser and when it happened.",
            "Write down the steps and what you expected.",
            "Describe what went wrong and how it affects your work.",
          ]}
        />
        <div className="actions">
          <a className="primary" href="contact?report=1">
            Prepare report <Arrow />
          </a>
          <a className="link" href="https://wa.me/923360184916">
            WhatsApp <Arrow angle={-45} />
          </a>
        </div>
      </div>
      <Faq from={5} />
    </section>
  );
}
const studies = [
  [
    "A teammate updates a task",
    "The board should make a change visible to the rest of the team without a manual refresh.",
    "Sign in and open a shared workspace.|Move a task from To do to In progress.|Check the new status from a second session.",
    "If a connection drops, distinguish a pending update from one that the team can already see.",
  ],
  [
    "One mark in two formats",
    "The same identity needs to read on a small social thumbnail and at the end of a moving title.",
    "Check the silhouette at thumbnail size.|Introduce the mark through a short motion sequence.|Hold the final frame long enough to read the name.",
    "The static version must still communicate the identity when motion is disabled.",
  ],
  [
    "A shopper changes the basket",
    "A customer ordering household essentials needs to see the effect of a quantity change before checking out.",
    "Choose an item and add two units.|Change the quantity and check the new subtotal.|Confirm the order and locate it in the admin view.",
    "If stock runs out during checkout, keep the other items in the basket and identify what changed.",
  ],
  [
    "A visitor books a class",
    "The most important details on a gym page are often the time, type of session and next available slot.",
    "Compare classes from a phone.|Select a suitable time.|Review the booking details before confirming.",
    "When a session fills up, show the next available times close to the original choice.",
  ],
  [
    "A diner edits an order",
    "A menu is easier to use when a diner can revise a choice without losing the rest of their order.",
    "Choose a dish from the menu.|Return to the order and adjust a quantity.|Check the total before sending the order.",
    "An unavailable dish should be identified in the order summary and easy to remove.",
  ],
  [
    "A client reviews the work",
    "A freelance designer needs to show both the finished visual and the decisions behind it.",
    "Browse a short list of selected work.|Open a project to see the designer’s role.|Reach the enquiry link from that project.",
    "Each project needs a direct link so a client can share it without explaining which card to open.",
  ],
];
function Walkthrough({ p }: { p: Project }) {
  const i = projects.indexOf(p),
    [title, body, steps, edge] = studies[i],
    s = catalog[[5, 9, 1, 3, 1, 2][i]];
  return (
    <div className="chunk">
      <div className="label">Example user journey</div>
      <h3>{title}</h3>
      <div className="dual">
        <div>
          <p>{body}</p>
          {steps.split("|").map((t, j) => (
            <div className="line" key={t}>
              <small>0{j + 1}</small>
              {t}
            </div>
          ))}
        </div>
        <div className="panel">
          <h4>What to test</h4>
          <p>{edge}</p>
          <a className="link" href={s.icon}>
            {s.name} <Arrow />
          </a>
        </div>
      </div>
    </div>
  );
}
function Contact({ search }: { search: string }) {
  const direct = process.env.NEXT_PUBLIC_STUDIO_READY === "yes";
  const params = new URLSearchParams(search),
    report = params.has("report"),
    plan = plans.find((p) => p[0] === params.get("plan"));
  const items = catalog.filter((s) =>
    params.get("items")?.split(",").includes(s.icon),
  );
  const selected = report
    ? "Website support"
    : plan
      ? plan[0] + " package"
      : items.length
        ? items.map((s) => s.name).join(", ")
        : "General enquiry";
  const [status, set] = useState(""),
    [kind, choose] = useState(selected);
  const [draft, save] = useState("");
  const [pending, busy] = useState(false);
  const retry = React.useRef({ key: "", id: "" });
  async function compose(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget),
      brief = String(f.get("brief")).trim();
    if (!brief || !String(f.get("name")).trim()) {
      set("Enter your name and a short description.");
      return;
    }
    const message = [
      "Hello MA Developers,",
      kind,
      brief,
      report
        ? ""
        : "Budget: " + f.get("budget") + " · Timing: " + f.get("timing"),
      f.get("name") + " · " + f.get("email"),
    ]
      .filter(Boolean)
      .join("\n\n");
    const mode = (e.nativeEvent as SubmitEvent).submitter?.getAttribute(
      "value",
    );
    save(message);
    if (mode === "studio") {
      const price = String(f.get("limit") || "");
      if (!/^[1-9][0-9]{0,11}$/.test(price) || brief.length < 5) {
        set(
          "For direct submission, enter a positive whole PKR amount and at least five characters in the brief.",
        );
        return;
      }
      const requested =
        kind === selected && items.length
          ? items
          : catalog.filter(
              (s) =>
                s.name === kind ||
                (report && s.id === 10) ||
                (kind === plans[0][0] + " package" && s.id === 3) ||
                (kind === plans[1][0] + " package" && s.id === 0) ||
                (kind === plans[2][0] + " package" && s.id === 1),
            );
      const payload = {
        name: f.get("name"),
        email: f.get("email"),
        topic: kind,
        budget: price,
        timeline: f.get("timing") || "Support",
        details: brief,
        selected: requested.flatMap((s) =>
          studioData.services[s.id] ? [studioData.services[s.id].slug] : [],
        ),
      };
      const key = JSON.stringify(payload);
      if (retry.current.key !== key)
        retry.current = { key, id: crypto.randomUUID() };
      busy(true);
      set("Waiting for MA Developers to confirm…");
      try {
        const res = await fetch("/api/inquiry", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ ...payload, id: retry.current.id }),
          signal: AbortSignal.timeout(15000),
        });
        if (!res.ok || !(await res.json()).saved) throw Error();
        set(
          "Saved in the MA Developers inbox. Reference " +
            retry.current.id.slice(0, 8),
        );
      } catch {
        set(
          "The studio could not confirm receipt. Your brief is still here. Retry or use email or WhatsApp.",
        );
      } finally {
        busy(false);
      }
      return;
    }
    if (mode === "copy") {
      navigator.clipboard
        ?.writeText(message)
        .then(() => set("Brief copied."))
        .catch(() => set("Select the draft below to copy it."));
      set("Your draft is ready below.");
      return;
    }
    set(
      "Review the draft in your app before sending. A copy is available below.",
    );
    location.href =
      mode === "chat"
        ? "https://wa.me/923360184916?text=" + encodeURIComponent(message)
        : "mailto:" +
          email +
          "?subject=" +
          encodeURIComponent(kind) +
          "&body=" +
          encodeURIComponent(message);
  }
  return (
    <section className="wrap inner">
      <Head
        tag={report ? "Client support" : "Contact"}
        title={report ? "Report an" : "Let’s"}
        end={report ? "issue." : "talk."}
      >
        {report
          ? "Tell me which page needs attention and how to reproduce the issue."
          : "Share the goal, audience and timing. I’ll use your brief to confirm the next steps and scope."}
      </Head>
      <div className="dual">
        <div>
          <h3>Contact MA Developers</h3>
          <p>
            <a href={"mailto:" + email}>{email}</a>
          </p>
          <p>
            <a href="https://wa.me/923360184916">
              WhatsApp · +92 336 0184916 ↗
            </a>
          </p>
          <Clock />
          <p>Based in Pakistan. Available for remote projects worldwide.</p>
          {items.length > 0 && kind === selected && (
            <div className="panel">
              <h4>Selected services</h4>
              {items.map((s) => (
                <p key={s.id}>
                  {s.name} · {cost(s)}
                </p>
              ))}
              <a href="services" className="link">
                Edit selection <Arrow />
              </a>
            </div>
          )}
          {!report && (
            <p>
              <a href="support">Need help with an existing site?</a>
            </p>
          )}
        </div>
        <form onSubmit={compose}>
          <label>
            Your name
            <input name="name" autoComplete="name" required maxLength={90} />
          </label>
          <label>
            Email address
            <input name="email" type="email" autoComplete="email" required />
          </label>
          <label>
            Enquiry
            <select
              name="service"
              value={kind}
              onChange={(e) => choose(e.target.value)}
            >
              {Array.from(
                new Set([
                  selected,
                  "General enquiry",
                  ...catalog.map((s) => s.name),
                  ...plans.map((p) => p[0] + " package"),
                ]),
              ).map((t) => (
                <option key={t}>{t}</option>
              ))}
            </select>
          </label>
          {!report && (
            <div className="pair">
              <label>
                Budget (PKR)
                <select name="budget">
                  {[
                    "Open to advice",
                    "Under 50k",
                    "50k–100k",
                    "100k–200k",
                    "200k+",
                  ].map((t) => (
                    <option key={t}>{t}</option>
                  ))}
                </select>
              </label>
              <label>
                Timing
                <select name="timing">
                  {[
                    "Flexible",
                    "Within 2 weeks",
                    "2–4 weeks",
                    "1–2 months",
                    "Later",
                  ].map((t) => (
                    <option key={t}>{t}</option>
                  ))}
                </select>
              </label>
            </div>
          )}
          <label>
            {report ? "Issue details" : "Project brief"}
            <textarea
              name="brief"
              required
              rows={6}
              maxLength={1200}
              placeholder={
                report
                  ? "Page URL, device, steps, expected result and actual result"
                  : "Who is it for? Which features matter most?"
              }
            />
          </label>
          {direct && <label>Budget in PKR for direct submissions
            <input
              name="limit"
              inputMode="numeric"
              placeholder="Optional for email and WhatsApp"
              maxLength={12}
            />
          </label>}
          <div className="actions">
            {direct && <button className="primary" disabled={pending} value="studio">
              {pending ? "Sending…" : "Send to studio"} <Arrow />
            </button>}
            <button className={direct ? "outline" : "primary"} value="email">
              Email draft <Arrow />
            </button>
            <button className="outline" value="chat">
              WhatsApp
            </button>
            <button className="link" value="copy">
              Copy brief
            </button>
          </div>
          <p role="status">
            {status ||
              (direct ? "Send to studio saves your details in the MA Developers inbox. Email and WhatsApp open a draft." : "Review your brief in your email or WhatsApp app before sending.")}
          </p>
          {draft && (
            <textarea
              readOnly
              aria-label="Prepared draft"
              value={draft}
              rows={7}
            />
          )}
        </form>
      </div>
    </section>
  );
}
function Header({ page }: { page: string }) {
  const current = projects.find((p) => p[0] === page);
  const [dark, theme] = useState(false);
  useEffect(() => {
    try {
      theme(localStorage.getItem("appearance") === "dark");
    } catch {}
  }, []);
  useEffect(() => {
    document.documentElement.dataset.theme = dark ? "dark" : "light";
  }, [dark]);

  const [open, toggle] = useState(false),
    [more, expand] = useState(false);
  const extra = [
    ["journal", "Journal"],
    ["pricing", "Pricing"],
    ["process", "Process"],
    ["support", "Support"],
    ["profile", "Résumé"],
  ];
  const active =
    current || shipped.some((p) => p.key === page)
      ? "work"
      : catalog.some((s) => s.icon === page)
        ? "services"
        : page;
  const navItem = ([url, name]: string[]) => (
    <a
      key={url}
      aria-current={active === url ? "page" : undefined}
      href={url === "index" ? "/" : "/" + url}
    >
      {name}
    </a>
  );
  useEffect(() => {
    function close(e: KeyboardEvent) {
      if (e.key === "Escape") {
        toggle(false);
        expand(false);
      }
    }
    function outside(e: PointerEvent) {
      if (!(e.target as Element).closest("header")) {
        toggle(false);
        expand(false);
      }
    }
    document.addEventListener("keydown", close);
    document.addEventListener("pointerdown", outside);
    return () => {
      document.removeEventListener("keydown", close);
      document.removeEventListener("pointerdown", outside);
    };
  }, []);
  return (
    <header>
      <div className="wrap bar">
        <a href="/" aria-label="MA Developers home" className="logo">
          <img src="/logo.png" alt="MA Developers" />
        </a>
        <nav id="nav" className={open ? "open" : ""}>
          {routes.map(navItem)}
          <div className="more">
            <button aria-expanded={more} onClick={() => expand(!more)}>
              More {more ? "−" : "+"}
            </button>
            <div className={more ? "expanded" : ""}>{extra.map(navItem)}</div>
          </div>
        </nav>
        <button
          className="appearance"
          aria-label="Toggle colour theme"
          aria-pressed={dark}
          onClick={() => {
            theme(!dark);
            try {
              localStorage.setItem("appearance", dark ? "light" : "dark");
            } catch {}
          }}
        >
          {dark ? <Sun size={19} /> : <Moon size={19} />}
        </button>
        <a href="contact" className="outline">
          Let’s talk <Arrow angle={-45} />
        </a>
        <button
          className="menu"
          aria-controls="nav"
          aria-expanded={open}
          onClick={() => toggle(!open)}
        >
          {open ? "Close" : "Menu"}
        </button>
      </div>
    </header>
  );
}
export default function Portfolio({
  page,
  search = "",
}: {
  page: string;
  search?: string;
}) {
  const current = projects.find((p) => p[0] === page);
  const article = studioData.articles.find((a) => a.slug === page);

  const service = catalog.find((s) => s.icon === page);
  const views: Record<string, React.ReactNode> = {
    reelfold: <CaseStudy index={0} />,
    "ma-developers": <CaseStudy index={1} />,
    index: (
      <>
        <Intro />
        <LiveWork home />
        <HomeMore />
        <Notes home />
      </>
    ),
    about: (
      <>
        <About />
        <div className="wrap">
          <Journey />
          <Pathways />
        </div>
      </>
    ),
    work: (
      <>
        <LiveWork />
        <Gallery />
        <div className="wrap">
          <Pathways />
        </div>
      </>
    ),
    studio: (
      <>
        <Studio />
        <div className="wrap">
          <Journey />
          <Packages />
          <Faq to={4} />
        </div>
      </>
    ),
    profile: <Resume />,
    journal: <Notes />,
    services: <Services />,
    pricing: <Pricing />,
    support: <Support />,
    process: <Process />,
    contact: <Contact search={search} />,
  };
  return (
    <>
      <Header page={page} />
      <main>
        {article ? (
          <ReadNote article={article} />
        ) : current ? (
          <Detail project={current} />
        ) : service ? (
          <ServiceDetail s={service} />
        ) : (
          views[page]
        )}
      </main>
      <footer className="wrap">
        {page !== "contact" && (
          <a className="cta" href="contact">
            Start a <em>project.</em> <Arrow angle={-45} />
          </a>
        )}
        <div className="map">
          {[
            ...routes,
            ["journal", "Journal"],
            ["pricing", "Pricing"],
            ["process", "Process"],
            ["support", "Support"],
            ["profile", "Résumé"],
            ["contact", "Contact"],
          ].map(([url, title]) => (
            <a href={url === "index" ? "/" : "/" + url} key={url}>
              {title}
            </a>
          ))}
        </div>
        <div className="split">
          <span>© 2026 Muhammad Ayan</span>
          <a href={company}>MA Developers ↗</a>
          <a href={github}>GitHub ↗</a>
          <a href="#">Back to top ↑</a>
        </div>
      </footer>
    </>
  );
}
