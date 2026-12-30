import Image from "next/image";
import "./chic-minimal.css";

const projects = [
  {
    name: "こんだてボード",
    href: "https://kondateboard.rndesk.day/",
    host: "kondateboard.rndesk.day",
    year: "2026",
    description:
      "Google Antigravityを使ってみるために作った、浦安市の学校給食を見やすくするWebアプリです。題材は身近で、ほかにも困っている人がいそうなものを選びました。毎月公開される献立PDFを取得し、GeminiとOpenCVで構造化して、学校や日付から見られる形にしています。",
    tools: [
      "Google Antigravity",
      "Next.js",
      "TypeScript",
      "Python",
      "Agent Platform",
      "Gemini API",
      "OpenCV",
      "Firebase Hosting",
      "GitHub Pages",
      "GitHub Actions",
      "LINE Messaging API",
      "PWA",
    ],
    theme: "kondate",
    og: {
      src: "/projects/kondate-og.webp",
      alt: "浦安市の給食献立 こんだてボード",
      width: 1030,
      height: 541,
    },
    screens: [
      {
        src: "/projects/kondate-school.webp",
        alt: "こんだてボードの学校選択画面",
        width: 540,
        height: 1200,
      },
      {
        src: "/projects/kondate-menu.webp",
        alt: "こんだてボードの献立表示画面",
        width: 540,
        height: 1200,
      },
    ],
  },
  {
    name: "Mado",
    href: "https://mado.rndesk.day/",
    host: "mado.rndesk.day",
    year: "2026",
    description:
      "リモートワーク中、ふと窓を見て少し癒やされたいと思ったところから作り始めたWebアプリです。スマホやPCの画面ではなく「窓」のように感じられるよう、映像のつながりや表示の仕方を調整し、画面を意識せず風景を眺められることにこだわっています。実装にはCodex、映像制作にはGoogle Flowと複数の画像・動画生成モデルを使いました。",
    tools: [
      "Codex",
      "Google Flow",
      "Gemini Omni Flash",
      "Nano Banana Pro / 2",
      "Veo 3.1",
      "FFmpeg",
      "Real-ESRGAN",
      "React",
      "TypeScript",
      "Vite",
      "PWA",
      "Cloudflare Pages",
      "Cloudflare R2",
    ],
    theme: "mado",
    og: {
      src: "/projects/mado-og.webp",
      alt: "Mado Living Views",
      width: 1030,
      height: 541,
    },
    screens: [
      {
        src: "/projects/mado-suiban.webp",
        alt: "時計やカレンダーを表示したMadoの操作画面",
        width: 540,
        height: 1170,
      },
      {
        src: "/projects/mado-falls.webp",
        alt: "時計と滝の風景を表示したMadoの待機画面",
        width: 540,
        height: 1170,
      },
    ],
  },
  {
    name: "紋綴",
    href: "https://montsuzuri.rndesk.day/",
    host: "montsuzuri.rndesk.day",
    year: "2026",
    description:
      "Claude Codeで公開した家紋生成アプリをベースに、Gemini Neonを試すついでにGoogle Antigravityで中身を作り直しました。名前や好きな言葉を入れると、同じ入力から毎回同じ紋様が生まれます。12種の伝統紋様とWebGL2の流体演出を組み合わせ、SVGや透過PNGとして保存できるようにしています。",
    tools: [
      "Google Antigravity",
      "Gemini Neon",
      "Claude Code",
      "TypeScript",
      "WebGL2",
      "SVG",
      "GSAP",
      "Web Audio API",
      "Vite",
      "Vitest",
      "Vercel",
    ],
    theme: "montsuzuri",
    og: {
      src: "/projects/montsuzuri-cover.webp",
      alt: "名前や言葉から家紋風の紋様を生成する 紋綴",
      width: 1030,
      height: 579,
    },
    screens: [
      {
        src: "/projects/montsuzuri-indigo.webp",
        alt: "深藍と蒼海テーマで生成された紋綴の家紋表示画面",
        width: 540,
        height: 1200,
      },
      {
        src: "/projects/montsuzuri-theme.webp",
        alt: "和紙と水墨テーマに切り替えた紋綴の家紋表示画面",
        width: 540,
        height: 1200,
      },
    ],
  },
] as const;

const history = [
  { years: "2017—2021", role: "Web Application Development", note: "Freelance" },
  { years: "2021—2024", role: "Software Engineering", note: "Data" },
  { years: "2024—", role: "System Planning / DX", note: "System Design / GenAI" },
] as const;

const skillGroups = [
  {
    label: "Languages",
    items: ["Java", "Ruby", "JavaScript", "SQL", "Shell Script", "Python", "Kotlin"],
  },
  {
    label: "Database",
    items: ["Oracle", "PostgreSQL", "DynamoDB"],
  },
  {
    label: "Environment",
    items: [
      "Linux",
      "Windows",
      "AWS",
      "Docker",
      "Git",
      "GitHub",
    ],
  },
  {
    label: "Experience",
    items: [
      "System Planning / DX",
      "System Design / GenAI",
      "Web Applications",
      "Batch Processing",
      "Data Processing",
      "Automation",
      "Operations",
    ],
  },
] as const;

const aiDevelopment = [
  { project: "こんだてボード", agent: "Antigravity", model: "Gemini" },
  { project: "Mado", agent: "Codex", model: "GPT" },
  { project: "紋綴", agent: "Claude Code / Antigravity", model: "Claude / Gemini" },
] as const;

const deployment = [
  { project: "こんだてボード", service: "Firebase Hosting / GitHub Pages" },
  { project: "Mado", service: "Cloudflare Pages / R2" },
  { project: "紋綴", service: "Vercel" },
] as const;

const profileLinks = [
  { label: "LinkedIn", href: "https://www.linkedin.com/in/ryonishizaki/" },
  { label: "GitHub", href: "https://github.com/droprop" },
] as const;

export default function Home() {
  const currentYear = new Date().getFullYear();

  return (
    <main id="top" className="chic-minimal">
      <a className="skip-link" href="#desk">
        個人で作ったものへ移動
      </a>

      <div className="page">
        <header className="site-header">
          <div className="identity">
            <a href="#top" aria-label="RN Desk ページ上部へ">
              RN Desk
            </a>
          </div>
          <nav aria-label="ページ内ナビゲーション">
            <a href="#desk">つくったもの</a>
            <a href="#experience">経歴</a>
          </nav>
        </header>

        <section className="hero" aria-labelledby="hero-title">
          <p className="location">rndesk.day</p>
          <h1 id="hero-title">
            R.N. <span>/ Software Engineer</span>
          </h1>
          <p className="hero-summary">
            個人で作ったものと、そのとき使った技術をまとめています。
          </p>
        </section>

        <section className="about" id="about" aria-labelledby="about-title">
          <h2 id="about-title">About</h2>
          <div className="about-copy">
            <p>
              業務システムの開発やデータ処理、保守・運用を経験し、今はシステム企画やDXの領域で、設計から生成AIを使ったツールの内製開発、導入まで取り組んでいます。仕事では問題や課題をはっきりさせ、そこから始めるようにしています。システムを作ることは解決方法のひとつだと思っています。
            </p>
            <p>
              個人では、気になったものは実際に触り、使い心地や特徴を確かめるようにしています。ここに載せているものはAIコーディングツールを実際に使うことを目的に作り、公開後も必要に応じて更新しています。
            </p>
            <div className="profile-links" aria-label="外部プロフィール">
              {profileLinks.map((link) => (
                <a href={link.href} target="_blank" rel="noreferrer" key={link.label}>
                  {link.label} <span aria-hidden="true">↗</span>
                </a>
              ))}
            </div>
          </div>
        </section>

        <section className="desk" id="desk" aria-labelledby="desk-title">
          <header className="section-intro">
            <p className="section-name">Projects</p>
            <div>
              <h2 id="desk-title">個人で作ったもの</h2>
            </div>
          </header>

          <div className="project-list">
            {projects.map((project, index) => (
              <article className="project" key={project.name}>
                <header className="project-file">
                  <span>
                    {String(index + 1).padStart(2, "0")} / {project.year}
                  </span>
                  <a href={project.href} target="_blank" rel="noreferrer">
                    {project.host} <span aria-hidden="true">↗</span>
                  </a>
                </header>

                <div className="project-body">
                  <div className="project-record">
                    <h3>{project.name}</h3>
                    <p className="project-description">{project.description}</p>
                    <ul className="tool-list" aria-label={`${project.name}で使ったもの`}>
                      {project.tools.map((tool) => (
                        <li key={tool}>{tool}</li>
                      ))}
                    </ul>
                  </div>

                  <div className={`project-media project-media--${project.theme}`}>
                    <a
                      className="og-card"
                      href={project.href}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={`${project.name}のサイトを見る`}
                    >
                      <Image
                        src={project.og.src}
                        alt={project.og.alt}
                        width={project.og.width}
                        height={project.og.height}
                        sizes="(max-width: 720px) calc(100vw - 40px), 480px"
                        priority={index === 0}
                        unoptimized
                      />
                    </a>
                    <div className="phone-pair" aria-label={`${project.name}の画面例`}>
                      {project.screens.map((screen) => (
                        <figure className="phone-figure" key={screen.src}>
                          <div className="phone-frame">
                            <Image
                              src={screen.src}
                              alt={screen.alt}
                              width={screen.width}
                              height={screen.height}
                              sizes="(max-width: 720px) 42vw, 175px"
                              unoptimized
                            />
                          </div>
                        </figure>
                      ))}
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="practice" aria-labelledby="practice-title">
          <header className="section-intro practice-intro">
            <p className="section-name">Making</p>
            <div>
              <h2 id="practice-title">制作と公開</h2>
              <p>
                AIコーディングツールは主要なものを自分で使っておくことが大切だと考え、Google、OpenAI、Anthropicの各ツールを使いました。公開先もプロジェクトごとに異なるサービスを選んでいます。
              </p>
            </div>
          </header>

          <div className="practice-grid">
            <div className="practice-table" aria-label="AIコーディングエージェントとモデル">
              <p className="practice-label">AI coding</p>
              {aiDevelopment.map((item) => (
                <div className="practice-row" key={item.project}>
                  <span>{item.project}</span>
                  <strong>{item.agent}</strong>
                  <small>{item.model}</small>
                </div>
              ))}
            </div>
            <div className="practice-table" aria-label="公開先">
              <p className="practice-label">Deployment</p>
              {deployment.map((item) => (
                <div className="practice-row practice-row--deployment" key={item.project}>
                  <span>{item.project}</span>
                  <strong>{item.service}</strong>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="work" id="experience" aria-labelledby="work-title">
          <header className="section-intro work-intro">
            <p className="section-name">Experience</p>
            <div>
              <h2 id="work-title">Selected Experience</h2>
            </div>
          </header>

          <div className="work-grid">
            <div className="experience-total">
              <span>Software Engineering</span>
              <strong>12+ years</strong>
            </div>

            <ol className="history" aria-label="職歴の概要">
              {history.map((item) => (
                <li key={item.years}>
                  <time>{item.years}</time>
                  <div>
                    <strong>{item.role}</strong>
                    <span>{item.note}</span>
                  </div>
                </li>
              ))}
            </ol>
          </div>

          <div className="skills" aria-label="技術スタック">
            {skillGroups.map((group) => (
              <section className="skill-group" key={group.label}>
                <h3>{group.label}</h3>
                <ul>
                  {group.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </section>
            ))}
          </div>
        </section>

        <footer>
          <p>© {currentYear} RN Desk</p>
          <p>RN Desk</p>
          <a href="#top">上へ戻る ↑</a>
        </footer>
      </div>
    </main>
  );
}
