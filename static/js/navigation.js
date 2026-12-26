const destinations = {
    "Overview": "metrics",
    "Process Flow": "process",
    "Tanks": "raw-reading",
    "Pumps": "stage1",
    "Dosing": "dosing-panel",
    "Trends": "flowChart",
    "Alarms": "alarm-panel"
};

document.querySelectorAll(".nav").forEach(nav => {
    nav.style.cursor = "pointer";

    nav.addEventListener("click", () => {
        const name = nav.textContent.trim();
        const target = document.getElementById(
            destinations[name]
        );

        if (!target) {
            alert(name + " module coming soon.");
            return;
        }

        document.querySelectorAll(".nav").forEach(
            item => item.classList.remove("active")
        );

        nav.classList.add("active");

        target.scrollIntoView({
            behavior: "smooth",
            block: "center"
        });
    });
});
