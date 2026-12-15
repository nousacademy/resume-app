// ============================================================================
// All resume content lives in this file. Edit it to update the site —
// rendering, filtering, and "Try it out" responses derive from this data.
// ============================================================================

export const resume = {
  name: "Alessandro E.",
  headline: "Software Engineer at Moody's Analytics",
  summary:
    "Software Engineer with 10+ years in full-stack JavaScript, Node.js and TypeScript API development.",
  version: "1.0.0",
  baseUrl: "https://linkedin.com/in/aelkan",

  contact: {
    linkedin: "https://linkedin.com/in/aelkan",
  },

  experience: [
    {
      company: "Moody's Analytics",
      role: "Software Engineer",
      period: "July 2025 – Present",
      location: "Remote",
      type: "Full-time",
      description:
        "NewsEdge, Data, Content & Insights Engineering. I build and run the platform behind NewsEdge, Moody's Analytics' news product — the search APIs, the serverless jobs around them, and the web apps customers and internal teams use.",
      highlights: [
        "Redesigned query construction for the news tool used by Moody's AI assistant. A single structured LLM call now builds entity-and-topic queries checked against a subject taxonomy, substantially improving on-topic results for benchmark news queries.",
        "Made LLM-generated searches deterministic by caching structured-query output and adding domain-specific prompt examples, substantially reducing irrelevant results on benchmark queries.",
        "Ran evaluations on hybrid keyword and semantic search and reranking over a QA set. The data showed the reranker was filtering results rather than reordering them, so semantic search came out of the default production flow.",
        "Fixed search-correctness bugs in the OpenSearch layer, including aggregation count mismatches and relevance cutoffs that interacted badly with deduplication.",
        "Found and fixed a gap in access control where revoked users kept access, with changes to both the entitlement API and the Next.js app (sign-in callback, periodic JWT re-check, middleware redirect).",
        "Diagnosed production problems including a prolonged silent outage after a Redis cache wipe and an API Gateway response-size limit turning large searches into empty results; fixed the second by excluding article bodies and paging through them.",
        "Built bulk CSV/XLSX entitlement management into the internal tools app (React) and helped upgrade it to Next.js 15.",
        "Investigated automating the move of monthly OpenSearch indices from hot storage to UltraWarm with Step Functions, and retired a redundant Lambda export after confirming Datadog direct S3 export matched it record for record.",
        "Supporting infrastructure work: RHEL 9 migration of legacy GCP servers, OS hardening validation, and a third-party reader integration (auth and CSP frame-ancestors).",
      ],
      stack: [
        "TypeScript",
        "React / Next.js",
        "Node.js",
        "Hapi.js",
        "OpenSearch",
        "MongoDB (including vectors)",
        "Redis",
        "AWS Lambda",
        "API Gateway",
        "Step Functions",
        "Secrets Manager",
        "GKE microservices",
        "Datadog",
        "Splunk",
        "Linux",
      ],
    },
    {
      company: "Moody's Analytics",
      role: "API Developer",
      period: "November 2022 – July 2025",
      location: "Remote",
      type: "Contract Nov 2022 – Feb 2024, then Full-time",
      description:
        "API development in Node.js and JavaScript for Moody's Analytics, with AWS and object-oriented programming.",
      highlights: [
        "Continued API development through June 2024 – July 2025 ahead of moving to the Software Engineer role, giving continuous Moody's tenure from November 2022.",
      ],
      stack: ["Node.js", "JavaScript", "TypeScript", "AWS", "OOP"],
    },
    {
      company: "CVS Health",
      role: "Digital Dev Engineer II",
      period: "August 2020 – September 2022",
      location: "Florham Park, New Jersey / Remote",
      type: "Contract Aug 2020 – Dec 2021, then Full-time",
      description:
        "API documentation and proxy development for CVS Health, including Node.js microservices on GKE.",
      highlights: [
        "Created new API documentation from requirements by product, using SwaggerHub.",
        "Developed Apigee API proxies that allow clients to connect to our APIs.",
        "Created Jenkins pipelines for GKE microservices.",
        "Developed Node.js microservices using TypeScript hosted on GKE.",
        "Used Splunk for logging and debugging. Test-driven development using Jest.",
      ],
      stack: ["TypeScript", "Node.js", "Apigee", "SwaggerHub", "Jenkins", "GKE", "Splunk", "Jest"],
    },
    {
      company: "Pitney Bowes",
      role: "Professional Services Consultant",
      period: "July 2015 – February 2020",
      location: "New York, New York",
      type: "Hybrid",
      description:
        "Built proxy applications that convert price currencies, host checkout, and internationalize the feel of a merchant's domestic website.",
      highlights: [
        "Built proxy applications that convert price currencies, host checkout, and internationalize the feel of a merchant's domestic website.",
        "Learned proxy-based programming language Tritium.",
        "Full-stack JavaScript (Node.js); used CheerioJS to scrape DOM to filter view of domestic website.",
        "End-to-end BDD testing using Puppeteer, Mocha, and Chai.",
      ],
      stack: ["JavaScript", "Node.js", "Tritium", "CheerioJS", "Puppeteer", "Mocha", "Chai"],
    },
    {
      company: "Global Association of Risk Professionals (GARP)",
      role: "Frontend Developer",
      period: "October 2014 – April 2015",
      location: "Newport, New Jersey",
      type: "Full-time",
      description:
        "Helped build UX for the GARP portal and brochure websites, and updated the FRM Study app.",
      highlights: [
        "Helped build UX for the GARP portal and brochure websites using HTML, CSS, LESS, Grunt, AngularJS, and Node.js.",
        "Updated UX of FRM Study app, built with Cordova.",
        "Automated user registration forms using Selenium.",
        "Worked with Salesforce (CMS) to build pages. Rally-based workflow.",
      ],
      stack: ["HTML", "CSS", "LESS", "Grunt", "AngularJS", "Node.js", "Cordova", "Selenium", "Salesforce"],
    },
    {
      company: "MetroClick",
      role: "JavaScript Developer",
      period: "May 2014 – October 2014",
      location: "New York, New York",
      type: "Intern",
      description: "Learned the MongoDB, Express, AngularJS, Node.js (MEAN) stack and experimented with social APIs.",
      highlights: [
        "Learned the MongoDB, Express, AngularJS, Node.js (MEAN) stack.",
        "Experimented with Facebook and Twitter APIs.",
      ],
      stack: ["MongoDB", "Express", "AngularJS", "Node.js", "Facebook API", "Twitter API"],
    },
  ],

  projects: [],

  skills: [
    {
      id: "languages-frameworks",
      category: "Languages & Frameworks",
      items: ["TypeScript", "JavaScript", "Node.js", "Hapi.js", "React", "Next.js"],
    },
    {
      id: "search-ai",
      category: "Search & AI",
      items: [
        "OpenSearch",
        "Elasticsearch",
        "Search Relevance",
        "Retrieval-Augmented Generation (RAG)",
        "LLM Evaluation",
        "MongoDB Vectors",
      ],
    },
    {
      id: "cloud-data",
      category: "Cloud & Data",
      items: [
        "AWS Lambda",
        "Amazon API Gateway",
        "AWS Step Functions",
        "AWS CDK",
        "AWS Secrets Manager",
        "Google Kubernetes Engine (GKE)",
        "Google Cloud Platform",
        "MongoDB",
        "Redis",
      ],
    },
    {
      id: "apis-delivery",
      category: "APIs & Delivery",
      items: [
        "REST APIs",
        "OpenAPI",
        "Apigee",
        "SwaggerHub",
        "Jenkins",
        "JFrog",
        "Test-Driven Development (TDD)",
        "Jest",
      ],
    },
    {
      id: "observability-platforms",
      category: "Observability & Platforms",
      items: [
        "Datadog",
        "Splunk",
        "Linux",
        "Bash",
        "Object-Oriented Programming (OOP)",
        "Claude Code",
      ],
    },
    {
      id: "spoken-languages",
      category: "Spoken Languages",
      items: ["Italian", "French"],
    },
  ],

  education: [
    {
      school: "City University of New York – John Jay College of Criminal Justice",
      degree: "Legal Studies, Law, Journalism, Politics",
      period: "2006 – 2010",
      location: "",
      details: "",
    },
    {
      school: "High School of Art & Design",
      degree: "H.S. Diploma, Industrial and Product Design",
      period: "2000 – 2004",
      location: "",
      details: "",
    },
  ],
};
