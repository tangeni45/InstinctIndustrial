const state = {
    assets: [
        { id: "AST-001", name: "Industrial Generator A", category: "Power Systems", location: "Plant A", status: "Operational", condition: "Excellent" },
        { id: "AST-002", name: "Hydraulic Press 02", category: "Production", location: "Plant B", status: "Maintenance", condition: "Fair" },
        { id: "AST-003", name: "Cooling System 01", category: "Cooling", location: "Plant A", status: "Operational", condition: "Good" },
        { id: "AST-004", name: "Conveyor Belt 04", category: "Material Handling", location: "Plant C", status: "Critical", condition: "Poor" },
        { id: "AST-005", name: "Air Compressor 03", category: "Utilities", location: "Plant B", status: "Operational", condition: "Good" }
    ],

    workOrders: [
        { id: "WO-001", title: "Generator inspection", asset: "Industrial Generator A", priority: "Medium", status: "Pending" },
        { id: "WO-002", title: "Hydraulic pressure repair", asset: "Hydraulic Press 02", priority: "High", status: "In Progress" },
        { id: "WO-003", title: "Conveyor belt assessment", asset: "Conveyor Belt 04", priority: "Critical", status: "Pending" }
    ],

    maintenance: [
        { id: "MT-001", asset: "Industrial Generator A", task: "Routine inspection", date: "2026-12-02", type: "Preventive" },
        { id: "MT-002", asset: "Hydraulic Press 02", task: "Hydraulic system service", date: "2026-12-04", type: "Corrective" },
        { id: "MT-003", asset: "Air Compressor 03", task: "Filter replacement", date: "2026-12-08", type: "Preventive" }
    ]
};

const pageTitles = {
    overview: "Operations Overview",
    assets: "Asset Register",
    maintenance: "Maintenance Management",
    workorders: "Work Order Management",
    analytics: "Operational Analytics"
};

const content = document.getElementById("page-content");
const pageTitle = document.getElementById("page-title");

function statusClass(status) {
    const value = status.toLowerCase();

    if (value === "operational" || value === "completed") return "operational";
    if (value === "maintenance" || value === "in progress") return "maintenance";
    if (value === "critical" || value === "high") return "critical";

    return "pending";
}

function renderOverview() {
    const operational = state.assets.filter(a => a.status === "Operational").length;
    const maintenance = state.assets.filter(a => a.status === "Maintenance").length;
    const critical = state.assets.filter(a => a.status === "Critical").length;
    const openOrders = state.workOrders.filter(w => w.status !== "Completed").length;

    content.innerHTML = `
        <div class="section-heading">
            <div>
                <h2>Operational Summary</h2>
                <p>Monitor your industrial infrastructure and equipment performance.</p>
            </div>
            <button class="btn" onclick="showPage('assets')">+ Register Asset</button>
        </div>

        <div class="kpi-grid">
            <div class="kpi-card">
                <div class="kpi-label">TOTAL ASSETS</div>
                <div class="kpi-value">${state.assets.length}</div>
                <div class="kpi-change">Registered equipment</div>
            </div>

            <div class="kpi-card">
                <div class="kpi-label">OPERATIONAL ASSETS</div>
                <div class="kpi-value">${operational}</div>
                <div class="kpi-change">Available equipment</div>
            </div>

            <div class="kpi-card">
                <div class="kpi-label">UNDER MAINTENANCE</div>
                <div class="kpi-value">${maintenance}</div>
                <div class="kpi-change warning">Service required</div>
            </div>

            <div class="kpi-card">
                <div class="kpi-label">OPEN WORK ORDERS</div>
                <div class="kpi-value">${openOrders}</div>
                <div class="kpi-change warning">${critical} critical assets identified</div>
            </div>
        </div>

        <div class="content-grid">
            <div class="panel">
                <div class="panel-title">
                    <h3>Equipment Status</h3>
                    <span>LIVE REGISTER</span>
                </div>

                ${state.assets.slice(0, 5).map(asset => `
                    <div class="asset-row">
                        <div class="asset-name">
                            <strong>${escapeHTML(asset.name)}</strong>
                            <small>${escapeHTML(asset.id)}</small>
                        </div>
                        <span>${escapeHTML(asset.location)}</span>
                        <span>${escapeHTML(asset.condition)}</span>
                        <span class="status ${statusClass(asset.status)}">${escapeHTML(asset.status)}</span>
                    </div>
                `).join("")}
            </div>

            <div class="panel">
                <div class="panel-title">
                    <h3>Maintenance Activity</h3>
                    <span>UPCOMING</span>
                </div>

                ${state.maintenance.slice(0, 5).map(item => `
                    <div class="activity-item">
                        <div class="activity-icon">M</div>
                        <div>
                            <strong>${escapeHTML(item.task)}</strong>
                            <p>${escapeHTML(item.asset)} · ${escapeHTML(item.date)}</p>
                        </div>
                    </div>
                `).join("")}
            </div>
        </div>

        <div class="panel">
            <div class="panel-title">
                <h3>Recent Work Orders</h3>
                <span>${state.workOrders.length} TOTAL ORDERS</span>
            </div>

            ${state.workOrders.slice(0, 5).map(order => `
                <div class="work-row">
                    <strong>${escapeHTML(order.id)}</strong>
                    <span>${escapeHTML(order.title)}</span>
                    <span>${escapeHTML(order.asset)}</span>
                    <span class="status ${statusClass(order.status)}">${escapeHTML(order.status)}</span>
                </div>
            `).join("")}
        </div>
    `;
}

function renderAssets() {
    content.innerHTML = `
        <div class="section-heading">
            <div>
                <h2>Industrial Equipment Register</h2>
                <p>Manage, monitor and maintain registered industrial assets.</p>
            </div>
            <button class="btn" onclick="showAssetForm()">+ Add New Asset</button>
        </div>

        <div class="panel" id="asset-form-panel" hidden>
            <div class="panel-title"><h3>Register Industrial Asset</h3></div>
            <form id="asset-form">
                <div class="form-grid">
                    <div class="form-field">
                        <label>Asset Name</label>
                        <input class="form-input" name="name" required placeholder="e.g. Industrial Generator">
                    </div>
                    <div class="form-field">
                        <label>Category</label>
                        <input class="form-input" name="category" required placeholder="e.g. Power Systems">
                    </div>
                    <div class="form-field">
                        <label>Location</label>
                        <input class="form-input" name="location" required placeholder="e.g. Plant A">
                    </div>
                    <div class="form-field">
                        <label>Condition</label>
                        <select class="form-select" name="condition">
                            <option>Excellent</option>
                            <option>Good</option>
                            <option>Fair</option>
                            <option>Poor</option>
                        </select>
                    </div>
                </div>
                <button class="btn" type="submit">Save Asset</button>
            </form>
        </div>

        <div class="panel">
            <div class="panel-title">
                <h3>Registered Assets (${state.assets.length})</h3>
                <input class="search-input" id="asset-search" placeholder="Search assets...">
            </div>
            <div class="table-wrap">
                <table>
                    <thead>
                        <tr>
                            <th>ASSET ID</th>
                            <th>ASSET NAME</th>
                            <th>CATEGORY</th>
                            <th>LOCATION</th>
                            <th>CONDITION</th>
                            <th>STATUS</th>
                        </tr>
                    </thead>
                    <tbody id="asset-table-body"></tbody>
                </table>
            </div>
        </div>
    `;

    renderAssetRows();

    document.getElementById("asset-search").addEventListener("input", renderAssetRows);

    document.getElementById("asset-form").addEventListener("submit", event => {
        event.preventDefault();

        const form = new FormData(event.target);

        state.assets.push({
            id: `AST-${String(state.assets.length + 1).padStart(3, "0")}`,
            name: form.get("name").trim(),
            category: form.get("category").trim(),
            location: form.get("location").trim(),
            condition: form.get("condition"),
            status: "Operational"
        });

        renderAssets();
        alert("Asset registered successfully.");
    });
}

function renderAssetRows() {
    const search = document.getElementById("asset-search").value.toLowerCase();

    const filtered = state.assets.filter(asset =>
        Object.values(asset).some(value => String(value).toLowerCase().includes(search))
    );

    document.getElementById("asset-table-body").innerHTML = filtered.length
        ? filtered.map(asset => `
            <tr>
                <td>${escapeHTML(asset.id)}</td>
                <td>${escapeHTML(asset.name)}</td>
                <td>${escapeHTML(asset.category)}</td>
                <td>${escapeHTML(asset.location)}</td>
                <td>${escapeHTML(asset.condition)}</td>
                <td><span class="status ${statusClass(asset.status)}">${escapeHTML(asset.status)}</span></td>
            </tr>
        `).join("")
        : `<tr><td colspan="6" class="empty-state">No matching assets found.</td></tr>`;
}

function showAssetForm() {
    const panel = document.getElementById("asset-form-panel");
    panel.hidden = !panel.hidden;
}

function renderMaintenance() {
    content.innerHTML = `
        <div class="section-heading">
            <div>
                <h2>Maintenance Schedule</h2>
                <p>Plan and track preventive and corrective maintenance activities.</p>
            </div>
            <button class="btn" onclick="showMaintenanceForm()">+ Schedule Maintenance</button>
        </div>

        <div class="panel" id="maintenance-form-panel" hidden>
            <div class="panel-title"><h3>Schedule Maintenance</h3></div>
            <form id="maintenance-form">
                <div class="form-grid">
                    <div class="form-field">
                        <label>Asset</label>
                        <select class="form-select" name="asset" required>
                            ${state.assets.map(a => `<option>${escapeHTML(a.name)}</option>`).join("")}
                        </select>
                    </div>
                    <div class="form-field">
                        <label>Maintenance Task</label>
                        <input class="form-input" name="task" required placeholder="Describe maintenance task">
                    </div>
                    <div class="form-field">
                        <label>Scheduled Date</label>
                        <input class="form-input" type="date" name="date" required>
                    </div>
                    <div class="form-field">
                        <label>Maintenance Type</label>
                        <select class="form-select" name="type">
                            <option>Preventive</option>
                            <option>Corrective</option>
                            <option>Inspection</option>
                        </select>
                    </div>
                </div>
                <button class="btn" type="submit">Save Schedule</button>
            </form>
        </div>

        <div class="panel">
            <div class="panel-title">
                <h3>Scheduled Maintenance (${state.maintenance.length})</h3>
                <span>MAINTENANCE REGISTER</span>
            </div>
            <div class="table-wrap">
                <table>
                    <thead>
                        <tr><th>REFERENCE</th><th>ASSET</th><th>TASK</th><th>DATE</th><th>TYPE</th></tr>
                    </thead>
                    <tbody>
                        ${state.maintenance.map(item => `
                            <tr>
                                <td>${escapeHTML(item.id)}</td>
                                <td>${escapeHTML(item.asset)}</td>
                                <td>${escapeHTML(item.task)}</td>
                                <td>${escapeHTML(item.date)}</td>
                                <td><span class="status pending">${escapeHTML(item.type)}</span></td>
                            </tr>
                        `).join("")}
                    </tbody>
                </table>
            </div>
        </div>
    `;

    document.getElementById("maintenance-form").addEventListener("submit", event => {
        event.preventDefault();

        const form = new FormData(event.target);

        state.maintenance.push({
            id: `MT-${String(state.maintenance.length + 1).padStart(3, "0")}`,
            asset: form.get("asset"),
            task: form.get("task").trim(),
            date: form.get("date"),
            type: form.get("type")
        });

        renderMaintenance();
        alert("Maintenance scheduled successfully.");
    });
}

function showMaintenanceForm() {
    const panel = document.getElementById("maintenance-form-panel");
    panel.hidden = !panel.hidden;
}

function renderWorkOrders() {
    content.innerHTML = `
        <div class="section-heading">
            <div>
                <h2>Work Order Register</h2>
                <p>Track maintenance requests, repairs and operational assignments.</p>
            </div>
            <button class="btn" onclick="showWorkOrderForm()">+ Create Work Order</button>
        </div>

        <div class="panel" id="workorder-form-panel" hidden>
            <div class="panel-title"><h3>Create Work Order</h3></div>
            <form id="workorder-form">
                <div class="form-grid">
                    <div class="form-field">
                        <label>Work Description</label>
                        <input class="form-input" name="title" required placeholder="Describe the work required">
                    </div>
                    <div class="form-field">
                        <label>Related Asset</label>
                        <select class="form-select" name="asset" required>
                            ${state.assets.map(a => `<option>${escapeHTML(a.name)}</option>`).join("")}
                        </select>
                    </div>
                    <div class="form-field">
                        <label>Priority</label>
                        <select class="form-select" name="priority">
                            <option>Low</option>
                            <option>Medium</option>
                            <option>High</option>
                            <option>Critical</option>
                        </select>
                    </div>
                </div>
                <button class="btn" type="submit">Create Work Order</button>
            </form>
        </div>

        <div class="panel">
            <div class="panel-title">
                <h3>All Work Orders (${state.workOrders.length})</h3>
                <span>WORK MANAGEMENT</span>
            </div>
            <div class="table-wrap">
                <table>
                    <thead>
                        <tr><th>REFERENCE</th><th>DESCRIPTION</th><th>ASSET</th><th>PRIORITY</th><th>STATUS</th><th>ACTION</th></tr>
                    </thead>
                    <tbody>
                        ${state.workOrders.map(order => `
                            <tr>
                                <td>${escapeHTML(order.id)}</td>
                                <td>${escapeHTML(order.title)}</td>
                                <td>${escapeHTML(order.asset)}</td>
                                <td><span class="status ${statusClass(order.priority)}">${escapeHTML(order.priority)}</span></td>
                                <td><span class="status ${statusClass(order.status)}">${escapeHTML(order.status)}</span></td>
                                <td>
                                    ${order.status !== "Completed"
                                        ? `<button class="btn" onclick="completeWorkOrder('${order.id}')">Complete</button>`
                                        : "—"}
                                </td>
                            </tr>
                        `).join("")}
                    </tbody>
                </table>
            </div>
        </div>
    `;

    document.getElementById("workorder-form").addEventListener("submit", event => {
        event.preventDefault();

        const form = new FormData(event.target);

        state.workOrders.push({
            id: `WO-${String(state.workOrders.length + 1).padStart(3, "0")}`,
            title: form.get("title").trim(),
            asset: form.get("asset"),
            priority: form.get("priority"),
            status: "Pending"
        });

        renderWorkOrders();
        alert("Work order created successfully.");
    });
}

function showWorkOrderForm() {
    const panel = document.getElementById("workorder-form-panel");
    panel.hidden = !panel.hidden;
}

function completeWorkOrder(id) {
    const order = state.workOrders.find(item => item.id === id);

    if (!order) return;

    order.status = "Completed";
    renderWorkOrders();
}

function renderAnalytics() {
    const total = state.assets.length || 1;
    const operational = state.assets.filter(a => a.status === "Operational").length;
    const maintenance = state.assets.filter(a => a.status === "Maintenance").length;
    const critical = state.assets.filter(a => a.status === "Critical").length;
    const percentage = Math.round((operational / total) * 100);

    content.innerHTML = `
        <div class="section-heading">
            <div>
                <h2>Operational Performance</h2>
                <p>Equipment distribution and maintenance workload overview.</p>
            </div>
            <span class="live-indicator">CURRENT REGISTER DATA</span>
        </div>

        <div class="kpi-grid">
            <div class="kpi-card">
                <div class="kpi-label">ASSET AVAILABILITY</div>
                <div class="kpi-value">${percentage}%</div>
                <div class="kpi-change">Based on operational assets</div>
            </div>
            <div class="kpi-card">
                <div class="kpi-label">OPERATIONAL</div>
                <div class="kpi-value">${operational}</div>
                <div class="kpi-change">Available assets</div>
            </div>
            <div class="kpi-card">
                <div class="kpi-label">MAINTENANCE</div>
                <div class="kpi-value">${maintenance}</div>
                <div class="kpi-change warning">Under service</div>
            </div>
            <div class="kpi-card">
                <div class="kpi-label">CRITICAL</div>
                <div class="kpi-value">${critical}</div>
                <div class="kpi-change warning">Requires attention</div>
            </div>
        </div>

        <div class="content-grid">
            <div class="panel">
                <div class="panel-title"><h3>Asset Status Distribution</h3></div>
                ${[
                    ["Operational", operational, "#22c55e"],
                    ["Maintenance", maintenance, "#f59e0b"],
                    ["Critical", critical, "#ef4444"]
                ].map(([label, count, color]) => `
                    <div style="margin-bottom:22px">
                        <div style="display:flex;justify-content:space-between;font-size:12px;margin-bottom:9px">
                            <span>${label}</span><strong>${count} assets</strong>
                        </div>
                        <div style="height:9px;background:#283445;border-radius:10px;overflow:hidden">
                            <div style="height:100%;width:${count / total * 100}%;background:${color};border-radius:10px"></div>
                        </div>
                    </div>
                `).join("")}
            </div>

            <div class="panel">
                <div class="panel-title"><h3>Work Order Performance</h3></div>
                <div class="activity-item">
                    <div class="activity-icon">W</div>
                    <div><strong>${state.workOrders.length} Total Work Orders</strong><p>All recorded work requests</p></div>
                </div>
                <div class="activity-item">
                    <div class="activity-icon">✓</div>
                    <div><strong>${state.workOrders.filter(w => w.status === "Completed").length} Completed</strong><p>Closed work orders</p></div>
                </div>
                <div class="activity-item">
                    <div class="activity-icon">!</div>
                    <div><strong>${state.workOrders.filter(w => w.status !== "Completed").length} Outstanding</strong><p>Awaiting completion</p></div>
                </div>
            </div>
        </div>

        <div class="panel">
            <div class="panel-title"><h3>Management Insight</h3></div>
            <p style="font-size:12px;color:var(--muted);line-height:1.8">
                ${critical > 0
                    ? `There are ${critical} critical asset(s) requiring attention. Management should prioritise inspection and maintenance to minimise potential operational disruption.`
                    : "No critical assets are currently recorded. Continue routine inspections and preventive maintenance."}
            </p>
        </div>
    `;
}

function escapeHTML(value) {
    return String(value).replace(/[&<>"']/g, char => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
    })[char]);
}

function showPage(page) {
    if (!pageTitles[page]) return;

    pageTitle.textContent = pageTitles[page];

    document.querySelectorAll(".nav-item").forEach(item => {
        item.classList.toggle("active", item.dataset.page === page);
    });

    const renderers = {
        overview: renderOverview,
        assets: renderAssets,
        maintenance: renderMaintenance,
        workorders: renderWorkOrders,
        analytics: renderAnalytics
    };

    renderers[page]();
}

document.getElementById("current-date").textContent =
    new Intl.DateTimeFormat("en", {
        day: "numeric",
        month: "short",
        year: "numeric"
    }).format(new Date());

showPage("overview");
