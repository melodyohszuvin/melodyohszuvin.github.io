function setupTabs(area) {
    const tabs = document.querySelectorAll(area + " .tabs");
    const panels = document.querySelectorAll(area + " .location-info");

    tabs.forEach((tab, index) => {
        tab.addEventListener("click", () => {

            tabs.forEach((t) => t.classList.remove("tabs-active"));
            panels.forEach((p) => p.classList.remove("panel-active"));

            tab.classList.add("tabs-active");
            panels[index].classList.add("panel-active");
        });
    });
}

setupTabs(".locations-desktop");
setupTabs(".location-mobile");