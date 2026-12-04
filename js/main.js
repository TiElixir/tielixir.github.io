// Renders the page sections and wires up the season, music and navigation controls.
(() => {
    const $ = id => document.getElementById(id);
    const ORDER = ["spring", "summer", "fall", "winter"];
    let season = "spring";
    try {
        const saved = localStorage.getItem("season");
        if (ORDER.includes(saved)) season = saved;
    } catch { /* storage blocked */ }

    function setSeason(next) {
        season = next;
        document.body.dataset.season = season;
        $("season-toggle").textContent = season[0].toUpperCase() + season.slice(1);
        Scene.setSeason(season);
        try { localStorage.setItem("season", season); } catch { /* storage blocked */ }
    }

    $("season-toggle").addEventListener("click", () => setSeason(ORDER[(ORDER.indexOf(season) + 1) % ORDER.length]));
    $("music-toggle").addEventListener("click", event => {
        const on = Sound.toggle();
        event.currentTarget.textContent = on ? "Music on" : "Music off";
        event.currentTarget.setAttribute("aria-pressed", String(on));
    });

    $("about-body").replaceChildren(UI.about());
    $("projects-body").replaceChildren(UI.quests());
    $("skills-body").replaceChildren(UI.inventory());
    $("journal-body").replaceChildren(UI.journal());
    $("harvest-body").replaceChildren(UI.harvest());
    $("contact-body").replaceChildren(UI.contact());

    Stats.subscribe(() => {
        $("about-body").replaceChildren(UI.about());
        $("harvest-body").replaceChildren(UI.harvest());
    });

    // Highlight the section being read
    const links = [...document.querySelectorAll(".nav-links a")];
    const observer = new IntersectionObserver(entries => {
        entries.filter(entry => entry.isIntersecting).forEach(entry => {
            links.forEach(a => {
                if (a.hash === `#${entry.target.id}`) a.setAttribute("aria-current", "true");
                else a.removeAttribute("aria-current");
            });
        });
    }, { rootMargin: "-35% 0px -60% 0px" });
    document.querySelectorAll("main section").forEach(section => observer.observe(section));

    setSeason(season);
    Stats.load();
})();
