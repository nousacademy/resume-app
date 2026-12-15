// Pure HTML template functions. All dynamic strings go through esc() unless
// they are built here from escaped parts.

export function esc(value) {
  return String(value ?? "").replace(/[&<>"']/g, (ch) => {
    switch (ch) {
      case "&":
        return "&amp;";
      case "<":
        return "&lt;";
      case ">":
        return "&gt;";
      case '"':
        return "&quot;";
      default:
        return "&#39;";
    }
  });
}

const CHEVRON = `<svg class="chevron" viewBox="0 0 20 20" width="16" height="16" aria-hidden="true"><path d="M5 7l5 5 5-5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>`;

export function topbarTemplate(resume) {
  return `
    <header class="topbar">
      <a class="topbar-logo" href="#/">
        <span class="logo-mark logo-linkedin" aria-hidden="true">
          <svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor"><path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.13 1.45-2.13 2.94v5.67H9.35V9h3.42v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.07 2.07 0 1 1 0-4.14 2.07 2.07 0 0 1 0 4.14zM7.12 20.45H3.55V9h3.57v11.45z"/></svg>
        </span>
        <span class="logo-text">Resume <em>API</em></span>
      </a>
      <div class="topbar-right">
        <span class="topbar-version">v${esc(resume.version)}</span>
        <label class="filter-wrap">
          <svg viewBox="0 0 20 20" width="15" height="15" aria-hidden="true"><circle cx="8.5" cy="8.5" r="5.5" fill="none" stroke="currentColor" stroke-width="2"/><path d="M13 13l4 4" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>
          <input id="filter" type="search" placeholder="Filter by tag, path, or summary" aria-label="Filter operations" autocomplete="off" />
        </label>
      </div>
    </header>`;
}

export function infoTemplate(resume) {
  const c = resume.contact;
  const meta = [
    c.location && `<span>${esc(c.location)}</span>`,
    c.email && `<a href="mailto:${esc(c.email)}">${esc(c.email)}</a>`,
    c.github && `<a href="${esc(c.github)}" target="_blank" rel="noopener noreferrer">GitHub</a>`,
    c.linkedin && `<a href="${esc(c.linkedin)}" target="_blank" rel="noopener noreferrer">LinkedIn</a>`,
  ].filter(Boolean);

  return `
    <section class="info">
      <div class="info-heading">
        <h1>${esc(resume.name)} <span class="info-role">— ${esc(resume.headline)}</span></h1>
        <span class="version-pill">${esc(resume.version)}</span>
      </div>
      <p class="info-summary">${esc(resume.summary)}</p>
      <code class="base-url">[ Base URL: ${esc(resume.baseUrl)} ]</code>
      <div class="info-meta">${meta.join('<span class="dot">·</span>')}</div>
      <div id="filter-status" class="filter-status" hidden></div>
    </section>`;
}

export function schemaResponseTemplate(view) {
  const fieldValue = (field, value) => {
    if (value == null || value === "") return '<span class="muted">—</span>';
    if (field.format === "list") {
      return `<ul class="schema-list">${value.map((v) => `<li>${esc(v)}</li>`).join("")}</ul>`;
    }
    if (Array.isArray(value)) {
      return value.map((v) => `<span class="chip">${esc(v)}</span>`).join("");
    }
    return esc(value);
  };

  const items = view.items
    .map((item, index) => {
      const fields = view.fields
        .filter((field) => item[field.key] != null && item[field.key] !== "")
        .map(
          (field) => `
            <div class="schema-field">
              <div class="schema-field-name">${esc(field.key)}<span class="schema-field-type">${esc(field.type || "string")}</span></div>
              <div class="schema-field-value">${fieldValue(field, item[field.key])}</div>
            </div>`,
        )
        .join("");
      return `
        <div class="schema-item">
          <div class="schema-item-head">
            <span class="schema-index">${index}</span>
            <span class="schema-item-title">${esc(view.title ? view.title(item) : view.typeName)}</span>
          </div>
          <div class="schema-fields">${fields}</div>
        </div>`;
    })
    .join("");

  return `
    <div class="response-schema">
      <div class="schema-head">
        <span class="schema-kind">array</span>
        <span class="schema-item-type">${esc(view.typeName)}</span>
        <span class="schema-count">${view.items.length} ${view.items.length === 1 ? "item" : "items"}</span>
      </div>
      <div class="schema-items">${items}</div>
    </div>`;
}

function operationBodyTemplate(op) {
  const params = op.params?.length
    ? `
      <div class="opblock-section">
        <h4 class="section-title">Parameters</h4>
        <div class="param-table">
          ${op.params
            .map((p) => {
              const isList = Array.isArray(p.value);
              const valueHtml = isList
                ? p.value.map((v) => `<span class="chip">${esc(v)}</span>`).join("")
                : p.link
                  ? `<a href="${esc(p.link === true ? p.value : p.link)}"${p.link === true ? ' target="_blank" rel="noopener noreferrer"' : ""}>${esc(p.value)}</a>`
                  : esc(p.value);
              return `
                <div class="param-row">
                  <div class="param-name">${esc(p.name)}</div>
                  <div class="param-value">${valueHtml || '<span class="muted">—</span>'}</div>
                </div>`;
            })
            .join("")}
        </div>
      </div>`
    : "";

  const highlights = op.highlights?.length
    ? `<ul class="highlight-list">${op.highlights.map((h) => `<li>${esc(h)}</li>`).join("")}</ul>`
    : "";

  const responses = `
    <div class="opblock-section">
      <h4 class="section-title">Responses</h4>
      <div class="response-row">
        <span class="response-code">200</span>
        <div class="response-desc">
          <strong>OK</strong>
          ${op.description ? `<p>${esc(op.description)}</p>` : ""}
          ${op.responseView ? schemaResponseTemplate(op.responseView) : ""}
          ${highlights}
        </div>
      </div>
    </div>`;

  const requestBody = op.requestBody
    ? `
      <div class="opblock-section request-body-section">
        <h4 class="section-title">Request body <span class="required">required</span></h4>
        <div class="request-body-view">
          <span class="type-tag">application/json</span>
          <pre class="request-body-json">${esc(JSON.stringify(op.requestBody, null, 2))}</pre>
        </div>
      </div>`
    : "";

  return `
    <div class="opblock-body" id="body-${esc(op.id)}" hidden>
      ${op.description ? `<p class="opblock-description">${esc(op.description)}</p>` : ""}
      ${params}
      ${responses}
      ${requestBody}
    </div>`;
}

export function operationTemplate(op, tagId) {
  const searchText = [
    tagId,
    op.method,
    op.path,
    op.summary,
    op.description,
    op.responseView ? JSON.stringify(op.responseView.items) : "",
  ]
    .concat(op.params?.map((p) => `${p.name} ${Array.isArray(p.value) ? p.value.join(" ") : p.value}`) || [])
    .concat(op.highlights || [])
    .join(" ")
    .toLowerCase();

  return `
    <section class="opblock" data-method="${esc(op.method)}" data-op-id="${esc(op.id)}" data-tag="${esc(tagId)}" data-search="${esc(searchText)}" id="op-${esc(op.id)}">
      <button type="button" class="opblock-summary" aria-expanded="false" aria-controls="body-${esc(op.id)}">
        <span class="opblock-summary-method">${esc(op.method)}</span>
        <span class="opblock-summary-path">${esc(op.path)}</span>
        <span class="opblock-summary-description">${esc(op.summary)}</span>
        <span class="opblock-summary-control" aria-hidden="true">${CHEVRON}</span>
      </button>
      ${operationBodyTemplate(op)}
    </section>`;
}

export function groupTemplate(group) {
  return `
    <section class="tag-group" data-tag="${esc(group.id)}">
      <button type="button" class="opblock-tag" aria-expanded="true">
        <span class="tag-name">${esc(group.title)}</span>
        <span class="tag-count">${group.ops.length}</span>
        <span class="tag-desc">${esc(group.description)}</span>
        <span class="tag-control" aria-hidden="true">${CHEVRON}</span>
      </button>
      <div class="tag-ops">
        ${group.ops.map((op) => operationTemplate(op, group.id)).join("")}
      </div>
    </section>`;
}

export function schemasTemplate(schemas) {
  return `
    <section class="tag-group schemas-group" data-tag="schemas">
      <button type="button" class="opblock-tag" aria-expanded="true">
        <span class="tag-name">Schemas</span>
        <span class="tag-count">${schemas.length}</span>
        <span class="tag-desc">Raw JSON models backing this API</span>
        <span class="tag-control" aria-hidden="true">${CHEVRON}</span>
      </button>
      <div class="tag-ops">
        ${schemas
          .map(
            (schema) => `
          <section class="model-box" data-model="${esc(schema.name)}">
            <button type="button" class="model-title" aria-expanded="false">
              <span class="model-brace" aria-hidden="true">{ }</span>
              <span class="model-name">${esc(schema.name)}</span>
              <span class="model-control" aria-hidden="true">${CHEVRON}</span>
            </button>
            <pre class="model-json" hidden>${esc(JSON.stringify(schema.value, null, 2))}</pre>
          </section>`,
          )
          .join("")}
      </div>
    </section>`;
}

export function emptyTemplate() {
  return `
    <div class="empty-state" hidden>
      <p class="empty-title">No operations match your filter</p>
      <p class="empty-hint">Try a different keyword, or clear the filter to see the whole API.</p>
    </div>`;
}

export { CHEVRON };
