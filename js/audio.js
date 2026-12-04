// Music is off until the visitor turns it on.
const Sound = (() => {
    let enabled = false;
    const music = new Audio("assets/game/audio/village.ogg");
    music.loop = true;
    music.volume = 0.35;
    music.preload = "none";

    function toggle() {
        enabled = !enabled;
        if (enabled) music.play().catch(() => {});
        else music.pause();
        return enabled;
    }

    document.addEventListener("visibilitychange", () => {
        if (document.hidden) music.pause();
        else if (enabled) music.play().catch(() => {});
    });

    return { toggle };
})();
