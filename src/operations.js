// Maps the plain resume data model to Swagger-style "API operations".
// Each operation becomes one expandable block in the UI.

export function slugify(value) {
  return String(value)
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/[^\w\s-]/g, "")
    .trim()
    .replace(/[\s_]+/g, "-")
    .replace(/-+/g, "-");
}

function experienceOps(resume) {
  if (!resume.experience.length) return [];

  return [
    {
      id: "get-experience",
      method: "GET",
      path: "/experience",
      summary: "Get all work experience",
      description: "Returns the full work history, most recent role first.",
      params: [],
      highlights: [],
      responseView: {
        typeName: "Experience",
        items: resume.experience,
        title: (job) => `${job.role} — ${job.company}`,
        fields: [
          { key: "role" },
          { key: "company" },
          { key: "period" },
          { key: "location" },
          { key: "type" },
          { key: "description" },
          { key: "highlights", type: "string[]", format: "list" },
          { key: "stack", type: "string[]", format: "chips" },
        ],
      },
      payload: { experience: resume.experience },
    },
  ];
}

function projectOps(resume) {
  return resume.projects.map((project) => {
    const slug = slugify(project.name);
    const params = [{ name: "stack", value: project.stack }];
    if (project.repo) params.push({ name: "repo", value: project.repo, link: true });
    if (project.demo) params.push({ name: "demo", value: project.demo, link: true });
    return {
      id: `post-projects-${slug}`,
      method: "POST",
      path: `/projects/${slug}`,
      summary: `${project.name} — ${project.tagline}`,
      description: project.description,
      params,
      highlights: project.highlights,
      payload: {
        name: project.name,
        tagline: project.tagline,
        description: project.description,
        highlights: project.highlights,
        stack: project.stack,
        repo: project.repo || null,
        demo: project.demo || null,
      },
    };
  });
}

function skillOps(resume) {
  if (!resume.skills.length) return [];

  return [
    {
      id: "get-skills",
      method: "GET",
      path: "/skills",
      summary: "Get all skills",
      description: "Returns the technical toolkit grouped by discipline.",
      params: [],
      highlights: [],
      responseView: {
        typeName: "SkillGroup",
        items: resume.skills,
        title: (group) => group.category,
        fields: [{ key: "items", type: "string[]", format: "chips" }],
      },
      payload: { skills: resume.skills },
    },
  ];
}

function educationOps(resume) {
  if (!resume.education.length) return [];

  return [
    {
      id: "get-education",
      method: "GET",
      path: "/education",
      summary: "Get all education",
      description: "Returns degrees and schools.",
      params: [],
      highlights: [],
      responseView: {
        typeName: "Education",
        items: resume.education,
        title: (entry) => entry.school,
        fields: [
          { key: "school" },
          { key: "degree" },
          { key: "period" },
          { key: "location" },
          { key: "details" },
        ],
      },
      payload: { education: resume.education },
    },
  ];
}

function contactOp(resume) {
  const c = resume.contact;
  const requestBody = {
    name: resume.name,
    email: c.email,
    message: "Hi! I'd love to talk about an opportunity.",
  };
  const params = [];
  if (c.email) params.push({ name: "email", value: c.email, link: `mailto:${c.email}` });
  if (c.phone) params.push({ name: "phone", value: c.phone, link: `tel:${c.phone.replace(/[^\d+]/g, "")}` });
  if (c.location) params.push({ name: "location", value: c.location });
  if (c.website) params.push({ name: "website", value: c.website, link: true });
  if (c.github) params.push({ name: "github", value: c.github, link: true });
  if (c.linkedin) params.push({ name: "linkedin", value: c.linkedin, link: true });

  return {
    id: "post-contact",
    method: "POST",
    path: "/contact",
    summary: "Send a message",
    description:
      "Reach out about roles, consulting, or collaboration. Pick a channel below, or use the request body to draft a message.",
    params,
    highlights: [],
    requestBody,
    payload: {
      status: 200,
      message: `Thanks for reaching out! ${resume.name} usually replies within 2 business days.`,
      contact: {
        email: c.email,
        phone: c.phone,
        location: c.location,
        website: c.website,
        github: c.github,
        linkedin: c.linkedin,
      },
    },
    contact: c,
  };
}

export function buildGroups(resume) {
  return [
    {
      id: "experience",
      title: "Experience",
      description: "Professional roles, impact, and the tools used along the way.",
      ops: experienceOps(resume),
    },
    {
      id: "projects",
      title: "Projects",
      description: "Selected side projects and open-source work.",
      ops: projectOps(resume),
    },
    {
      id: "skills",
      title: "Skills",
      description: "Technical toolkit grouped by discipline.",
      ops: skillOps(resume),
    },
    {
      id: "education",
      title: "Education",
      description: "Degrees and certifications.",
      ops: educationOps(resume),
    },
    {
      id: "contact",
      title: "Contact",
      description: "How to get in touch.",
      ops: [contactOp(resume)],
    },
  ].filter((group) => group.ops.length > 0);
}

export function buildSchemas(resume) {
  return [
    {
      name: "Candidate",
      value: {
        name: resume.name,
        headline: resume.headline,
        summary: resume.summary,
        contact: resume.contact,
      },
    },
    {
      name: "Experience",
      value: resume.experience[0] || {},
    },
    {
      name: "Project",
      value: resume.projects[0] || {},
    },
    {
      name: "SkillGroup",
      value: resume.skills[0] || {},
    },
  ].filter((schema) => Object.keys(schema.value).length > 0);
}
