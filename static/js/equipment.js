function industrialEquipment(type, i) {
    let shape = "";

    const defs = `
    <defs>
        <linearGradient id="steel${i}">
            <stop stop-color="#263241"/>
            <stop offset=".25" stop-color="#aab7c5"/>
            <stop offset=".5" stop-color="#e2e8f0"/>
            <stop offset=".75" stop-color="#64748b"/>
            <stop offset="1" stop-color="#263241"/>
        </linearGradient>

        <linearGradient id="waterG${i}" x2="0" y2="1">
            <stop stop-color="#38bdf8"/>
            <stop offset="1" stop-color="#075985"/>
        </linearGradient>

        <linearGradient id="green${i}">
            <stop stop-color="#14532d"/>
            <stop offset=".5" stop-color="#4ade80"/>
            <stop offset="1" stop-color="#14532d"/>
        </linearGradient>
    </defs>`;

    const pipe = `
    <path d="M0 69H100"
        stroke="#263241" stroke-width="13"/>
    <path d="M0 69H100"
        stroke="url(#steel${i})" stroke-width="9"/>
    <path d="M0 69H100"
        stroke="#38bdf8" stroke-width="2"
        class="flow-line"/>`;

    if (type === "pump") {
        shape = `
        <rect x="20" y="50" width="60" height="38"
            rx="8" fill="url(#green${i})"
            stroke="#86efac"/>
        <rect x="35" y="32" width="30" height="20"
            rx="3" fill="url(#steel${i})"/>
        <circle cx="50" cy="69" r="23"
            fill="url(#green${i})"
            stroke="#94a3b8" stroke-width="3"/>
        <circle cx="50" cy="69" r="14"
            fill="#14532d"/>
        <g class="rotor">
            <path d="M50 57V81M38 69H62"
                stroke="#86efac" stroke-width="5"/>
        </g>
        <rect x="24" y="94" width="52" height="7"
            rx="2" fill="url(#steel${i})"/>`;
    } else if (type === "filter") {
        shape = `
        <rect x="24" y="10" width="52" height="105"
            rx="24" fill="url(#steel${i})"/>
        <rect x="29" y="25" width="42" height="77"
            rx="12" fill="#12385c"/>
        <rect x="30" y="48" width="40" height="40"
            fill="${i === 6 ? '#b49b70' : '#30343d'}"/>
        <path d="M24 35H76M24 96H76"
            stroke="url(#steel${i})" stroke-width="5"/>
        <circle cx="81" cy="20" r="9"
            fill="#e2e8f0" stroke="#64748b"/>
        <path d="M81 20L85 15"
            stroke="#dc2626" stroke-width="2"/>`;
    } else if (type === "clarifier") {
        shape = `
        <path d="M8 60L20 95Q50 115 80 95L92 60"
            fill="url(#steel${i})"/>
        <ellipse cx="50" cy="60" rx="42" ry="17"
            fill="url(#waterG${i})"
            stroke="#94a3b8" stroke-width="3"/>
        <path d="M10 60H90M50 35V80"
            stroke="#cbd5e1" stroke-width="3"/>
        <path d="M20 50L80 70M20 70L80 50"
            stroke="#64748b" stroke-width="2"/>`;
    } else {
        shape = `
        <rect x="10" y="24" width="80" height="88"
            rx="4" fill="url(#steel${i})"/>
        <rect x="16" y="28" width="68" height="78"
            fill="#10263b"/>
        <rect id="water${i}" x="16" y="50"
            width="68" height="56"
            fill="url(#waterG${i})"/>
        <rect x="10" y="24" width="5" height="88"
            fill="url(#steel${i})"/>
        <rect x="85" y="24" width="5" height="88"
            fill="url(#steel${i})"/>
        ${type === "mixer" ? `
        <rect x="38" y="4" width="24" height="24"
            rx="4" fill="url(#steel${i})"/>
        <path d="M50 28V90M30 90H70"
            stroke="#cbd5e1" stroke-width="4"/>
        ` : ""}`;
    }

    return `<svg viewBox="0 0 100 125">
        ${defs}${pipe}${shape}
    </svg>`;
}
