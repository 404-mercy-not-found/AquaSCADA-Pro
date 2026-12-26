const reportPanel = document.createElement("section");
reportPanel.className = "panel";
reportPanel.id = "reports-panel";

reportPanel.innerHTML = `
<h3>Historical Reports</h3>

<div class="report-toolbar">
    <select id="report-limit">
        <option value="50">50 records</option>
        <option value="100">100 records</option>
        <option value="500">500 records</option>
        <option value="1000">1000 records</option>
    </select>
    <button id="load-reports">Refresh Records</button>
    <button id="export-csv">Export CSV</button>
</div>

<p id="report-status">Waiting for records...</p>

<div class="report-scroll">
<table class="report-table">
    <thead>
        <tr>
            <th>Timestamp</th>
            <th>Flow (MLD)</th>
            <th>pH</th>
            <th>Pressure (bar)</th>
            <th>Efficiency (%)</th>
        </tr>
    </thead>
    <tbody id="report-body"></tbody>
</table>
</div>
`;

$("monitoring").after(reportPanel);

let reportRecords = [];

async function loadReports() {
    try {
        const limit = $("report-limit").value;
        const response = await fetch(
            "/api/history?limit=" + limit
        );

        if (!response.ok) {
            throw new Error("Request failed");
        }

        const data = await response.json();
        reportRecords = data.readings;

        $("report-body").innerHTML =
            reportRecords.map(r => `
            <tr>
                <td>${new Date(r.timestamp * 1000)
                    .toLocaleString()}</td>
                <td>${r.flow.toFixed(2)}</td>
                <td>${r.ph.toFixed(2)}</td>
                <td>${r.pressure.toFixed(2)}</td>
                <td>${r.efficiency.toFixed(2)}</td>
            </tr>
        `).join("");

        $("report-status").textContent =
            data.count + " simulated records loaded";

    } catch (error) {
        $("report-status").textContent =
            "Unable to retrieve records";
    }
}

$("load-reports").onclick = loadReports;
$("report-limit").onchange = loadReports;

$("export-csv").onclick = () => {
    if (!reportRecords.length) return;

    const keys = Object.keys(reportRecords[0]);

    const csv = [
        keys.join(","),
        ...reportRecords.map(r =>
            keys.map(k => r[k]).join(",")
        )
    ].join("\n");

    const url = URL.createObjectURL(
        new Blob([csv], {type: "text/csv"})
    );

    const a = document.createElement("a");
    a.href = url;
    a.download = "AquaSCADA-simulation-report.csv";
    a.click();

    setTimeout(() => URL.revokeObjectURL(url), 1000);
};

destinations["Reports"] = "reports-panel";

loadReports();
