const $ = id => document.getElementById(id);

const stages = [
    ["Raw Water Intake", "tank", "raw_level", "m"],
    ["Raw Water Pump", "pump", "flow", "MLD"],
    ["Coagulation", "mixer", "", ""],
    ["Flocculation", "mixer", "", ""],
    ["Clarifier", "clarifier", "", ""],
    ["Filter Feed Tank", "tank", "feed_level", "m"],
    ["Sand Filter", "filter", "pressure", "bar"],
    ["Carbon Filter", "filter", "", ""],
    ["Clear Water Tank", "tank", "clear_level", "m"],
    ["Treated Water Pump", "pump", "flow", "MLD"]
];

function equipment(type, i) {
    let shape = "";

    if (type === "pump") {
        shape = `
        <rect x="5" y="60" width="90" height="18"
        rx="4" fill="#64748b"/>
        <circle cx="50" cy="69" r="25"
        fill="#166534" stroke="#86efac" stroke-width="3"/>
        <circle cx="50" cy="69" r="12" fill="#4ade80"/>
        <path d="M40 69H60M50 59V79"
        stroke="white" stroke-width="3"/>`;
    } else if (type === "filter") {
        shape = `
        <rect x="24" y="10" width="52" height="105"
        rx="24" fill="#245780" stroke="#94a3b8"
        stroke-width="3"/>
        <rect x="30" y="45" width="40" height="45"
        fill="${i === 6 ? '#b49b70' : '#353540'}"/>
        <path d="M25 35H75M25 95H75"
        stroke="#94a3b8" stroke-width="3"/>`;
    } else if (type === "clarifier") {
        shape = `
        <path d="M8 60L20 95Q50 115 80 95L92 60"
        fill="#164e63" stroke="#94a3b8" stroke-width="3"/>
        <ellipse cx="50" cy="60" rx="42" ry="16"
        fill="#0284c7" stroke="#94a3b8" stroke-width="3"/>
        <path d="M10 60H90M50 30V75"
        stroke="#cbd5e1" stroke-width="3"/>`;
    } else {
        shape = `
        <rect x="12" y="25" width="76" height="85"
        rx="4" fill="#142638" stroke="#94a3b8"
        stroke-width="3"/>
        <rect id="water${i}" x="16" y="50"
        width="68" height="56" fill="#0284c7"/>
        ${type === "mixer" ? `
        <rect x="40" y="5" width="20" height="24"
        fill="#94a3b8"/>
        <path d="M50 29V90M30 90H70"
        stroke="#cbd5e1" stroke-width="4"/>` : ""}`;
    }

    return `<svg viewBox="0 0 100 125">
        <path d="M0 69H100" stroke="#64748b"
        stroke-width="8"/>
        ${shape}
    </svg>`;
}

$("process").innerHTML = stages.map((s, i) => `
    <div class="stage">
        <small>${i + 1}</small>
        <h4 style="height:32px">${s[0]}</h4>
        ${industrialEquipment(s[1], i)}
        <strong id="stage${i}">--</strong>
    </div>
`).join("");

const metrics = [
    ["Total Flow", "flow", "MLD"],
    ["Plant Status", "running", ""],
    ["Plant Mode", "mode", ""],
    ["Water pH", "ph", ""],
    ["Efficiency", "efficiency", "%"]
];

$("metrics").innerHTML = metrics.map(m => `
    <div class="card">
        <small>${m[0]}</small>
        <strong id="${m[1]}">--</strong>
        <small>${m[2]}</small>
    </div>
`).join("");

$("monitoring").innerHTML = `
    <section class="panel">
        <h3>Water Quality Monitoring</h3>
        <p>Raw Turbidity: <b id="turbidity">--</b></p>
        <p>Clear Turbidity: <b id="clear_turbidity">--</b></p>
        <p>Chlorine: <b id="chlorine">--</b></p>
        <p>Pressure: <b id="pressure">--</b></p>
    </section>
    <section class="panel">
        <h3>System Information</h3>
        <p>Server: Raspberry Pi</p>
        <p>Protocol: WebSocket</p>
        <p>Data Source: SIMULATION</p>
        <p>Update Interval: 1 second</p>
    </section>
`;

function update(d) {
    metrics.forEach(m => {
        const value = d[m[1]];
        $(m[1]).textContent =
            typeof value === "number"
            ? value.toFixed(2) : value;
    });

    $("running").textContent =
        d.running ? "RUNNING" : "STOPPED";

    $("running").className =
        d.running ? "good" : "bad";

    stages.forEach((s, i) => {
        $("stage" + i).textContent = s[2]
            ? Number(d[s[2]]).toFixed(2) + " " + s[3]
            : "SIMULATED";
    });

    $("turbidity").textContent =
        d.turbidity.toFixed(2) + " NTU";
    $("clear_turbidity").textContent =
        d.clear_turbidity.toFixed(2) + " NTU";
    $("chlorine").textContent =
        d.chlorine.toFixed(2) + " mg/L";
    $("pressure").textContent =
        d.pressure.toFixed(2) + " bar";

    [
        [0, d.raw_level, 4],
        [5, d.feed_level, 3],
        [8, d.clear_level, 4]
    ].forEach(([i, level, max]) => {
        const height = Math.max(0,
            Math.min(78, level / max * 78));
        $("water" + i).setAttribute("height", height);
        $("water" + i).setAttribute("y", 106 - height);
    });
}

function connect() {
    const protocol = location.protocol === "https:"
        ? "wss:" : "ws:";

    const ws = new WebSocket(
        protocol + "//" + location.host + "/ws"
    );

    ws.onopen = () => {
        $("connection").textContent = "ONLINE";
        $("connection").className = "good";
    };

    ws.onmessage = e => update(JSON.parse(e.data));

    ws.onclose = () => {
        $("connection").textContent = "OFFLINE";
        $("connection").className = "bad";
        setTimeout(connect, 2000);
    };

    ws.onerror = () => ws.close();
}

connect();
