const yearNode = document.getElementById("year");
const brandAvatarImage = document.getElementById("brandAvatarImage");
const metaDescriptionNode = document.getElementById("metaDescription");
const pageTitleNode = document.getElementById("pageTitle");
const langSwitchNode = document.querySelector(".lang-switch");
const languageButtons = document.querySelectorAll("[data-lang-switch]");
const translatableNodes = document.querySelectorAll("[data-i18n]");

let activeLanguage = "pl";

const i18n = {
  pl: {
    feedback: {
      title: "Opinie klientów",
      quote: "“Wszystko wyjaśnili w sposób, który naprawdę był zrozumiały, a ich zalecenia były praktyczne i łatwe do zastosowania. Wszystko zostało zrealizowane na czas, a cały proces przebiegał sprawnie i bez stresu.”",
      author: "Aga — klientka Fifth Ace",
    },
    meta: {
      title: "Fifth Ace | Cyber Essentials, audyty i testy penetracyjne dla MŚP w UK",
      description:
        "Przygotowanie do Cyber Essentials, audyty bezpieczeństwa i testy penetracyjne dla firm 10–100 osób w UK. Zdalnie, raport w 5 dni roboczych.",
    },
    ui: {
      langLabel: "Wybór języka",
    },
    nav: {
      services: "Usługi",
      guides: "Strefa usług",
      pricing: "Cennik",
      contact: "Kontakt",
    },
    hero: {
      title: "Cyber Essentials i audyt bezpieczeństwa dla firm do 100 osób",
      lead1:
        "43% brytyjskich firm doświadczyło w ciągu ostatnich 12 miesięcy naruszenia bezpieczeństwa lub cyberataku (dane NCSC / DSIT Cyber Security Breaches Survey). Fifth Ace pomaga małym i średnim firmom uzyskać certyfikat Cyber Essentials, prowadzi audyty bezpieczeństwa i testy penetracyjne — zdalnie, sprawnie, z raportem gotowym w 5 dni roboczych.",
      lead2:
        "Specjalizujemy się w cyberbezpieczeństwie dla firm z sektora prawnego, rachunkowego i e-commerce zatrudniających 10–100 osób.",
      lead3:
        "Kompleksowe wsparcie: od analizy luk i testów penetracyjnych, przez wdrożenie polityk bezpieczeństwa, po szkolenia zespołu i monitoring. Dla firm z klientami lub działalnością w UE dodatkowo prowadzimy odrębny, osobno wyceniany przegląd NIS2.",
      ctaConsult: "Umów bezpłatną konsultację",
      ctaOffer: "Zobacz pakiety cenowe",
    },
    services: {
      title: "Kluczowe usługi",
      card1: {
        title: "Cyberbezpieczeństwo",
        desc: "Audyt gotowości do podstawowego Cyber Essentials kosztuje £799 i obejmuje ocenę pięciu zabezpieczeń: zapór sieciowych, bezpiecznej konfiguracji, kontroli dostępu użytkowników, ochrony przed złośliwym oprogramowaniem i zarządzania aktualizacjami bezpieczeństwa. Obejmuje również priorytetowy plan działań naprawczych. Przygotowanie do Cyber Essentials Plus: osobna wycena po ustaleniu zakresu. Przegląd NIS2 jest odrębną, osobno wycenianą usługą i nie wchodzi w cenę £799. Ocena gotowości do Cyber Essentials nie stanowi pełnej oceny zgodności z NIS2.",
        li1: "Ocena ryzyka i zgodności",
        li2: "Wzmacnianie zabezpieczeń systemów i sieci",
        li3: "Programy świadomości bezpieczeństwa",
        cta: "Zobacz stronę usługi",
      },
      card2: {
        title: "Testy penetracyjne",
        desc: "Realistyczne symulacje ataków na aplikacje, sieci i środowiska chmurowe, zakończone raportem i planem naprawczym.",
        li1: "Testy penetracyjne aplikacji internetowych, API i aplikacji mobilnych",
        li2: "Testy infrastruktury wewnętrznej i zewnętrznej",
        li3: "Ponowne testy po wdrożeniu poprawek",
        cta: "Zobacz stronę usługi",
      },
      now: {
        title: "Usługi dostępne od ręki",
        card1: {
          title: "Przegląd bezpieczeństwa dla małych firm i freelancerów",
          desc: "Sprawdzę podstawowe ryzyka na laptopie i sieci domowej.",
          li1: "Utwardzanie Windows 10/11",
          li2: "Ustawienia Microsoft Defender",
          li3: "Zapora, aktualizacje i podstawowy audyt bezpieczeństwa",
        },
        card2: {
          title: "Pakiet cyberhigieny dla małych firm",
          desc: "Praktyczne wdrożenie nawyków bezpieczeństwa dla małych zespołów.",
          li1: "MFA i menedżer haseł",
          li2: "Bezpieczne kopie zapasowe",
          li3: "Rozpoznawanie prób wyłudzenia danych i oszustw",
        },
        card3: {
          title: "Przegląd bezpieczeństwa sieci domowej",
          desc: "Przegląd bezpieczeństwa sieci domowej i podstawowa konfiguracja.",
          li1: "Konfiguracja routera",
          li2: "Szyfrowanie Wi-Fi",
          li3: "Sieć gościnna",
        },
        card4: {
          title: "Wsparcie IT",
          desc: "Szybka pomoc techniczna dla zespołów, administracja środowiskiem i stała opieka nad infrastrukturą.",
          li1: "Obsługa zgłoszeń i SLA dla firm",
          li2: "Administracja serwerami i stacjami roboczymi",
          li3: "Kopie zapasowe, odzyskiwanie i ciągłość działania",
          cta: "Zobacz stronę usługi",
        },
      },
    },
    portfolio: {
      title: "Dowód, nie tylko deklaracje",
      intro:
        "Każda usługa, którą oferujemy, opiera się na praktycznym doświadczeniu — nie tylko na teorii. Poniżej znajdziesz wybrane laboratoria bezpieczeństwa, które dokumentujemy publicznie na GitHub: testy penetracyjne, wykrywanie zagrożeń i analizę podatności, z mapowaniem na uznawane standardy bezpieczeństwa (Cyber Essentials i NIS2).",
      card1: {
        title: "Wykrywanie ransomware w czasie rzeczywistym",
        desc: "Symulacja ataku ransomware na Windows 11 i jego wykrycie w czasie rzeczywistym metodami analizy entropii i integralności plików.",
        cta: "Zobacz kod na GitHub",
      },
      card2: {
        title: "Ocena podatności infrastruktury",
        desc: "Pełny proces testu: rekonesans, skanowanie podatności i raport z 7 udokumentowanymi ustaleniami ocenionymi wg poziomu ryzyka.",
        cta: "Zobacz kod na GitHub",
      },
      card3: {
        title: "Wdrożenie szyfrowania TLS od podstaw",
        desc: "Budowa własnego CA, podpisanie certyfikatu serwera i konfiguracja HTTPS zgodna z dobrymi praktykami bezpieczeństwa.",
        cta: "Zobacz kod na GitHub",
      },
      ctaAll: "Zobacz pełne portfolio (20+ laboratoriów) →",
    },
    leadMagnet: {
      title: "Sprawdź, gdzie stoisz — za darmo",
      desc: "Bezpłatna lista kontrolna NIS2 dla MŚP. Uzyskaj dostęp do PDF po wypełnieniu krótkiego formularza — bez konieczności podawania adresu e-mail.",
      cta: "Pobierz darmową listę kontrolną NIS2",
    },
    seoHub: {
      title: "Strefa usług i porad bezpieczeństwa",
      intro:
        "Przygotowaliśmy osobne strony usług, żeby łatwiej było znaleźć Fifth Ace po konkretnych hasłach takich jak audyt bezpieczeństwa, testy penetracyjne, wsparcie IT czy zabezpieczenie laptopa firmowego.",
      card1: {
        kicker: "Cyberbezpieczeństwo",
        title: "Cyberbezpieczeństwo dla małych firm",
        desc: "Strona o ochronie kont, poczty, laptopów, kopii zapasowych i podstawowych procedurach bezpieczeństwa.",
        cta: "Przejdź do strony",
      },
      card2: {
        kicker: "Audyt bezpieczeństwa",
        title: "Audyt bezpieczeństwa i ocena ryzyka",
        desc: "Zakres audytu, najczęstsze luki i plan działań dla małej firmy lub freelancera.",
        cta: "Przejdź do strony",
      },
      card3: {
        kicker: "Testy penetracyjne",
        title: "Testy penetracyjne aplikacji i sieci",
        desc: "Informacje o testach aplikacji internetowych, API, sieci wewnętrznej i ponownych testach po poprawkach.",
        cta: "Przejdź do strony",
      },
      card4: {
        kicker: "Wsparcie IT",
        title: "Wsparcie IT dla firm i zespołów",
        desc: "Administracja, pomoc techniczna, utrzymanie stacji roboczych, kopie zapasowe i ciągłość działania.",
        cta: "Przejdź do strony",
      },
      card5: {
        kicker: "Laptop i Wi-Fi",
        title: "Zabezpieczenie laptopa i sieci Wi-Fi",
        desc: "Wzmocnienie zabezpieczeń Windows, router, MFA, Defender i szybki przegląd bezpieczeństwa dla małego biznesu lub domu.",
        cta: "Przejdź do strony",
      },
    },
    faq: {
      title: "FAQ: cyberbezpieczeństwo dla małych firm i freelancerów",
      intro:
        "Ta sekcja odpowiada na pytania, które klienci najczęściej wpisują w Google, gdy szukają praktycznego wsparcia w obszarze cyberbezpieczeństwa.",
      q1: {
        title: "Czym jest audyt bezpieczeństwa dla małej firmy?",
        desc: "Audyt bezpieczeństwa pomaga sprawdzić laptopy, konta, kopie zapasowe, dostęp do poczty, konfigurację Wi-Fi i podstawowe ryzyka w firmie, zanim pojawi się incydent.",
      },
      q2: {
        title: "Kiedy warto zamówić testy penetracyjne?",
        desc: "Testy penetracyjne warto wykonać przed wdrożeniem nowej aplikacji, po większych zmianach w sieci lub wtedy, gdy firma chce realnie sprawdzić odporność systemów i usług.",
      },
      q3: {
        title: "Czy Fifth Ace pomaga zabezpieczyć Windows, router i domowe Wi-Fi?",
        desc: "Tak. Fifth Ace oferuje wzmocnienie zabezpieczeń Windows 10 i 11, przegląd konfiguracji routera, ustawienia Microsoft Defender, podstawowy przegląd zapory sieciowej oraz pomoc w budowaniu bezpiecznych kopii zapasowych.",
      },
      q4: {
        title: "Jakie usługi cyberbezpieczeństwa są dostępne od ręki?",
        desc: "Najszybciej można rozpocząć przegląd bezpieczeństwa dla laptopa firmowego, przegląd bezpieczeństwa sieci domowej, wdrożenie podstawowych zasad cyberhigieny dla małego zespołu oraz podstawowy audyt zabezpieczeń.",
      },
    },
    forWhom: {
      title: "Dopasowane do Twojego biznesu",
      card1: {
        kicker: "Firmy 10–100 pracowników",
        title: "Małe i średnie przedsiębiorstwa",
        desc: "Chcesz mieć pewność, że Twoja firma spełnia uznawane w UK standardy bezpieczeństwa (Cyber Essentials), bez zatrudniania pełnoetatowego specjalisty ds. bezpieczeństwa — a jeśli masz klientów lub działalność w UE, oferujemy odrębny, osobno wyceniany przegląd NIS2.",
      },
      card2: {
        kicker: "Kancelarie i biura rachunkowe",
        title: "Zawody regulowane",
        desc: "Przetwarzasz wrażliwe dane klientów i podlegasz szczególnym wymogom prawnym. Jeden incydent bezpieczeństwa może zniszczyć reputację budowaną latami.",
      },
      card3: {
        kicker: "E-commerce i startupy",
        title: "Firmy online",
        desc: "Skalujesz biznes i zbierasz dane klientów. Bezpieczeństwo musi rosnąć razem z Tobą — zanim pojawi się pierwszy poważny incydent.",
      },
    },
    pricing: {
      title: "Przejrzyste ceny, konkretne efekty",
      intro: "Wszystkie usługi realizowane zdalnie. Ceny w funtach brytyjskich (GBP). Bez ukrytych kosztów.",
      card1: {
        name: "Pakiet bezpieczeństwa na start",
        desc: "Dla freelancerów i firm 1–10 osób. Szybki przegląd i podstawowe utwardzenie bezpieczeństwa.",
        period: "jednorazowo",
        li1: "Audyt bezpieczeństwa laptopa i sieci Wi-Fi",
        li2: "Wzmocnienie zabezpieczeń Windows 10/11",
        li3: "Przewodnik wdrożenia MFA i menedżera haseł",
        li4: "Pisemny raport bezpieczeństwa (PDF)",
        cta: "Zamów teraz",
      },
      card2: {
        name: "Audyt Cyber Essentials",
        desc: "Dla firm 10–100 osób. Ocena gotowości do podstawowego Cyber Essentials i priorytetowy plan działań naprawczych.",
        period: "jednorazowo",
        li1: "Ocena gotowości w zakresie pięciu zabezpieczeń podstawowego Cyber Essentials",
        li2: "Przegląd podatności sieci i systemów",
        li3: "Priorytetowy plan działań naprawczych (PDF)",
        li4: "Szczegółowy raport z audytu (PDF) zawierający wyniki, ocenę ryzyka oraz zalecane działania naprawcze uporządkowane według priorytetu.",
        li5: "30 dni wsparcia e-mail po audycie",
        li6: "Ponowny test po wdrożeniu poprawek",
        li7: "Przygotowanie do Cyber Essentials Plus: osobna wycena po ustaleniu zakresu. Przegląd NIS2 jest odrębną, osobno wycenianą usługą i nie wchodzi w cenę £799.",
        cta: "Zamów teraz",
      },
      card3: {
        name: "Stałe wsparcie vCISO",
        desc: "Wirtualny CISO dla firm potrzebujących stałego wsparcia bezpieczeństwa i zgodności.",
        period: "miesięcznie",
        li1: "Miesięczny przegląd bezpieczeństwa",
        li2: "Skanowanie podatności",
        li3: "Wsparcie reagowania na incydenty",
        li4: "Kwartalny test penetracyjny",
        li5: "Aktualizacje polityk bezpieczeństwa",
        cta: "Zamów teraz",
      },
      disclaimer: "Fifth Ace nie jest jednostką certyfikującą i nie wydaje certyfikatów Cyber Essentials. Certyfikację prowadzą jednostki certyfikujące licencjonowane przez IASME — Fifth Ace przygotowuje Twoją firmę do certyfikacji.",
    },
    contact: {
      title: "Potrzebujesz partnera od bezpieczeństwa?",
      desc: "Skontaktuj się z Fifth Ace i zaplanujmy bezpieczniejszą infrastrukturę.",
      emailPrompt: "Wolisz maila? Napisz bezpośrednio:",
    },
    footer: {
      follow: "Obserwuj nas",
      rights: "Wszelkie prawa zastrzeżone.",
    },
  },
  en: {
    feedback: {
      title: "Client feedback",
      quote: "“They explained everything in a way that actually made sense, and their recommendations were practical and easy to follow. Everything was delivered on time, and the whole process felt smooth and stress-free.”",
      author: "Aga — Fifth Ace client",
    },
    meta: {
      title: "Fifth Ace | Cyber Essentials Readiness, Audits & Pentesting",
      description:
        "Cyber Essentials readiness, security audits and penetration testing for UK businesses with 10–100 staff. Remote delivery, report in 5 working days.",
    },
    ui: {
      langLabel: "Language switch",
    },
    nav: {
      services: "Services",
      guides: "Service pages",
      pricing: "Pricing",
      contact: "Contact",
    },
    hero: {
      title: "Cyber Essentials and security audits for businesses under 100 people",
      lead1:
        "43% of UK businesses experienced a cyber security breach or attack in the last 12 months (NCSC / DSIT Cyber Security Breaches Survey). Fifth Ace helps small and medium businesses achieve Cyber Essentials certification and delivers security audits and penetration testing — remotely, efficiently, with a report ready in 5 working days.",
      lead2:
        "We specialise in cybersecurity for law firms, accountancies, and e-commerce companies with 10–100 employees.",
      lead3:
        "End-to-end support: from gap analysis and penetration testing to security policy implementation, team training, and ongoing monitoring. For businesses with EU clients or operations, we also offer a separate, separately priced NIS2 review.",
      ctaConsult: "Book a free consultation",
      ctaOffer: "View pricing packages",
    },
    services: {
      title: "Core services",
      card1: {
        title: "Cybersecurity",
        desc: "The readiness audit for basic Cyber Essentials costs £799 and assesses five controls: firewalls, secure configuration, user access control, malware protection, and security update management. It also includes a prioritised remediation action plan. Preparation for Cyber Essentials Plus is priced separately after the scope is agreed. The NIS2 review is a separate, separately priced service and is not included in the £799 fee. A Cyber Essentials readiness assessment is not a full NIS2 compliance assessment.",
        li1: "Risk and compliance assessment",
        li2: "System and network hardening",
        li3: "Security awareness programs",
        cta: "Open service page",
      },
      card2: {
        title: "Penetration testing",
        desc: "Realistic attack simulations for applications, networks, and cloud environments, followed by a report and remediation plan.",
        li1: "Web, API, and mobile pentests",
        li2: "Internal and external infrastructure testing",
        li3: "Re-tests after remediation",
        cta: "Open service page",
      },
      now: {
        title: "Services available right now",
        card1: {
          title: "Security check for small businesses / freelancers",
          desc: "I will review basic risks on a laptop and home network.",
          li1: "Windows 10/11 hardening",
          li2: "Microsoft Defender settings",
          li3: "Firewall, updates, and basic security audit",
        },
        card2: {
          title: "Small Business Cyber Hygiene Setup",
          desc: "Practical security hygiene setup for small teams.",
          li1: "MFA and password manager",
          li2: "Secure backups",
          li3: "Phishing awareness",
        },
        card3: {
          title: "Home network security review",
          desc: "Home network security review and baseline configuration.",
          li1: "Router configuration",
          li2: "Wi-Fi encryption",
          li3: "Guest network",
        },
        card4: {
          title: "IT support",
          desc: "Fast technical assistance for teams, environment administration, and continuous infrastructure care.",
          li1: "Ticket handling and SLA support for companies",
          li2: "Server and workstation administration",
          li3: "Backups, recovery, and business continuity",
          cta: "Open service page",
        },
      },
    },
    portfolio: {
      title: "Proof, not just claims",
      intro:
        "Every service we offer is grounded in hands-on experience, not just theory. Below are selected security labs we document publicly on GitHub — penetration testing, threat detection, and vulnerability analysis, mapped to recognised security standards (Cyber Essentials and NIS2).",
      card1: {
        title: "Real-time ransomware detection",
        desc: "Simulated a ransomware attack on Windows 11 and detected it in real time using entropy analysis and file-integrity monitoring.",
        cta: "View code on GitHub",
      },
      card2: {
        title: "Infrastructure vulnerability assessment",
        desc: "Full penetration-testing workflow — reconnaissance, vulnerability scanning, and a report with 7 findings rated by risk.",
        cta: "View code on GitHub",
      },
      card3: {
        title: "TLS encryption built from scratch",
        desc: "Built a custom CA, signed a server certificate, and configured HTTPS end to end following security best practice.",
        cta: "View code on GitHub",
      },
      ctaAll: "See the full portfolio (20+ labs) →",
    },
    leadMagnet: {
      title: "Check where you stand — for free",
      desc: "Free NIS2 checklist for SMEs. Access the PDF after completing a short form — no email address required.",
      cta: "Download the free NIS2 checklist",
    },
    seoHub: {
      title: "Service pages and security guides",
      intro:
        "We created dedicated service pages so Fifth Ace can be found more easily for search terms such as security audit, pentesting, IT support, or laptop security hardening.",
      card1: {
        kicker: "Cybersecurity",
        title: "Cybersecurity for small businesses",
        desc: "A page focused on account security, email protection, laptops, backups, and baseline security processes.",
        cta: "Open page",
      },
      card2: {
        kicker: "Security audit",
        title: "Security audit and risk assessment",
        desc: "Audit scope, common weaknesses, and an action plan for a small business or freelancer.",
        cta: "Open page",
      },
      card3: {
        kicker: "Pentesting",
        title: "Penetration testing for applications and networks",
        desc: "Details about web app, API, internal network testing, and re-tests after remediation.",
        cta: "Open page",
      },
      card4: {
        kicker: "IT support",
        title: "IT support for companies and teams",
        desc: "Administration, helpdesk, workstation maintenance, backups, and business continuity support.",
        cta: "Open page",
      },
      card5: {
        kicker: "Laptop and Wi-Fi",
        title: "Laptop and Wi-Fi security hardening",
        desc: "Windows hardening, router review, MFA, Defender, and a fast security check for home or small business environments.",
        cta: "Open page",
      },
    },
    faq: {
      title: "FAQ: cybersecurity for small businesses and freelancers",
      intro:
        "This section answers questions that people often type into Google when they look for practical cybersecurity support.",
      q1: {
        title: "What is a security audit for a small business?",
        desc: "A security audit helps review laptops, accounts, backups, email access, Wi-Fi configuration, and baseline risks before an incident happens.",
      },
      q2: {
        title: "When should you order penetration testing?",
        desc: "Penetration testing is worth scheduling before a new application launch, after major network changes, or whenever a company wants to verify the resilience of systems and services.",
      },
      q3: {
        title: "Can Fifth Ace help secure Windows, a router, and home Wi-Fi?",
        desc: "Yes. Fifth Ace offers Windows 10 and 11 hardening, router configuration review, Microsoft Defender settings, baseline firewall review, and support for building secure backups.",
      },
      q4: {
        title: "Which cybersecurity services are available right away?",
        desc: "The fastest services to start are a laptop security check, a home network security review, a cyber hygiene setup for a small team, and a baseline security audit.",
      },
    },
    forWhom: {
      title: "Tailored to your business",
      card1: {
        kicker: "10–100 employees",
        title: "Small and medium businesses",
        desc: "You need confidence that your business meets recognised UK security standards (Cyber Essentials), without hiring a full-time security specialist — and if you have EU clients or operations, we offer a separate, separately priced NIS2 review.",
      },
      card2: {
        kicker: "Law firms and accountancies",
        title: "Regulated professions",
        desc: "You process sensitive client data and face strict legal obligations. A single security incident can destroy years of reputation.",
      },
      card3: {
        kicker: "E-commerce and startups",
        title: "Online businesses",
        desc: "You're scaling fast and collecting customer data. Security needs to grow with you — before the first serious incident occurs.",
      },
    },
    pricing: {
      title: "Transparent pricing, clear outcomes",
      intro: "All services delivered remotely. Prices in British Pounds (GBP). No hidden costs.",
      card1: {
        name: "Security Starter",
        desc: "For freelancers and 1–10 person businesses. Quick review and baseline security hardening.",
        period: "one-off",
        li1: "Laptop and Wi-Fi security audit",
        li2: "Windows 10/11 hardening",
        li3: "MFA and password manager setup guide",
        li4: "Written security report (PDF)",
        cta: "Order now",
      },
      card2: {
        name: "Cyber Essentials Readiness Audit",
        desc: "For businesses with 10–100 employees. Basic Cyber Essentials readiness assessment and a prioritised remediation action plan.",
        period: "one-off",
        li1: "Readiness assessment covering the five controls of basic Cyber Essentials",
        li2: "Network and system vulnerability review",
        li3: "Priority remediation action plan (PDF)",
        li4: "Detailed audit report (PDF) with findings, risk assessment and prioritised remediation recommendations.",
        li5: "30-day post-audit email support",
        li6: "Re-test after remediation",
        li7: "Preparation for Cyber Essentials Plus is priced separately after the scope is agreed. The NIS2 review is a separate, separately priced service and is not included in the £799 fee.",
        cta: "Order now",
      },
      card3: {
        name: "vCISO Monthly",
        desc: "Virtual CISO for businesses needing continuous security support and compliance.",
        period: "per month",
        li1: "Monthly security review",
        li2: "Vulnerability scanning",
        li3: "Incident response support",
        li4: "Quarterly penetration test",
        li5: "Security policy updates",
        cta: "Order now",
      },
      disclaimer: "Fifth Ace is not a certification body and does not issue Cyber Essentials certificates. Certification is carried out by IASME-licensed Certification Bodies — Fifth Ace prepares your business for certification.",
    },
    contact: {
      title: "Need a trusted security partner?",
      desc: "Contact Fifth Ace and let's plan a safer infrastructure.",
      emailPrompt: "Prefer email? Write directly:",
    },
    footer: {
      follow: "Follow us",
      rights: "All rights reserved.",
    },
  },
};

function getTranslation(language, key) {
  return key.split(".").reduce((obj, part) => {
    if (!obj || typeof obj !== "object") return undefined;
    return obj[part];
  }, i18n[language]);
}

const STORAGE_KEYS = {
  language: "fifthace_lang",
  theme: "fifthace_theme",
};

function t(key, replacements = {}) {
  const template = getTranslation(activeLanguage, key) ?? getTranslation("pl", key) ?? "";
  return template.replace(/\{(\w+)\}/g, (_, token) => replacements[token] ?? "");
}

function getStoredString(key) {
  try {
    return localStorage.getItem(key);
  } catch (error) {
    return null;
  }
}

function setStoredString(key, value) {
  try {
    localStorage.setItem(key, value);
    return true;
  } catch (error) {
    return false;
  }
}

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, (character) => {
    const escapeMap = {
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;",
    };

    return escapeMap[character] ?? character;
  });
}

function applyLanguage(language) {
  const selectedLanguage = i18n[language] ? language : "pl";
  activeLanguage = selectedLanguage;

  document.documentElement.lang = selectedLanguage;
  document.title = i18n[selectedLanguage].meta.title;

  if (pageTitleNode) {
    pageTitleNode.textContent = i18n[selectedLanguage].meta.title;
  }

  if (metaDescriptionNode) {
    metaDescriptionNode.setAttribute("content", i18n[selectedLanguage].meta.description);
  }

  if (langSwitchNode) {
    langSwitchNode.setAttribute("aria-label", i18n[selectedLanguage].ui.langLabel);
  }

  translatableNodes.forEach((node) => {
    const key = node.dataset.i18n;
    const translation = getTranslation(selectedLanguage, key);
    if (typeof translation === "string") {
      node.textContent = translation;
    }
  });

  const translationNote = document.querySelector("[data-feedback-translation]");
  if (translationNote) {
    translationNote.hidden = selectedLanguage !== "pl";
  }

  languageButtons.forEach((button) => {
    const isActive = button.dataset.langSwitch === selectedLanguage;
    button.classList.toggle("is-active", isActive);
    button.setAttribute("aria-pressed", String(isActive));
  });

  document.dispatchEvent(new CustomEvent("fifthace:language", { detail: selectedLanguage }));
  setStoredString(STORAGE_KEYS.language, selectedLanguage);
}

if (yearNode) {
  yearNode.textContent = String(new Date().getFullYear());
}

if (brandAvatarImage) {
  const markMissingAvatar = () => document.body.classList.add("no-brand-avatar");

  brandAvatarImage.addEventListener("error", markMissingAvatar);

  if (brandAvatarImage.complete && brandAvatarImage.naturalWidth === 0) {
    markMissingAvatar();
  }
}

const savedLanguage = getStoredString(STORAGE_KEYS.language);
applyLanguage(savedLanguage || "pl");

languageButtons.forEach((button) => {
  button.addEventListener("click", () => {
    applyLanguage(button.dataset.langSwitch);
  });
});

// === Theme toggle ===
const MOON_SVG = `<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>`;
const SUN_SVG = `<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="5"/><line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/><line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/></svg>`;

function applyTheme(theme) {
  document.documentElement.dataset.theme = theme;
  const btn = document.getElementById("themeToggle");
  if (btn) {
    btn.innerHTML = theme === "dark" ? SUN_SVG : MOON_SVG;
    btn.setAttribute("aria-label", theme === "dark" ? "Włącz tryb jasny" : "Włącz tryb ciemny");
  }
  setStoredString(STORAGE_KEYS.theme, theme);
}

const themeToggleBtn = document.createElement("button");
themeToggleBtn.id = "themeToggle";
themeToggleBtn.type = "button";
themeToggleBtn.className = "theme-btn";

const navElement = document.querySelector(".nav");
if (navElement) {
  const langSwitchEl = navElement.querySelector(".lang-switch");
  if (langSwitchEl) {
    navElement.insertBefore(themeToggleBtn, langSwitchEl);
  } else {
    navElement.appendChild(themeToggleBtn);
  }
}

themeToggleBtn.addEventListener("click", () => {
  const current = document.documentElement.dataset.theme || "dark";
  applyTheme(current === "dark" ? "light" : "dark");
});

const initialTheme =
  getStoredString(STORAGE_KEYS.theme) ||
  (window.matchMedia && window.matchMedia("(prefers-color-scheme: light)").matches ? "light" : "dark");
applyTheme(initialTheme);

const revealItems = document.querySelectorAll(".reveal");

if (revealItems.length) {
  const showAllItems = () => {
    revealItems.forEach((item) => item.classList.add("visible"));
  };

  const prefersReducedMotion =
    window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (prefersReducedMotion || !("IntersectionObserver" in window)) {
    showAllItems();
  } else {
    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("visible");
          obs.unobserve(entry.target);
        });
      },
      { threshold: 0.15 }
    );

    revealItems.forEach((item) => observer.observe(item));
  }
}
