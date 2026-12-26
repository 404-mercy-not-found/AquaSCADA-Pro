(() => {
    let running = true;
    let mode = "AUTO";

    const panel = document.createElement("section");
    panel.className = "panel";
    panel.id = "controls-panel";

    panel.innerHTML = `
        <h3>Operator Training Center</h3>
        <p>ISOLATED SIMULATION SANDBOX</p>

        <div class="control-grid">
            <div class="dosing-unit">
                <small>Training Status</small>
                <h2 id="training-status">RUNNING</h2>
            </div>
            <div class="dosing-unit">
                <small>Training Mode</small>
                <h2 id="training-mode">AUTO</h2>
            </div>
        </div>

        <div class="report-toolbar">
            <button id="training-start">Start</button>
            <button id="training-stop">Stop</button>
            <button id="training-auto">AUTO</button>
            <button id="training-manual">MANUAL</button>
        </div>

        <h4>Operator Activity Log</h4>
        <div id="training-log">No actions recorded.</div>
    `;

    document.getElementById("reports-panel").after(panel);

    function render() {
        const status = $("training-status");
        status.textContent = running ? "RUNNING" : "STOPPED";
        status.style.color = running ? "#4ade80" : "#f87171";

        $("training-mode").textContent = mode;
        $("training-start").disabled = running;
        $("training-stop").disabled = !running;
    }

    function record(action) {
        const entry = document.createElement("div");
        entry.className = "event-item";
        entry.textContent =
            new Date().toLocaleTimeString() + " | " + action;

        const log = $("training-log");

        if (!log.children.length) log.textContent = "";

        log.prepend(entry);

        while (log.children.length > 10) {
            log.lastElementChild.remove();
        }

        render();
    }

    $("training-start").onclick = () => {
        running = true;
        record("Training simulation started");
    };

    $("training-stop").onclick = () => {
        running = false;
        record("Training simulation stopped");
    };

    $("training-auto").onclick = () => {
        mode = "AUTO";
        record("Automatic training mode selected");
    };

    $("training-manual").onclick = () => {
        mode = "MANUAL";
        record("Manual training mode selected");
    };

    destinations["Settings"] = "controls-panel";

    render();
})();
