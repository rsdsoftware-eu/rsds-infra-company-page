import { useEffect, useState } from "react";

type Locale = "en" | "pl";
type Page = "home" | "company" | "extractor";
type User = { name?: string; email?: string };
type CompanyCopy = {
  language: string;
  heroTitle: string;
  heroText: string;
  javaTitle: string;
  javaLead: string;
  javaCards: [string, string][];
  aiTitle: string;
  aiLead: string;
  aiCards: [string, string][];
  teamTitle: string;
  teamLead: string;
  teamCards: [string, string][];
  servicesTitle: string;
  servicesLead: string;
  servicesCards: [string, string][];
  contactTitle: string;
  contactLead: string;
};

const providers = [
  { id: "google", label: "Continue with Google", icon: "G" },
  { id: "microsoft", label: "Continue with Microsoft", icon: "▦" },
  { id: "facebook", label: "Continue with Facebook", icon: "f" },
  { id: "apple", label: "Continue with Apple", icon: "●" },
];

const companyCopy = {
  en: {
    language: "EN",
    heroTitle: "Professional Java software development with AI-powered support",
    heroText:
      "RSD Software is a Java software development company. We use AI to accelerate engineering, while senior engineers own architecture, quality, and outcomes.",
    javaTitle: "Java software development",
    javaLead:
      "We design and build production-grade backend systems in Java—from APIs and microservices to data-heavy platforms—with reliability and maintainability in mind.",
    javaCards: [
      ["Backend & APIs", "Spring Boot services, REST and event-driven APIs built for clarity and longevity."],
      ["Architecture", "Pragmatic, well-documented architecture that fits your domain."],
      ["Quality & testing", "Automated tests, code review, and CI help changes ship safely."],
    ],
    aiTitle: "AI-assisted engineering",
    aiLead:
      "AI supports research, code review, refactoring, and documentation. It is a tool in the hands of engineers—not a replacement for engineering judgment.",
    aiCards: [
      ["Faster delivery", "AI helps with boilerplate and exploration so we can focus on the hard parts."],
      ["Human-reviewed", "Experienced developers review and validate every change."],
      ["Sound decisions", "Architecture and technical trade-offs stay with senior engineers."],
    ],
    teamTitle: "Experienced software professionals",
    teamLead:
      "Projects are led by Java developers who have built and operated production systems. We take responsibility for what we ship.",
    teamCards: [
      ["Senior ownership", "Experienced engineers lead each project from design to delivery."],
      ["Accountable delivery", "We own quality, security, and maintainability end to end."],
      ["Long-term thinking", "We build software teams can understand, extend, and trust."],
    ],
    servicesTitle: "Services",
    servicesLead: "Practical software services built around your goals.",
    servicesCards: [
      ["Custom Java development", "New applications and services tailored to your domain."],
      ["Modernization", "Refactoring and upgrades for existing Java systems."],
      ["API & integration", "Robust APIs and integrations between your systems."],
      ["Consulting & review", "Architecture reviews, code audits, and engineering guidance."],
    ],
    contactTitle: "Let’s build something reliable",
    contactLead: "Tell us about your project. Delivery is led by experienced Java engineers, supported by AI.",
  },
  pl: {
    language: "PL",
    heroTitle: "Profesjonalne tworzenie oprogramowania Java ze wsparciem AI",
    heroText:
      "RSD Software tworzy oprogramowanie Java. Wykorzystujemy AI, aby przyspieszać pracę, a odpowiedzialność za architekturę, jakość i rezultaty pozostaje po stronie doświadczonych inżynierów.",
    javaTitle: "Tworzenie oprogramowania Java",
    javaLead:
      "Projektujemy i budujemy produkcyjne systemy backendowe w Javie — od API i mikroserwisów po platformy przetwarzające duże ilości danych.",
    javaCards: [
      ["Backend i API", "Usługi Spring Boot oraz API REST i event-driven projektowane z myślą o trwałości."],
      ["Architektura", "Pragmatyczna, dobrze udokumentowana architektura dopasowana do domeny."],
      ["Jakość i testy", "Testy automatyczne, przeglądy kodu i CI pomagają bezpiecznie wdrażać zmiany."],
    ],
    aiTitle: "Inżynieria wspierana przez AI",
    aiLead:
      "AI wspiera analizę, przeglądy kodu, refaktoryzację i dokumentację. Jest narzędziem inżynierów, a nie zamiennikiem ich wiedzy.",
    aiCards: [
      ["Szybsza realizacja", "AI pomaga w powtarzalnych zadaniach, aby skupić się na trudnych problemach."],
      ["Weryfikacja przez człowieka", "Doświadczeni programiści sprawdzają każdą zmianę."],
      ["Trafne decyzje", "Architektura i decyzje techniczne pozostają po stronie seniorów."],
    ],
    teamTitle: "Doświadczeni specjaliści IT",
    teamLead:
      "Projekty prowadzą programiści Java, którzy budowali i utrzymywali systemy produkcyjne. Bierzemy odpowiedzialność za dostarczane rozwiązania.",
    teamCards: [
      ["Doświadczenie", "Doświadczeni inżynierowie prowadzą projekty od projektu do wdrożenia."],
      ["Odpowiedzialność", "Dbamy o jakość, bezpieczeństwo i łatwość utrzymania."],
      ["Długofalowe podejście", "Tworzymy oprogramowanie, które zespoły mogą rozwijać i któremu mogą ufać."],
    ],
    servicesTitle: "Usługi",
    servicesLead: "Praktyczne usługi programistyczne dopasowane do Twoich celów.",
    servicesCards: [
      ["Dedykowane rozwiązania Java", "Nowe aplikacje i usługi dopasowane do Twojej domeny."],
      ["Modernizacja", "Refaktoryzacja i aktualizacje istniejących systemów Java."],
      ["API i integracje", "Niezawodne API i integracje pomiędzy systemami."],
      ["Konsulting i przeglądy", "Przeglądy architektury, audyty kodu i wsparcie zespołów."],
    ],
    contactTitle: "Zbudujmy coś niezawodnego",
    contactLead: "Opowiedz nam o swoim projekcie. Doświadczonych inżynierów Java wspiera AI.",
  },
} satisfies Record<Locale, CompanyCopy>;

const appDetails = {
  home: {
    en: {
      welcome: "Your workspace,",
      subtitle: "A calm place to get things moving.",
      section: "Your applications",
      helper: "Choose a workspace to continue.",
    },
    pl: {
      welcome: "Twoja przestrzeń pracy,",
      subtitle: "Spokojne miejsce, by ruszyć dalej.",
      section: "Twoje aplikacje",
      helper: "Wybierz aplikację, aby kontynuować.",
    },
  },
  extractor: {
    en: {
      welcome: "AI Job Extractor",
      subtitle: "Turn incoming opportunities into a clear, searchable pipeline.",
      section: "Your job inbox",
      helper: "The extraction workspace will be connected here in a later step.",
    },
    pl: {
      welcome: "AI Job Extractor",
      subtitle: "Zamień nowe oferty w przejrzysty i łatwy do przeszukania proces.",
      section: "Skrzynka ofert",
      helper: "Moduł ekstrakcji zostanie tutaj podłączony w kolejnym etapie.",
    },
  },
};

function Brand() {
  return (
    <span className="brand-mark" aria-label="RSD Software">
      <span>R</span>
    </span>
  );
}

function ThemeSwitch({ theme, onToggle }: { theme: "night" | "day"; onToggle: () => void }) {
  return (
    <button className="theme-switch" type="button" onClick={onToggle} aria-label={`Switch to ${theme === "night" ? "day" : "night"} theme`}>
      <span aria-hidden="true">{theme === "night" ? "☼" : "☾"}</span>
      <span>{theme === "night" ? "Night" : "Day"}</span>
    </button>
  );
}

function App() {
  const [theme, setTheme] = useState<"night" | "day">(
    () => (localStorage.getItem("rsd-theme") as "night" | "day" | null) ?? "night",
  );
  const [locale, setLocale] = useState<Locale>(
    () => (localStorage.getItem("rsd-language-preference") as Locale | null) ?? "en",
  );
  const [page, setPage] = useState<Page>("home");
  const [user, setUser] = useState<User | null>(null);
  const [authChecked, setAuthChecked] = useState(false);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    localStorage.setItem("rsd-theme", theme);
  }, [theme]);

  useEffect(() => {
    const preferred = localStorage.getItem("rsd-language-preference");
    const pathname = window.location.pathname;
    if (!preferred && pathname === "/" && !sessionStorage.getItem("rsd-country-checked")) {
      const controller = new AbortController();
      const timeout = window.setTimeout(() => controller.abort(), 2000);
      fetch("https://api.country.is/", {
        cache: "no-store",
        credentials: "omit",
        referrerPolicy: "no-referrer",
        signal: controller.signal,
      })
        .then((response) => {
          if (!response.ok) throw new Error(`Country lookup failed with status ${response.status}`);
          return response.json() as Promise<{ country?: string }>;
        })
        .then(({ country }) => {
          sessionStorage.setItem("rsd-country-checked", "true");
          if (country?.toUpperCase() === "PL") {
            setLocale("pl");
            localStorage.setItem("rsd-language-preference", "pl");
          }
        })
        .catch(() => {
          sessionStorage.setItem("rsd-country-checked", "true");
        })
        .finally(() => window.clearTimeout(timeout));
    }

    const controller = new AbortController();
    fetch("/api/auth/me", { credentials: "include", signal: controller.signal })
      .then((response) => {
        if (response.status === 401 || response.status === 403) return null;
        if (!response.ok) throw new Error(`Authentication check failed with status ${response.status}`);
        return response.json() as Promise<User>;
      })
      .then((account) => setUser(account))
      .catch((error: unknown) => {
        if (!(error instanceof DOMException && error.name === "AbortError")) {
          console.info("The identity service is not available; sign-in becomes available when the backend is running.");
        }
      })
      .finally(() => setAuthChecked(true));

    return () => controller.abort();
  }, []);

  const copy = companyCopy[locale];
  const dashboard = appDetails[page === "extractor" ? "extractor" : "home"][locale];

  function changeLocale(next: Locale) {
    setLocale(next);
    localStorage.setItem("rsd-language-preference", next);
  }

  function renderCompany() {
    const cards = (items: string[][]) => (
      <div className="company-grid">
        {items.map(([title, description]) => (
          <article className="company-card" key={title}>
            <h3>{title}</h3>
            <p>{description}</p>
          </article>
        ))}
      </div>
    );
    return (
      <main className="company-page">
        <section className="company-hero">
          <div className="company-eyebrow"><span className="status-dot" /> RSD SOFTWARE · RSD-SOFTWARE.EU</div>
          <h1>{copy.heroTitle}</h1>
          <p>{copy.heroText}</p>
          <div className="hero-actions">
            <button className="button button-primary" onClick={() => document.getElementById("company-contact")?.scrollIntoView({ behavior: "smooth" })}>Start a project <span>↗</span></button>
            <button className="button button-quiet" onClick={() => document.getElementById("company-services")?.scrollIntoView({ behavior: "smooth" })}>Explore services <span>↓</span></button>
          </div>
        </section>
        <section className="company-section">
          <div className="section-kicker">01 / ENGINEERING</div><h2>{copy.javaTitle}</h2><p className="company-lead">{copy.javaLead}</p>
          {cards(copy.javaCards)}
          <div className="certification"><span>✳</span> Oracle Certified Professional · Java SE 11 <i>✳</i> Oracle Certified Professional · Java 6</div>
        </section>
        <section className="company-section section-tinted">
          <div className="section-kicker">02 / INTELLIGENCE</div><h2>{copy.aiTitle}</h2><p className="company-lead">{copy.aiLead}</p>{cards(copy.aiCards)}
        </section>
        <section className="company-section">
          <div className="section-kicker">03 / PEOPLE</div><h2>{copy.teamTitle}</h2><p className="company-lead">{copy.teamLead}</p>{cards(copy.teamCards)}
        </section>
        <section id="company-services" className="company-section section-tinted">
          <div className="section-kicker">04 / WHAT WE DO</div><h2>{copy.servicesTitle}</h2><p className="company-lead">{copy.servicesLead}</p>{cards(copy.servicesCards)}
        </section>
        <section id="company-contact" className="company-section company-contact">
          <div className="section-kicker">05 / SAY HELLO</div><h2>{copy.contactTitle}</h2><p className="company-lead">{copy.contactLead}</p>
          <a className="button button-primary" href="mailto:contact@rsdsoftware.eu">contact@rsdsoftware.eu <span>↗</span></a>
        </section>
        <footer className="company-footer">© 2026 RSD Software · Robust Java software, AI-powered support, delivered by experienced professionals.</footer>
      </main>
    );
  }

  return (
    <div className={`app-shell ${page === "extractor" ? "app-extractor" : ""}`}>
      <aside className="sidebar">
        <button className="brand-home" onClick={() => setPage("home")} aria-label="Go to application home"><Brand /><span className="brand-name">rsd<span>.</span></span></button>
        <div className="workspace-label">WORKSPACE</div>
        <nav className="side-nav" aria-label="Workspace navigation">
          <button className={page === "home" ? "nav-item active" : "nav-item"} onClick={() => setPage("home")}><span className="nav-icon">⌂</span> Overview</button>
          <button className={page === "extractor" ? "nav-item active" : "nav-item"} onClick={() => setPage("extractor")}><span className="nav-icon">✳</span> AI Job Extractor</button>
          <button className="nav-item" onClick={() => setPage("company")}><span className="nav-icon">◫</span> Company</button>
        </nav>
        <div className="sidebar-bottom">
          <span className="system-indicator"><span className="status-dot" /> All systems ready</span>
          <div className="user-row"><div className="avatar">{user?.name?.[0]?.toUpperCase() ?? "R"}</div><div className="user-copy"><strong>{user?.name ?? "RSD workspace"}</strong><span>{user?.email ?? "Sign in to sync your work"}</span></div><span className="user-menu">···</span></div>
        </div>
      </aside>
      <main className="main-panel">
        <header className="topbar">
          <div className="breadcrumbs"><span>Workspace</span><span className="crumb-separator">/</span><strong>{page === "company" ? "Company" : page === "extractor" ? "AI Job Extractor" : "Overview"}</strong></div>
          <div className="topbar-actions">
            {page === "company" && <div className="language-switch" aria-label="Choose language"><button className={locale === "en" ? "selected" : ""} onClick={() => changeLocale("en")}>EN</button><button className={locale === "pl" ? "selected" : ""} onClick={() => changeLocale("pl")}>PL</button></div>}
            <ThemeSwitch theme={theme} onToggle={() => setTheme(theme === "night" ? "day" : "night")} />
            {user ? <span className="signed-in"><span className="status-dot" /> Signed in</span> : <a className="topbar-login" href="#sign-in">Sign in <span>↗</span></a>}
          </div>
        </header>
        {page === "company" ? renderCompany() : !user ? (
          <div className="welcome-layout">
            <section className="welcome-copy">
              <div className="eyebrow"><span className="status-dot" /> YOUR RSD WORKSPACE</div>
              <h1>Good work<br />starts <em>here.</em></h1>
              <p>Your tools, thoughtfully brought together. Sign in to continue to your workspace.</p>
              <div className="welcome-footnote"><span>✳</span> Built for people who build things.</div>
            </section>
            <section className="signin-card" id="sign-in">
              <div className="card-overline">WELCOME BACK</div>
              <h2>Sign in to RSD</h2>
              <p className="signin-description">Choose your preferred account to securely continue.</p>
              <div className="provider-list">
                {providers.map((provider) => (
                  <a className="provider-button" key={provider.id} href={`/oauth2/authorization/${provider.id}`}>
                    <span className={`provider-icon provider-${provider.id}`}>{provider.icon}</span>{provider.label}<span className="provider-arrow">↗</span>
                  </a>
                ))}
              </div>
              <p className="privacy-note"><span>⌑</span> Secure sign-in · Your password stays with your provider</p>
              {!authChecked && <span className="sr-only" aria-live="polite">Checking sign-in status</span>}
            </section>
          </div>
        ) : (
          <section className="dashboard-content">
            <div className="dashboard-eyebrow"><span className="status-dot" /> YOUR RSD WORKSPACE</div>
            <h1>{dashboard.welcome} <em>{user.name?.split(" ")[0] ?? "friend"}.</em></h1>
            <p className="dashboard-subtitle">{dashboard.subtitle}</p>
            <div className="dashboard-heading"><div><span className="section-kicker">THE TOOLKIT</span><h2>{dashboard.section}</h2></div><p>{dashboard.helper}</p></div>
            {page === "extractor" ? (
              <div className="extractor-panel">
                <div className="extractor-icon">✳</div><div><span className="card-overline">AI JOBS · INBOX</span><h3>Your workspace is being prepared.</h3><p>{dashboard.helper}</p></div><span className="coming-soon">IN DEVELOPMENT</span>
              </div>
            ) : (
              <div className="application-grid">
                <button className="application-card extractor-card" onClick={() => setPage("extractor")}>
                  <span className="app-card-top"><span className="app-icon">✳</span><span className="app-card-arrow">↗</span></span>
                  <span className="app-category">INTELLIGENCE · 01</span><strong>AI Job Extractor</strong>
                  <span className="app-description">Find your next opportunity. Let the details come to you.</span>
                  <span className="app-card-bottom"><span className="status-dot" /> Open workspace</span>
                </button>
                <div className="application-card future-card">
                  <span className="app-card-top"><span className="app-icon muted-icon">＋</span><span className="app-status">ON THE WAY</span></span>
                  <span className="app-category">YOUR TOOLKIT · 02</span><strong>More room to grow</strong>
                  <span className="app-description">New tools will find their home here.</span>
                  <span className="app-card-bottom">Thoughtfully in progress</span>
                </div>
              </div>
            )}
            <div className="dashboard-note"><span>✦</span><span><strong>One workspace. Less noise.</strong><br />Your applications share a calm, consistent home.</span></div>
          </section>
        )}
      </main>
    </div>
  );
}

export default App;
