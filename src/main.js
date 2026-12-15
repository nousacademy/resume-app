import "./styles.css";
import { resume } from "./data/resume.js";
import { buildGroups, buildSchemas } from "./operations.js";
import {
  topbarTemplate,
  infoTemplate,
  groupTemplate,
  schemasTemplate,
  emptyTemplate,
} from "./render.js";

const groups = buildGroups(resume);
const schemas = buildSchemas(resume);

const app = document.getElementById("app");
app.innerHTML = `
  ${topbarTemplate(resume)}
  <main class="container">
    ${infoTemplate(resume)}
    <div id="spec">
      ${groups.map(groupTemplate).join("")}
      ${schemasTemplate(schemas)}
    </div>
    ${emptyTemplate()}
  </main>
`;

document.title = `${resume.name} — Resume API`;

// ---------------------------------------------------------------------------
// Expand / collapse
// ---------------------------------------------------------------------------

function setGroupOpen(group, open) {
  const tagButton = group.querySelector(".opblock-tag");
  const ops = group.querySelector(".tag-ops");
  group.classList.toggle("is-collapsed", !open);
  tagButton.setAttribute("aria-expanded", String(open));
  ops.hidden = !open;
}

function setOpOpen(opblock, open) {
  const summary = opblock.querySelector(".opblock-summary");
  const body = opblock.querySelector(".opblock-body");
  opblock.classList.toggle("is-open", open);
  summary.setAttribute("aria-expanded", String(open));
  body.hidden = !open;

  if (open) {
    const group = opblock.closest(".tag-group");
    if (group?.classList.contains("is-collapsed")) setGroupOpen(group, true);
    history.replaceState(null, "", `#/${opblock.dataset.tag}/${opblock.dataset.opId}`);
  } else if (location.hash === `#/${opblock.dataset.tag}/${opblock.dataset.opId}`) {
    history.replaceState(null, "", location.pathname + location.search);
  }
}

// ---------------------------------------------------------------------------
// Event delegation
// ---------------------------------------------------------------------------

document.addEventListener("click", (event) => {
  const summary = event.target.closest(".opblock-summary");
  if (summary) {
    const opblock = summary.closest(".opblock");
    setOpOpen(opblock, !opblock.classList.contains("is-open"));
    return;
  }

  const tagButton = event.target.closest(".opblock-tag");
  if (tagButton) {
    const group = tagButton.closest(".tag-group");
    setGroupOpen(group, group.classList.contains("is-collapsed"));
    return;
  }

  const modelButton = event.target.closest(".model-title");
  if (modelButton) {
    const box = modelButton.closest(".model-box");
    const open = box.classList.toggle("is-open");
    modelButton.setAttribute("aria-expanded", String(open));
    box.querySelector(".model-json").hidden = !open;
    return;
  }
});

// ---------------------------------------------------------------------------
// Filter
// ---------------------------------------------------------------------------

const filterInput = document.getElementById("filter");
const filterStatus = document.getElementById("filter-status");
const emptyState = document.querySelector(".empty-state");
const schemasGroup = document.querySelector(".schemas-group");
const opblocks = [...document.querySelectorAll(".opblock")];
const opGroups = [...document.querySelectorAll("#spec .tag-group:not(.schemas-group)")];
const totalOps = opblocks.length;

filterInput.addEventListener("input", () => {
  const query = filterInput.value.trim().toLowerCase();
  let visible = 0;

  for (const opblock of opblocks) {
    const matches = !query || opblock.dataset.search.includes(query);
    opblock.hidden = !matches;
    if (matches) visible++;
  }

  for (const group of opGroups) {
    const hasVisible = [...group.querySelectorAll(".opblock")].some((op) => !op.hidden);
    group.hidden = !hasVisible;
  }

  schemasGroup.hidden = query.length > 0;
  emptyState.hidden = visible > 0;
  filterStatus.hidden = query.length === 0;
  filterStatus.textContent = query
    ? `Showing ${visible} of ${totalOps} operations for “${filterInput.value.trim()}”`
    : "";
});

// ---------------------------------------------------------------------------
// Deep links: #/<tag>/<op-id>
// ---------------------------------------------------------------------------

function openFromHash() {
  const match = location.hash.match(/^#\/([^/]+)\/([^/]+)$/);
  if (!match) return;
  const [, tag, opId] = match;
  const opblock = document.querySelector(
    `.opblock[data-tag="${CSS.escape(tag)}"][data-op-id="${CSS.escape(opId)}"]`,
  );
  if (!opblock) return;
  setOpOpen(opblock, true);
  opblock.scrollIntoView({ behavior: "smooth", block: "start" });
}

window.addEventListener("hashchange", openFromHash);
openFromHash();
