const servicesUrl = "/api/servicios-vigilancia";
const rows = document.querySelector("#service-rows");
const form = document.querySelector("#service-form");
const formMessage = document.querySelector("#form-message");
const listMessage = document.querySelector("#list-message");
const search = document.querySelector("#search");
const statusFilter = document.querySelector("#status-filter");
let services = [];

const statusNames = {
  activo: "Activo",
  programado: "Programado",
  suspendido: "Suspendido",
  finalizado: "Finalizado",
};

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, (char) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;",
  })[char]);
}

function nextCode() {
  const highest = services.reduce((max, service) => {
    const match = service.codigo_servicio.match(/^SEG-FIC-(\d+)$/i);
    return match ? Math.max(max, Number(match[1])) : max;
  }, 0);
  return `SEG-FIC-${String(highest + 1).padStart(3, "0")}`;
}

function formatDate(value) {
  const [year, month, day] = value.split("-").map(Number);
  return new Intl.DateTimeFormat("es-CO", { day: "2-digit", month: "short", year: "numeric", timeZone: "UTC" })
    .format(new Date(Date.UTC(year, month - 1, day)));
}

function render() {
  const query = search.value.trim().toLocaleLowerCase("es");
  const status = statusFilter.value;
  const filtered = services.filter((service) => {
    const matchesText = `${service.codigo_servicio} ${service.tipo_servicio}`.toLocaleLowerCase("es").includes(query);
    return matchesText && (status === "todos" || service.estado === status);
  });

  document.querySelector("#total-count").textContent = services.length;
  document.querySelector("#active-count").textContent = services.filter((service) => service.estado === "activo").length;
  document.querySelector("#scheduled-count").textContent = services.filter((service) => service.estado === "programado").length;
  document.querySelector("#high-risk-count").textContent = services.filter((service) => service.nivel_riesgo === "alto").length;
  document.querySelector("#visible-count").textContent = `${filtered.length} visibles`;

  if (!filtered.length) {
    rows.innerHTML = `<tr><td class="empty" colspan="4">${services.length ? "No hay servicios con esos filtros." : "Todavía no hay servicios registrados."}</td></tr>`;
    return;
  }

  rows.innerHTML = filtered.map((service) => `
    <tr>
      <td><span class="service-name"><strong>${escapeHtml(service.tipo_servicio)}</strong><small>${escapeHtml(service.codigo_servicio)}</small></span></td>
      <td><span class="risk risk-${escapeHtml(service.nivel_riesgo)}">${escapeHtml(service.nivel_riesgo)}</span></td>
      <td>${escapeHtml(formatDate(service.fecha_inicio))}</td>
      <td><span class="status status-${escapeHtml(service.estado)}">${escapeHtml(statusNames[service.estado] || service.estado)}</span></td>
    </tr>`).join("");
}

async function loadServices() {
  listMessage.textContent = "";
  try {
    const response = await fetch(servicesUrl);
    if (!response.ok) throw new Error("No fue posible consultar los servicios.");
    services = await response.json();
    render();
    document.querySelector("#code").value = nextCode();
  } catch (error) {
    rows.innerHTML = '<tr><td class="empty" colspan="4">No se pudo conectar con la operación.</td></tr>';
    listMessage.textContent = error.message;
  }
}

async function loadVersion() {
  try {
    const response = await fetch("/api/version");
    const data = await response.json();
    document.querySelector("#version").textContent = data.version;
    document.querySelector("#footer-version").textContent = `API ${data.version}`;
  } catch {
    document.querySelector("#version").textContent = "—";
    document.querySelector("#footer-version").textContent = "API sin conexión";
  }
}

form.addEventListener("submit", async (event) => {
  event.preventDefault();
  formMessage.textContent = "";
  formMessage.classList.remove("success");
  const submit = form.querySelector("button[type=submit]");
  submit.disabled = true;
  const formData = new FormData(form);
  const service = Object.fromEntries(formData.entries());

  try {
    const response = await fetch(servicesUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(service),
    });
    const body = await response.json();
    if (!response.ok) throw new Error(typeof body.detail === "string" ? body.detail : "Revisa los datos ingresados.");
    formMessage.textContent = "Servicio registrado correctamente.";
    formMessage.classList.add("success");
    form.reset();
    document.querySelector("#start-date").value = new Date().toLocaleDateString("en-CA");
    await loadServices();
  } catch (error) {
    formMessage.textContent = error.message;
  } finally {
    submit.disabled = false;
  }
});

search.addEventListener("input", render);
statusFilter.addEventListener("change", render);
document.querySelector("#refresh").addEventListener("click", loadServices);
document.querySelector("#today").textContent = new Intl.DateTimeFormat("es-CO", { dateStyle: "long" }).format(new Date());
document.querySelector("#start-date").value = new Date().toLocaleDateString("en-CA");
loadServices();
loadVersion();
