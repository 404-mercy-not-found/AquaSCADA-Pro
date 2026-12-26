const tankPanel = document.createElement("section");
tankPanel.className = "panel";

tankPanel.innerHTML = `
<h3>Tank Level Monitoring</h3>
${[
    ["Raw Water Intake", "raw", 4],
    ["Filter Feed Tank", "feed", 3],
    ["Clear Water Tank", "clear", 4]
].map(([name, id, max]) => `
    <div class="tank-label">
        <span>${name}</span>
        <strong id="${id}-reading">--</strong>
    </div>
    <div class="level-track">
        <div class="level-fill" id="${id}-fill"></div>
    </div>
`).join("")}
`;

document.getElementById("monitoring").appendChild(tankPanel);

const originalUpdate = update;

update = function(d) {
    originalUpdate(d);

    [
        ["raw", d.raw_level, 4],
        ["feed", d.feed_level, 3],
        ["clear", d.clear_level, 4]
    ].forEach(([id, level, max]) => {
        const percent = Math.min(100,
            Math.max(0, level / max * 100));

        document.getElementById(id + "-reading")
            .textContent = level.toFixed(2) + " m";

        document.getElementById(id + "-fill")
            .style.width = percent + "%";
    });
};
