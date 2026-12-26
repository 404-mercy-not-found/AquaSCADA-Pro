const trendPanel = document.createElement("section");
trendPanel.className = "panel";

trendPanel.innerHTML = `
    <h3>Real-Time Flow Trend</h3>
    <canvas id="flowChart" width="700" height="220"
        style="width:100%;height:auto"></canvas>
    <small>Water flow (MLD) | Last 60 samples</small>
`;

$("monitoring").appendChild(trendPanel);

const flowHistory = [];

function drawFlowChart() {
    const canvas = $("flowChart");
    const ctx = canvas.getContext("2d");
    const w = canvas.width;
    const h = canvas.height;

    ctx.clearRect(0, 0, w, h);
    ctx.font = "12px Arial";

    for (let i = 0; i <= 5; i++) {
        const y = 15 + i * 35;

        ctx.strokeStyle = "#302840";
        ctx.beginPath();
        ctx.moveTo(45, y);
        ctx.lineTo(w - 15, y);
        ctx.stroke();

        ctx.fillStyle = "#aaa0bd";
        ctx.fillText(
            (3 - i * 0.2).toFixed(1),
            8, y + 4
        );
    }

    ctx.beginPath();
    ctx.strokeStyle = "#38bdf8";
    ctx.lineWidth = 2.5;

    flowHistory.forEach((value, i) => {
        const x = 45 + i * (w - 60) / 59;
        const y = 15 + (3 - value) * 175;

        if (i === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
    });

    ctx.stroke();

    ctx.fillStyle = "#aaa0bd";
    ctx.fillText("60-second rolling window", 45, 215);
}

const previousTrendUpdate = update;

update = function(d) {
    previousTrendUpdate(d);

    flowHistory.push(d.flow);

    if (flowHistory.length > 60) {
        flowHistory.shift();
    }

    drawFlowChart();
};
