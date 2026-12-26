const dosingPanel = document.createElement("section");
dosingPanel.className = "panel";
dosingPanel.id = "dosing-panel";

const chemicals = [
    ["Alum", "#eab308", "Coagulation", "DP-201"],
    ["Chlorine", "#38bdf8", "Disinfection", "DP-202"],
    ["Lime", "#4ade80", "pH Adjustment", "DP-203"]
];

dosingPanel.innerHTML = `
<h3>Chemical Dosing System</h3>
<div class="dosing-grid">
${chemicals.map(([name, color, purpose, tag]) => `
<div class="dosing-unit">
    <h4>${name} Dosing</h4>
    <svg viewBox="0 0 180 110" width="180">
        <defs>
            <linearGradient id="${tag}">
                <stop stop-color="#334155"/>
                <stop offset=".5" stop-color="#cbd5e1"/>
                <stop offset="1" stop-color="#334155"/>
            </linearGradient>
        </defs>
        <rect x="15" y="15" width="60" height="85"
            rx="10" fill="url(#${tag})"/>
        <rect x="21" y="42" width="48" height="49"
            rx="4" fill="${color}" opacity=".8"/>
        <ellipse cx="45" cy="15" rx="30" ry="8"
            fill="#94a3b8"/>
        <path d="M75 78H145V48"
            stroke="#94a3b8" stroke-width="7"
            fill="none"/>
        <circle cx="145" cy="48" r="18"
            fill="${color}" stroke="#94a3b8"
            stroke-width="3"/>
        <path d="M135 48H155M145 38V58"
            stroke="#fff" stroke-width="3"/>
        <text x="45" y="68" text-anchor="middle"
            font-size="10" fill="white">${name}</text>
    </svg>
    <p>${tag}</p>
    <small>${purpose}</small>
    <p style="color:#c4b5fd">SIMULATED</p>
</div>
`).join("")}
</div>
`;

$("monitoring").before(dosingPanel);
