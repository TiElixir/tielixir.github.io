// Builders for the content of each page section.
const UI = (() => {
    function el(tag, props = {}, ...children) {
        const node = document.createElement(tag);
        Object.entries(props).forEach(([key, value]) => {
            if (key === "class") node.className = value;
            else if (key === "text") node.textContent = value;
            else node.setAttribute(key, value);
        });
        node.append(...children.filter(Boolean));
        return node;
    }

    function link(label, href, cls = "btn") {
        const props = { class: cls, href, text: label };
        if (!href.startsWith("mailto:")) Object.assign(props, { target: "_blank", rel: "noopener noreferrer" });
        return el("a", props);
    }

    function statRow(name, stat, url) {
        const row = el("li", { class: "stat" }, link(name, url, "stat-name"));
        if (!stat) {
            row.append(el("span", { class: "stat-note", text: "Loading..." }));
            return row;
        }
        const stars = el("span", { class: "stars", role: "img", "aria-label": `${stat.stars} of ${stat.max} stars` });
        for (let i = 0; i < stat.max; i++) stars.append(el("span", { class: i < stat.stars ? "star on" : "star" }));
        row.append(
            el("strong", { class: "stat-value", text: stat.value }),
            stars,
            el("span", { class: "stat-note", text: stat.live ? stat.note : `${stat.note} (saved value)` })
        );
        return row;
    }

    function about() {
        const s = Stats.state, urls = CONFIG.profileUrls;
        return el("div", {},
            el("div", { class: "about-head" },
                el("img", { class: "portrait", src: "assets/art/face-farmer.png", alt: "" }),
                el("div", {},
                    el("p", { class: "lead", text: CONFIG.owner }),
                    el("p", { text: ABOUT.degree }),
                    el("p", { text: ABOUT.school }))),
            el("p", { text: ABOUT.intro }),
            el("ul", { class: "stats" },
                statRow("Codeforces", s.codeforces, urls.codeforces),
                statRow("LeetCode", s.leetcode, urls.leetcode),
                statRow("CodeChef", s.codechef, urls.codechef)));
    }

    function quests() {
        const list = el("ul", { class: "quests" });
        projectsData.forEach(project => {
            const tags = el("ul", { class: "tags" }, ...project.tech.map(name => el("li", { text: name })));
            list.append(el("li", { class: "quest" },
                el("h3", { text: project.title }),
                el("p", { class: "reward" }, el("img", { src: "assets/art/coin.png", alt: "" }), el("span", { text: `Reward: ${project.reward}` })),
                el("p", { text: project.desc }),
                tags,
                link("View repo", `${CONFIG.profileUrls.github}/${project.repo}`)));
        });
        return list;
    }

    function inventory() {
        const detail = el("div", { class: "item-detail", "aria-live": "polite" },
            el("p", { text: "Pick an item to inspect it." }));
        const grid = el("div", { class: "inventory" });
        skillsData.forEach(skill => {
            const slot = el("button", { type: "button", class: "slot", "aria-label": `${skill.name}, level ${skill.level}`, title: skill.name },
                el("img", { src: `assets/skills/${skill.icon}.svg`, alt: "" }), el("span", { text: skill.name }));
            const inspect = () => {
                grid.querySelectorAll(".slot").forEach(other => other.classList.toggle("picked", other === slot));
                detail.replaceChildren(el("h3", { text: skill.name }), el("p", { class: "reward", text: `Level ${skill.level}` }), el("p", { text: skill.desc }));
            };
            ["click", "mouseenter", "focus"].forEach(type => slot.addEventListener(type, inspect));
            grid.append(slot);
        });
        for (let i = skillsData.length; i < 12; i++) grid.append(el("span", { class: "slot empty", "aria-hidden": "true" }));
        return el("div", {}, grid, detail);
    }

    function journalEntry(entry) {
        return el("article", {}, el("h3", { text: entry.title }), ...entry.paragraphs.map(text => el("p", { text })));
    }

    function journal() {
        let page = 0;
        const body = el("div", { class: "page", "aria-live": "polite" });
        const count = el("span", {});
        const prev = el("button", { type: "button", class: "btn", text: "Previous" });
        const next = el("button", { type: "button", class: "btn", text: "Next" });
        function show(to) {
            page = Math.max(0, Math.min(journalData.length - 1, to));
            body.replaceChildren(journalEntry(journalData[page]));
            count.textContent = `Page ${page + 1} of ${journalData.length}`;
            prev.disabled = page === 0;
            next.disabled = page === journalData.length - 1;
        }
        prev.addEventListener("click", () => show(page - 1));
        next.addEventListener("click", () => show(page + 1));
        show(0);
        return el("div", {}, body, el("div", { class: "pager" }, prev, count, next));
    }

    function harvest() {
        const data = Stats.state.harvest;
        const box = el("div", {});
        const profile = link("View GitHub profile", CONFIG.profileUrls.github);
        if (data.status !== "ready") {
            box.append(el("p", { text: data.status === "loading" ? "Checking the field..." : "Field unavailable: GitHub contribution data could not be loaded right now." }), profile);
            return box;
        }
        const readout = el("p", { class: "readout", "aria-live": "polite", text: "Pick a plot to see its day." });
        const grid = el("div", { class: "harvest", role: "group", "aria-label": "Daily GitHub contributions for the last year" });
        const offset = new Date(`${data.days[0].date}T00:00:00`).getDay();
        for (let i = 0; i < offset; i++) grid.append(el("span", {}));
        data.days.forEach(day => {
            const text = `${day.count} ${day.count === 1 ? "contribution" : "contributions"} on ${Stats.formatHarvestDate(day.date)}`;
            const cell = el("button", { type: "button", class: `plot level-${day.level}`, "aria-label": text, title: text, tabindex: "-1" });
            ["click", "mouseenter"].forEach(type => cell.addEventListener(type, () => { readout.textContent = text; }));
            grid.append(cell);
        });
        const scroller = el("div", { class: "harvest-scroll", tabindex: "0", "aria-label": "Contribution field, scrollable" }, grid);
        box.append(
            el("p", { text: `${data.total} contributions in the last year. Current streak ${data.streaks.current} days, best ${data.streaks.longest} days.` }),
            scroller, readout, profile);
        requestAnimationFrame(() => { scroller.scrollLeft = scroller.scrollWidth; });
        return box;
    }

    // Types a line out the first time it scrolls into view.
    function typed(text) {
        const shown = el("span", {});
        const rest = el("span", { class: "rest", text });
        const line = el("p", { class: "lead", "aria-hidden": "true" }, shown, rest);
        if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
            const watcher = new IntersectionObserver(entries => {
                if (!entries[0].isIntersecting) return;
                watcher.disconnect();
                let count = 0;
                const timer = setInterval(() => {
                    count += 1;
                    shown.textContent = text.slice(0, count);
                    rest.textContent = text.slice(count);
                    if (count >= text.length) clearInterval(timer);
                }, 28);
            }, { threshold: 0.6 });
            watcher.observe(line);
        } else {
            shown.textContent = text;
            rest.textContent = "";
        }
        return el("div", {}, line, el("p", { class: "sr-only", text }));
    }

    function villager(id) {
        const person = villagersData[id];
        const face = el("img", { class: "portrait", src: person.face || "assets/art/mailbox.png", alt: "" });
        const action = link(person.action, person.url());
        const box = el("article", { class: "dialogue frame" },
            el("div", { class: "speech" }, el("p", { class: "reward", text: person.role }), typed(person.line), action),
            el("div", { class: "speaker" }, face, el("h3", { class: "nameplate", text: person.name })));
        if (person.face) {
            const happy = person.face.replace(".png", "-happy.png");
            const smile = on => { face.src = on ? happy : person.face; };
            ["mouseenter", "focusin"].forEach(type => box.addEventListener(type, () => smile(true)));
            ["mouseleave", "focusout"].forEach(type => box.addEventListener(type, () => smile(false)));
        }
        return box;
    }

    function contact() {
        return el("div", { class: "villagers" }, ...["rowan", "marigold", "mailbox"].map(villager));
    }

    return { about, quests, inventory, journal, harvest, contact };
})();
