const alarmPanel = document.createElement("section");
alarmPanel.className = "panel";
alarmPanel.id = "alarm-panel";

alarmPanel.innerHTML = `
    <h3>Alarm & Event Monitoring</h3>
    <p id="alarm-summary">Waiting for data...</p>
    <div id="alarm-list"></div>
    <h4>Recent Events</h4>
    <div id="event-list"></div>
`;

$("monitoring").before(alarmPanel);

const alarmRules = [
    {
        name: "Demo: High Tank Level",
        severity: "WARNING",
        test: d => d.clear_level > 3.85
    },
    {
        name: "Demo: Low Flow",
        severity: "WARNING",
        test: d => d.flow < 2.30
    },
    {
        name: "Demo: Plant Stopped",
        severity: "ALARM",
        test: d => !d.running
    }
];

let activeAlarms = new Set();
const alarmEvents = [];

function checkAlarms(d) {
    const current = alarmRules.filter(r => r.test(d));
    const names = new Set(current.map(r => r.name));

    current.forEach(r => {
        if (!activeAlarms.has(r.name)) {
            alarmEvents.unshift(
                new Date().toLocaleTimeString()
                + " | ACTIVE | " + r.name
            );
        }
    });

    activeAlarms.forEach(name => {
        if (!names.has(name)) {
            alarmEvents.unshift(
                new Date().toLocaleTimeString()
                + " | CLEARED | " + name
            );
        }
    });

    activeAlarms = names;
    alarmEvents.splice(10);

    $("alarm-summary").textContent = current.length
        ? current.length + " ACTIVE DEMO ALERTS"
        : "NO ACTIVE DEMO ALERTS";

    $("alarm-summary").style.color = current.length
        ? "#fbbf24" : "#4ade80";

    $("alarm-list").innerHTML = current.map(r => `
        <div class="alarm-item ${r.severity.toLowerCase()}">
            ${r.severity} | ${r.name}
        </div>
    `).join("");

    $("event-list").innerHTML = alarmEvents.map(e =>
        `<div class="event-item">${e}</div>`
    ).join("") || "No events recorded";
}

const previousAlarmUpdate = update;

update = function(d) {
    previousAlarmUpdate(d);
    checkAlarms(d);
};
