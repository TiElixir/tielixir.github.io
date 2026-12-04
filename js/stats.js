// Live coding stats and GitHub contributions. Views subscribe and redraw on change.
const Stats = (() => {
    const state = {
        codeforces: null,
        leetcode: null,
        codechef: null,
        harvest: { status: "loading", days: [] }
    };
    const listeners = new Set();
    const emit = () => listeners.forEach(fn => fn(state));

    function getCfDetails(rating, rankString) {
        const ranks = ["newbie", "pupil", "specialist", "expert", "candidate master", "master",
            "international master", "grandmaster", "international grandmaster", "legendary grandmaster"];
        let rank = (rankString || "").toLowerCase().trim();
        if (!rank) {
            const limits = [1200, 1400, 1600, 1900, 2100, 2300, 2400, 2600, 3000];
            const index = limits.findIndex(limit => rating < limit);
            rank = ranks[index === -1 ? 9 : index];
        }
        return { stars: Math.max(1, ranks.indexOf(rank) + 1), rank };
    }

    function getLcStars(rank) {
        const limits = [1000, 2500, 5000, 10000, 20000, 35000, 50000, 100000, 200000];
        if (!Number.isFinite(rank) || rank <= 0) return 1;
        const index = limits.findIndex(limit => rank <= limit);
        return index === -1 ? 1 : 10 - index;
    }

    function calculateCcStars(rating) {
        const limits = [1400, 1600, 1800, 2000, 2200, 2500];
        const index = limits.findIndex(limit => rating < limit);
        return index === -1 ? 7 : index + 1;
    }

    function getHarvestLevel(count, maxCount) {
        if (count <= 0 || maxCount <= 0) return 0;
        return Math.min(4, Math.floor((count / maxCount) * 4) + 1);
    }

    function getContributionStreaks(days) {
        let longest = 0;
        let running = 0;
        days.forEach(day => {
            running = day.count > 0 ? running + 1 : 0;
            longest = Math.max(longest, running);
        });
        return { longest, current: running };
    }

    function formatHarvestDate(dateString) {
        return new Date(`${dateString}T00:00:00`).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });
    }

    async function getJson(url) {
        const controller = new AbortController();
        const timer = setTimeout(() => controller.abort(), 8000);
        try {
            const response = await fetch(url, { signal: controller.signal });
            if (!response.ok) throw new Error(`HTTP ${response.status}`);
            return await response.json();
        } finally {
            clearTimeout(timer);
        }
    }

    function setCodeforces(rating, rank, live) {
        const details = getCfDetails(rating, rank);
        state.codeforces = { value: `${rating}`, note: details.rank, stars: details.stars, max: 10, live };
    }

    function setLeetcode(solved, rank, live) {
        const note = Number.isFinite(rank) ? `rank ${rank.toLocaleString("en-US")}` : "unranked";
        state.leetcode = { value: `${solved} solved`, note, stars: getLcStars(rank), max: 10, live };
    }

    async function loadCodeforces() {
        try {
            const data = await getJson(`https://codeforces.com/api/user.info?handles=${encodeURIComponent(CONFIG.usernames.codeforces)}`);
            if (data.status !== "OK" || !data.result.length) throw new Error("No user");
            setCodeforces(data.result[0].rating || 0, data.result[0].rank || "", true);
        } catch {
            setCodeforces(CONFIG.fallbacks.codeforces.rating, CONFIG.fallbacks.codeforces.rank, false);
        }
        emit();
    }

    async function loadLeetcode() {
        try {
            const data = await getJson(`https://leetcode-stats-api.herokuapp.com/${encodeURIComponent(CONFIG.usernames.leetcode)}`);
            if (data.status !== "success") throw new Error("No user");
            setLeetcode(data.totalSolved || 0, data.ranking, true);
        } catch {
            setLeetcode(CONFIG.fallbacks.leetcode.solved, CONFIG.fallbacks.leetcode.rank, false);
        }
        emit();
    }

    async function loadHarvest() {
        try {
            const data = await getJson(`https://github-contributions-api.jogruber.de/v4/${encodeURIComponent(CONFIG.usernames.github)}?y=last`);
            if (!Array.isArray(data.contributions) || !data.contributions.length) throw new Error("No data");
            const days = data.contributions.slice().sort((a, b) => a.date.localeCompare(b.date)).slice(-371);
            const max = days.reduce((top, day) => Math.max(top, day.count), 0);
            days.forEach(day => { day.level = getHarvestLevel(day.count, max); });
            state.harvest = {
                status: "ready",
                days,
                total: days.reduce((sum, day) => sum + day.count, 0),
                streaks: getContributionStreaks(days)
            };
        } catch {
            state.harvest = { status: "unavailable", days: [] };
        }
        emit();
    }

    function load() {
        const cc = CONFIG.fallbacks.codechef.rating;
        state.codechef = { value: `${cc}`, note: `${calculateCcStars(cc)} star`, stars: calculateCcStars(cc), max: 7, live: false };
        loadCodeforces();
        loadLeetcode();
        loadHarvest();
    }

    return { state, load, formatHarvestDate, subscribe: fn => listeners.add(fn) };
})();
