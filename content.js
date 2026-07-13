// ============================================================
//  EDIT ONLY THIS FILE to change what the site says.
//  Anything marked TODO is still a guess — replace it.
// ============================================================

export const profile = {
  name: "Keerthana Panyala",
  initials: "KP",
  role: "Data Analyst",
  company: "YouVersion",
  location: "Richardson, TX",

  email: "keerthanapanyala@gmail.com",
  linkedin: "https://www.linkedin.com/in/keerthanapanyala/",
  github: "https://github.com/KeerthanaPanyala",
  resume: "/resume.pdf", // drop your resume.pdf into the /public folder
  photo: "/keerthana.jpg",

  // the little card floating on the photo
  chip: { v: "4+ yrs", k: "turning data into decisions" },

  headline: ["Millions of people open the app.", "I find out what happens next."],

  deck:
    "Data analyst at YouVersion. I work in BigQuery and Amplitude to answer the questions product and marketing teams can't answer from a gut check — why a cohort churned, which onboarding change actually moved retention, where paid spend is beating its CPI target — and I build the Tableau reporting that keeps those answers in front of people across 100+ countries.",
};

// The hero signature: 195 dots, one per country on earth.
// The lit ones are the countries her dashboards report on.
export const coverage = {
  total: 195,
  covered: 108, // TODO: your real country count if you know it
  headnote: "country coverage",
  value: "108 / 195",
  footnote: [
    "Every dot is a country. The filled ones are the countries whose retention,",
    "conversion, and CPI I report on week to week.",
  ],
};

export const stats = [
  { v: "100+", k: "Countries in the KPI\ndashboards I build" },
  { v: "60+", k: "Hours of manual work killed\nper month at Deloitte" },
  { v: "3.9", k: "GPA · MS Business Analytics\nUT Dallas" },
  { v: "1", k: "Peer-reviewed paper\nWireless Personal Comms." },
];

export const projects = [
  {
    tag: "Product analytics · YouVersion",
    title: "Did the onboarding change actually work?",
    question:
      "A translation test was added to volunteer onboarding. Did it improve volunteer quality, or just add friction?",
    approach:
      "Cohort comparison on event-level activity data in BigQuery — pre- and post-rollout — with the conversion logic redefined, because the old definition was counting the wrong thing.",
    outcome:
      "A measurable lift in volunteer quality and retention, and a conversion metric the team could finally trust.",
    stack: "BigQuery · Amplitude · Tableau",
  },
  {
    tag: "Growth analytics · YouVersion",
    title: "Where every paid dollar goes, by country",
    question:
      "Which regions are hitting CPI targets, and which are quietly burning spend?",
    approach:
      "Built country-level paid-ads performance reporting across 100+ markets, aligning spend against CPI targets and surfacing the regions worth reallocating into.",
    outcome:
      "Marketing can see, per country, whether a dollar is working — and act on it in the same week.",
    stack: "SQL · Tableau · Amplitude",
  },
  {
    tag: "Pricing analytics",
    title: "A five-year pricing roadmap for Conagra Brands",
    question:
      "Across five years of brand data — what should price, product attributes, and targeting look like going forward?",
    approach:
      "SAS regression analysis on five years of brand performance, paired with Tableau dashboards, to separate what price does from what demographics do.",
    outcome:
      "Shortlisted in the top 15 teams of the cohort and presented the recommendation to Conagra's board of directors.",
    stack: "SAS · Regression · Tableau",
  },
  {
    tag: "Machine learning",
    title: "Predicting Medicare payments across chronic conditions",
    question:
      "On the CMS multiple-chronic-conditions data, which model predicts payments, prevalence, and readmission best?",
    approach:
      "Trained and benchmarked four supervised models — OLS, Random Forest, SVR, and Decision Tree — on the same targets.",
    outcome:
      "Random Forest beat the rest; age, demographics, and chronic-condition count carried nearly all the signal.",
    stack: "Python · scikit-learn · R",
  },
  {
    tag: "Risk modeling",
    title: "Which truck drivers are actually risky",
    question:
      "Violations, truck models, cities — where does risk really concentrate, and is it additive?",
    approach:
      "Statistical modeling across violation history, vehicle model, and geography, testing for interaction rather than assuming independence.",
    outcome:
      "Found significant interaction between truck model and city risk — a driver profile that neither factor predicts alone.",
    stack: "R · Statistical modeling · Tableau",
  },
  {
    tag: "Automation · Deloitte",
    title: "60 hours a month that no longer exist",
    question: "Why is provisioning still being done by hand?",
    approach:
      "Built and led the Application Provisioning Portal (.NET), then integrated Jira and Confluence through their web APIs so the data moved itself.",
    outcome:
      "Eliminated 60+ hours of manual provisioning effort per month, permanently.",
    stack: ".NET · Web APIs · Azure DevOps",
  },
];

export const experience = [
  {
    when: "Nov 2024 — Present",
    role: "Data Analyst",
    org: "YouVersion",
    points: [
      "Global engagement and retention analysis across millions of users, feeding product and community growth strategy.",
      "Tableau dashboards tracking retention, conversion, CPI, and engagement across 100+ countries — the reporting Marketing and Product actually run on.",
      "BigQuery analyses of funnel performance and user lifecycle behavior; experimentation and feature-adoption analysis in Amplitude.",
      "Automated the recurring reporting workflows, which cut manual effort and improved data accuracy.",
    ],
  },
  {
    when: "May 2023 — Nov 2023",
    role: "Data Engineer Intern",
    org: "Kellton Tech",
    points: [
      "AWS cloud infrastructure and Snowflake for large-scale warehousing and analytics pipelines.",
      "Hands-on with generative AI: prompt engineering and retrieval-augmented question answering with LangChain.",
    ],
  },
  {
    when: "Jan 2021 — Aug 2022",
    role: "Business Technology Analyst",
    org: "Deloitte India (Offices of the US) · Hyderabad",
    points: [
      "Analyzed usage trends for enterprise tooling and published the reports leadership used to allocate budget and licenses.",
      "Led support and was the key developer for the Application Provisioning Portal (.NET Framework / .NET Core).",
      "Integrated Jira and Confluence via web APIs, eliminating 60+ hours of manual provisioning per month.",
      "Spot Award, Mission Impossible Award, and Special Recognition of the Month.",
    ],
  },
];

export const education = [
  {
    when: "May 2024",
    role: "MS, Business Analytics",
    org: "The University of Texas at Dallas",
    points: ["GPA 3.9 · Dean's Excellence Scholarship recipient."],
  },
  {
    when: "Sep 2020",
    role: "BTech, Electronics & Communication Engineering",
    org: "Jawaharlal Nehru Technological University, Hyderabad",
    points: [
      "GPA 3.4.",
      "Published PSK/OFDM modulation research in Wireless Personal Communications, an SCI-indexed journal.",
    ],
  },
];

export const toolkit = [
  { name: "Query & warehouse", items: ["SQL", "BigQuery", "Snowflake", "Hadoop"] },
  { name: "Analysis & modeling", items: ["Python", "R", "SAS", "MATLAB", "Random Forest", "Regression", "A/B testing", "Cohort & funnel analysis"] },
  { name: "Reporting", items: ["Tableau", "Amplitude", "Alteryx"] },
  { name: "AI", items: ["Prompt engineering", "RAG", "LangChain"] },
  { name: "Platform & tools", items: ["AWS", "Azure DevOps", "Git", "CI/CD", "Jira", "Confluence", "ServiceNow", "Postman"] },
  { name: "Certifications", items: ["Alteryx Core", "Amplitude Foundations", "Intermediate R"] },
];

export const about = [
  "I like the moment a question stops being vague. Someone asks why retention dipped, and a few hours later there's a query that says exactly which cohort, in which country, after which release — and now it's a decision instead of a worry.",
  "That's most of the job. At YouVersion I work in BigQuery and Amplitude against product data at a scale that doesn't forgive sloppy joins, and I build the Tableau reporting that lets someone who isn't an analyst see what I see. Before this I was at Deloitte, where I learned to write for people who have ten minutes and one decision to make — and where I found out how satisfying it is to delete sixty hours of somebody's manual work with an API integration.",
  "The through-line: I'm most useful when the measurement itself is wrong. Half the wins on this page started with redefining what we were counting, not with a fancier model.",
];

export const cta = {
  heading: "Have a question your data hasn't answered yet?",
  sub: "I'm open to data analyst, product analytics, and analytics-plus-AI roles. Email is the fastest way to reach me.",
};
