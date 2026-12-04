// Layered farm banner built from the original art in assets/art (see tools/make_art.py).
const Scene = (() => {
    const HEIGHT = 168;
    const SEASONAL = ["oak", "pine", "bush", "ground", "path", "mountains", "hills", "house", "barn"];
    const SHARED = ["fence", "crops", "mailbox", "chest", "farmer", "rowan", "marigold", "chicken", "cat"];
    const canvas = document.getElementById("scene");
    const ctx = canvas.getContext("2d");
    const cache = {};
    let season = "spring";
    let beat = 0;
    let tick = 0;
    let request = 0;
    let images = null;

    function load(name) {
        if (!cache[name]) cache[name] = new Promise((resolve, reject) => {
            const image = new Image();
            image.onload = () => resolve(image);
            image.onerror = () => reject(new Error(`Missing art: ${name}`));
            image.src = `assets/art/${name}.png`;
        });
        return cache[name];
    }

    // Draws a sprite standing on the line `base`.
    function stand(name, x, base) {
        const image = images[name];
        ctx.drawImage(image, Math.round(x), base - image.height);
    }
    function frame(name, index, width, x, base) {
        const image = images[name];
        ctx.drawImage(image, index * width, 0, width, image.height, Math.round(x), base - image.height, width, image.height);
    }
    function repeat(name, y, width, offset = 0) {
        for (let x = -offset; x < width; x += images[name].width) ctx.drawImage(images[name], x, y);
    }

    function draw() {
        if (!images) return;
        const scale = window.innerWidth >= 900 && window.innerHeight >= 820 ? 3 : 2;
        const width = Math.ceil(window.innerWidth / scale);
        canvas.width = width;
        canvas.height = HEIGHT;
        canvas.style.height = `${HEIGHT * scale}px`;
        ctx.imageSmoothingEnabled = false;
        const middle = Math.round(width / 2);
        const wide = width >= 420;

        repeat("mountains", 16, width, 40);
        repeat("hills", 68, width);
        for (let x = 0; x < width; x += 64) {
            ctx.drawImage(images.ground, 0, 0, 64, 52, x, 116, 64, 52);
        }

        // Tree line behind the buildings
        for (let x = -20, i = 0; x < width; x += 47, i++) {
            stand(i % 3 === 1 ? "oak" : "pine", x, 122 + (i * 7) % 9);
        }

        const houseX = wide ? 22 : -22;
        const barnX = wide ? width - 124 : width - 70;
        if (wide) {
            stand("oak", -30, 142);
            stand("oak", width - 40, 144);
        }
        stand("house", houseX, 140);
        stand("barn", barnX, 138);
        repeat("path", 139, width);
        if (wide) {
            stand("mailbox", houseX + 136, 142);
            stand("bush", houseX + 2, 144);
            stand("chest", barnX - 36, 141);
        }

        if (width >= 620) {
            const bed = middle + 46;
            for (let x = bed - 6; x < bed + 92; x += 17) stand("fence", x, 124);
            for (let i = 0; i < 8; i++) frame("crops", i % 4, 20, bed + (i % 4) * 21, 130 + Math.floor(i / 4) * 12);
            frame("chicken", beat, 22, middle - 96, 134);
            frame("chicken", 1 - beat, 22, middle - 66, 141);
        }

        frame("farmer", tick % 4, 18, middle - 9, 160);
        frame("cat", beat, 22, middle + 16, 161);
        frame("rowan", (tick + 1) % 4, 18, wide ? houseX + 164 : 70, 156);
        frame("marigold", (tick + 2) % 4, 18, wide ? barnX - 62 : width - 90, 158);
        for (let x = 6, i = 0; x < width; x += 118, i++) stand("bush", x + (i % 2) * 24, HEIGHT + 4);
    }

    async function setSeason(next) {
        season = next;
        const ticket = ++request;
        const entries = await Promise.all([
            ...SEASONAL.map(async name => [name, await load(`${name}-${next}`)]),
            ...SHARED.map(async name => [name, await load(name)])
        ]);
        if (ticket !== request) return;
        images = Object.fromEntries(entries);
        draw();
    }

    window.addEventListener("resize", draw);
    const still = window.matchMedia("(prefers-reduced-motion: reduce)");
    setInterval(() => {
        if (still.matches || document.hidden) return;
        tick += 1;
        beat = tick % 2;
        draw();
    }, 650);

    return { setSeason: next => setSeason(next).catch(error => console.error(error)) };
})();
