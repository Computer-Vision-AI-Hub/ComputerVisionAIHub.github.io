// ComputerVisionAIHub landing page: live model table and copy buttons.

const LIBRARY_URL = "https://computer-vision-ai-hub.github.io/ComputerVisionAIHubLibrary.github.io/";

// ---- Model table ----
// index.html ships a snapshot of the rows; this replaces them with the Library's live catalog.

const TASKS = { detection: "detect", obb: "obb", segmentation: "segment", classification: "classify" };

function formatArch(base) {
  return String(base || "")
    .replace(/^rtdetr-(\w+)/i, (_, size) => "RT-DETR-" + size.toUpperCase())
    .replace(/^yolo/i, "YOLO")
    .replace(/-obb$/i, "-OBB");
}

function formatMetric(value) {
  return typeof value === "number" ? value.toFixed(3) : "—";
}

function safeUrl(url) {
  return typeof url === "string" && url.startsWith("https://") ? url : null;
}

function cell(text, className) {
  const td = document.createElement("td");
  td.textContent = text;
  if (className) td.className = className;
  return td;
}

function link(href, text) {
  const a = document.createElement("a");
  a.href = href;
  a.textContent = text;
  return a;
}

function modelRow(m) {
  const tr = document.createElement("tr");
  const metrics = m.metrics || {};

  const name = document.createElement("td");
  name.appendChild(link(m.hf_repo ? "https://huggingface.co/" + m.hf_repo : LIBRARY_URL,
                        String(m.name || m.id || "").split(" · ")[0]));
  tr.appendChild(name);

  tr.appendChild(cell(TASKS[m.task] || m.task || "—"));
  tr.appendChild(cell(formatArch(m.base_model)));
  tr.appendChild(cell(Array.isArray(m.classes) ? String(m.classes.length) : "—"));
  tr.appendChild(cell(formatMetric(metrics.mAP50), "score"));
  tr.appendChild(cell(formatMetric(metrics.mAP50_95)));

  const weights = document.createElement("td");
  [[m.download, ".pt"], [m.onnx, ".onnx"]].forEach(([url, label]) => {
    if (!safeUrl(url)) return;
    if (weights.childNodes.length) weights.append(" ");
    weights.appendChild(link(url, label));
  });
  tr.appendChild(weights);
  return tr;
}

function loadModels() {
  const body = document.getElementById("models-body");
  const note = document.getElementById("models-note");
  if (!body) return;

  fetch(LIBRARY_URL + "models.json", { cache: "no-store" })
    .then((r) => (r.ok ? r.json() : null))
    .then((data) => {
      const models = data && Array.isArray(data.models) ? data.models : [];
      if (!models.length) return; // keep the snapshot
      body.replaceChildren(...models.map(modelRow));
      if (note) note.textContent = models.length + " models · live from the Library catalog";
    })
    .catch(() => {}); // offline: keep the snapshot
}

// ---- Copy buttons: <button data-copy="text"> ----

function setupCopyButtons() {
  document.querySelectorAll("[data-copy]").forEach((btn) => {
    btn.addEventListener("click", () => {
      navigator.clipboard.writeText(btn.dataset.copy).then(() => {
        btn.textContent = "copied";
        setTimeout(() => { btn.textContent = "copy"; }, 1600);
      });
    });
  });
}

loadModels();
setupCopyButtons();
