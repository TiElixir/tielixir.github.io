// 1. DATA CONFIGURATION (Preventing XSS through dynamic injection with safe methods)
const projectsData = [
    {
        id: "deepfake-detection",
        title: "DEEPFAKE DETECTION",
        desc: "Real-time voice deepfake detection framework powered by PyTorch models and served instantly using FastAPI backends.",
        reward: "15,000g",
        tech: ["Python", "PyTorch", "FastAPI"],
        repo: "deepfake-detection"
    },
    {
        id: "gametheory-pd",
        title: "GAMETHEORY PD",
        desc: "Iterated Prisoner's Dilemma simulator testing 19 custom game theoretic strategies and trained via a PyTorch Reinforcement Learning AI.",
        reward: "12,000g",
        tech: ["Python", "PyTorch", "ML"],
        repo: "GameTheory-pd"
    },
    {
        id: "attend-ease",
        title: "ATTEND EASE",
        desc: "Full-stack attendance tracker dashboard with secure sign-in, database management, and Google OAuth authorization.",
        reward: "18,000g",
        tech: ["FastAPI", "Next.js", "Firebase", "React"],
        repo: "attend-ease"
    },
    {
        id: "panch-vani",
        title: "PANCH VANI",
        desc: "Privacy-first double-blind voting system, preventing malicious coordinate compromises and validating ballot privacy.",
        reward: "20,000g",
        tech: ["FastAPI", "React", "Firebase", "Tailwind CSS"],
        repo: "panch-vani"
    },
    {
        id: "lyrnios-ai",
        title: "LYRNIOS AI",
        desc: "AI-powered learning pipeline web application to structure, catalog, and generate comprehensive dynamic workflows.",
        reward: "15,000g",
        tech: ["Next.js", "React", "Node.js", "Express.js"],
        repo: "lyrnios.ai"
    },
    {
        id: "mineafkjs",
        title: "MINEAFKJS",
        desc: "Node.js automation and script parsing bot for Minecraft server interactions, mimicking standard keyboard and mouse clicks.",
        reward: "8,000g",
        tech: ["Node.js", "JavaScript"],
        repo: "MineAFKjs"
    },
    {
        id: "file-organizer",
        title: "FILE ORGANIZER",
        desc: "Rule-based file and directory automation scripting utility written in Python to group assets by extension and name hashes.",
        reward: "5,000g",
        tech: ["Python"],
        repo: "Python-File-Organizer"
    }
];

const skillsData = [
    { name: "Python", level: "Level 10", desc: "A sleek programming serpent. Vital for ML research and backend server systems.", iconPath: "assets/skills/python.svg" },
    { name: "JavaScript", level: "Level 9", desc: "Cozy interactive scripting core. Animates NPCs, menus, and interfaces on the client side.", iconPath: "assets/skills/javascript.svg" },
    { name: "React", level: "Level 9", desc: "A glowing blue matrix crystal. Assembles interface elements recursively and dynamically.", iconPath: "assets/skills/react.svg" },
    { name: "Node.js", level: "Level 8", desc: "A fresh green sapling. Establishes robust, asynchronous server structures.", iconPath: "assets/skills/nodejs.svg" },
    { name: "Express.js", level: "Level 8", desc: "A rapid routing conduit. Fast HTTP pipelines for clean API distribution.", iconPath: "assets/skills/express.svg" },
    { name: "MongoDB", level: "Level 8", desc: "A dense earthen crystal. Stores collections of items safely across time.", iconPath: "assets/skills/mongodb.svg" },
    { name: "Tailwind CSS", level: "Level 9", desc: "A woven fabric of utility layout parameters. Speeds up style crafting.", iconPath: "assets/skills/tailwind.svg" },
    { name: "PyTorch", level: "Level 8", desc: "A warm, volcanic fire crystal. Ignites machine learning networks and models.", iconPath: "assets/skills/pytorch.svg" },
    { name: "FastAPI", level: "Level 8", desc: "A glowing lightning elixir. Boosts API request execution speed tremendously.", iconPath: "assets/skills/fastapi.svg" },
    { name: "Next.js", level: "Level 8", desc: "A shiny obsidian fragment. Enables server-side rendering for complex client farms.", iconPath: "assets/skills/nextjs.svg" },
    { name: "Firebase", level: "Level 8", desc: "A magic fire chalice. Synchronizes cloud logs, databases, and OAuth tokens instantly.", iconPath: "assets/skills/firebase.svg" }
];

// 2. WEB AUDIO API SYNTHESIZER & SOUND EFFECTS
let isMusicPlaying = false;
let audioContext = null;
let musicTimer = null;

function initAudio() {
    if (!audioContext) {
        audioContext = new (window.AudioContext || window.webkitAudioContext)();
    }
    if (audioContext.state === 'suspended') {
        audioContext.resume();
    }
}

// Play wood block click sound effect
function playWoodClickSound() {
    if (!audioContext) return;
    const now = audioContext.currentTime;
    
    const osc = audioContext.createOscillator();
    const gain = audioContext.createGain();
    
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(600, now);
    osc.frequency.exponentialRampToValueAtTime(150, now + 0.08);
    
    gain.gain.setValueAtTime(0.12, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.08);
    
    osc.connect(gain);
    gain.connect(audioContext.destination);
    
    osc.start(now);
    osc.stop(now + 0.08);
}

// Play coin collection sound effect
function playCoinSound() {
    if (!audioContext) return;
    const now = audioContext.currentTime;
    
    const osc = audioContext.createOscillator();
    const gain = audioContext.createGain();
    
    osc.type = 'sine';
    osc.frequency.setValueAtTime(987.77, now); // B5
    osc.frequency.setValueAtTime(1318.51, now + 0.08); // E6
    
    gain.gain.setValueAtTime(0.08, now);
    gain.gain.linearRampToValueAtTime(0.08, now + 0.15);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.25);
    
    osc.connect(gain);
    gain.connect(audioContext.destination);
    
    osc.start(now);
    osc.stop(now + 0.25);
}

// Stardew Valley-like procedurally generated chiptune background loop
function startMusicLoop() {
    initAudio();
    isMusicPlaying = true;
    document.getElementById('music-toggle').classList.add('active');
    
    const tempo = 110;
    const beatDuration = 60 / tempo; // ~0.54 seconds per beat
    
    // Warm pentatonic chord frequencies
    const chords = [
        [261.63, 329.63, 392.00, 523.25], // C Major: C4, E4, G4, C5
        [196.00, 246.94, 293.66, 392.00], // G Major: G3, B3, D4, G4
        [220.00, 261.63, 329.63, 440.00], // A Minor: A3, C4, E4, A4
        [174.61, 218.27, 261.63, 349.23]  // F Major: F3, A3, C4, F4
    ];
    
    let currentStep = 0;
    let scheduledTime = audioContext.currentTime;
    
    function synthPluck(frequency, time, duration, waveType = 'triangle', maxVolume = 0.05) {
        if (!audioContext || !isMusicPlaying) return;
        
        const osc = audioContext.createOscillator();
        const gain = audioContext.createGain();
        
        osc.type = waveType;
        osc.frequency.setValueAtTime(frequency, time);
        
        gain.gain.setValueAtTime(0, time);
        gain.gain.linearRampToValueAtTime(maxVolume, time + 0.05);
        gain.gain.exponentialRampToValueAtTime(0.0001, time + duration);
        
        osc.connect(gain);
        gain.connect(audioContext.destination);
        
        osc.start(time);
        osc.stop(time + duration);
    }

    function scheduler() {
        while (scheduledTime < audioContext.currentTime + 0.3) {
            const chordIdx = Math.floor(currentStep / 8) % chords.length;
            const stepInChord = currentStep % 8;
            const notes = chords[chordIdx];
            
            // Bass Root Pluck on beat 0
            if (stepInChord === 0) {
                synthPluck(notes[0] / 2, scheduledTime, beatDuration * 3, 'sine', 0.1);
            }
            
            // Arpeggio notes
            if (stepInChord % 2 === 0) {
                const noteToPlay = notes[stepInChord / 2];
                synthPluck(noteToPlay, scheduledTime, beatDuration * 1.5, 'triangle', 0.04);
            } else if (Math.random() > 0.4) {
                // Ambient melody plucks
                const randomPitch = notes[Math.floor(Math.random() * notes.length)] * 2; // Octave up
                synthPluck(randomPitch, scheduledTime, beatDuration * 0.8, 'sine', 0.02);
            }
            
            scheduledTime += beatDuration * 0.5; // Eighth notes
            currentStep++;
        }
    }

    musicTimer = setInterval(scheduler, 100);
}

function stopMusicLoop() {
    isMusicPlaying = false;
    clearInterval(musicTimer);
    document.getElementById('music-toggle').classList.remove('active');
}

// Toggle button binding
document.getElementById('music-toggle').addEventListener('click', () => {
    initAudio();
    if (isMusicPlaying) {
        stopMusicLoop();
    } else {
        startMusicLoop();
    }
});


// 3. SECURE DOM MANIPULATION & GENERATION UTILITIES
// Safe DOM Parser for SVGs to comply with XSS guidelines (no innerHTML assignment)
function appendSafeSVG(parent, svgString) {
    const parser = new DOMParser();
    let normalizedSvg = svgString.includes('%23') ? decodeURIComponent(svgString) : svgString;
    if (normalizedSvg.startsWith('<svg') && !normalizedSvg.includes('xmlns=')) {
        normalizedSvg = normalizedSvg.replace('<svg', '<svg xmlns="http://www.w3.org/2000/svg"');
    }
    const doc = parser.parseFromString(normalizedSvg, 'image/svg+xml');
    const svgElement = doc.documentElement;
    // Clean/remove dangerous script nodes inside SVG if any
    const scripts = svgElement.getElementsByTagName('script');
    for(let i = scripts.length - 1; i >= 0; i--) {
        scripts[i].parentNode.removeChild(scripts[i]);
    }
    parent.appendChild(svgElement);
}

// 4. INTERACTIVE SECTIONS INITIALIZATION

// 4. INTERACTIVE SECTIONS INITIALIZATION

// Automatic star calculation mappings for Codeforces
function getCfDetails(rating, rankString) {
    let rank = rankString ? rankString.toLowerCase().trim() : '';
    if (!rank) {
        if (rating < 1200) rank = 'newbie';
        else if (rating < 1400) rank = 'pupil';
        else if (rating < 1600) rank = 'specialist';
        else if (rating < 1900) rank = 'expert';
        else if (rating < 2100) rank = 'candidate master';
        else if (rating < 2300) rank = 'master';
        else if (rating < 2400) rank = 'international master';
        else if (rating < 2600) rank = 'grandmaster';
        else if (rating < 3000) rank = 'international grandmaster';
        else rank = 'legendary grandmaster';
    }
    switch (rank) {
        case 'newbie':
            return { stars: 1, color: '#a0a0a0' };
        case 'pupil':
            return { stars: 2, color: '#32cd32' };
        case 'specialist':
            return { stars: 3, color: '#00ffff' };
        case 'expert':
            return { stars: 4, color: '#5c86ff' };
        case 'candidate master':
            return { stars: 5, color: '#ba55d3' };
        case 'master':
            return { stars: 6, color: '#ffaa00' };
        case 'international master':
            return { stars: 7, color: '#ffaa00' };
        case 'grandmaster':
            return { stars: 8, color: '#ff3333' };
        case 'international grandmaster':
            return { stars: 9, color: '#ff3333' };
        case 'legendary grandmaster':
            return { stars: 10, color: '#ff3333' };
        default:
            return { stars: 1, color: '#a0a0a0' };
    }
}


function getLcDetails(rankString) {
    const rankNum = parseInt((rankString || '').replace(/,/g, '').trim(), 10);
    if (isNaN(rankNum)) return { stars: 1 };
    if (rankNum <= 1000) return { stars: 10 };
    if (rankNum <= 2500) return { stars: 9 };
    if (rankNum <= 5000) return { stars: 8 };
    if (rankNum <= 10000) return { stars: 7 };
    if (rankNum <= 20000) return { stars: 6 };
    if (rankNum <= 35000) return { stars: 5 };
    if (rankNum <= 50000) return { stars: 4 };
    if (rankNum <= 100000) return { stars: 3 };
    if (rankNum <= 200000) return { stars: 2 };
    return { stars: 1 };
}

function calculateCcStars(rating) {
    if (rating < 1400) return 1;
    if (rating < 1600) return 2;
    if (rating < 1800) return 3;
    if (rating < 2000) return 4;
    if (rating < 2200) return 5;
    if (rating < 2500) return 6;
    return 7;
}

function setProgressBar(barId, currentValue, totalValue) {
    const bar = document.getElementById(barId);
    if (!bar) return;

    const current = Number(currentValue);
    const total = Number(totalValue);

    if (!Number.isFinite(current) || !Number.isFinite(total) || total <= 0) {
        bar.style.width = '0%';
        return;
    }

    const width = Math.max(0, Math.min(100, (current / total) * 100));
    bar.style.width = `${width}%`;
}

function getCfSolvedCount(submissions) {
    const solvedSet = new Set();

    submissions.forEach(submission => {
        if (submission.verdict !== 'OK' || !submission.problem) return;

        const contestId = submission.problem.contestId ?? 'unknown';
        const problemIndex = submission.problem.index ?? 'unknown';
        solvedSet.add(`${contestId}_${problemIndex}`);
    });

    return solvedSet.size;
}

// Draw/redraw stars into a container
function drawStars(containerId, count, maxStars = 10, color = null) {
    const container = document.getElementById(containerId);
    if (!container) return;
    container.setAttribute('data-stars', count);
    if (color) {
        container.setAttribute('data-star-color', color);
    } else {
        container.removeAttribute('data-star-color');
    }
    if (maxStars !== null) {
        container.setAttribute('data-max-stars', maxStars);
    } else {
        container.removeAttribute('data-max-stars');
    }
    container.replaceChildren(); // Safe clear
    
    const goldStarSVG = `<svg class="star-pixel active" viewBox="0 0 16 16" xmlns="http://www.w3.org/2000/svg"><polygon points="8,0 10.5,5 16,5.5 12,9.5 13,15 8,12 3,15 4,9.5 0,5.5 5.5,5"/></svg>`;
    const limit = maxStars === null ? count : maxStars;
    
    for (let i = 0; i < limit; i++) {
        const parser = new DOMParser();
        const doc = parser.parseFromString(goldStarSVG, 'image/svg+xml');
        const star = doc.documentElement;
        if (i < count) {
            if (color) {
                star.style.fill = color;
            }
        } else {
            star.classList.remove('active');
            star.style.fill = '#7f8c8d'; // Unfilled gray
        }
        container.appendChild(star);
    }
}

// Render Star ratings on Character Card
function renderStarRatings() {
    const starContainers = document.querySelectorAll('.stars-container');
    starContainers.forEach(container => {
        const count = parseInt(container.getAttribute('data-stars'), 10) || 1;
        const color = container.getAttribute('data-star-color') || null;
        const hasMaxStars = container.hasAttribute('data-max-stars');
        const maxStars = hasMaxStars ? parseInt(container.getAttribute('data-max-stars'), 10) : null;
        drawStars(container.id, count, maxStars, color);
    });
}

// Render projects quests board dynamically with safe element creations
function renderQuestsBoard() {
    const corkboard = document.getElementById('quests');
    corkboard.replaceChildren(); // Safe clear element

    projectsData.forEach(p => {
        const poster = document.createElement('div');
        poster.className = 'quest-poster';
        
        const pin = document.createElement('div');
        pin.className = 'quest-pin';
        poster.appendChild(pin);

        const title = document.createElement('h3');
        title.className = 'quest-title';
        title.textContent = p.title;
        poster.appendChild(title);

        const rewardRow = document.createElement('div');
        rewardRow.className = 'quest-reward';
        
        const rewText = document.createElement('span');
        rewText.textContent = "Reward: " + p.reward;
        rewardRow.appendChild(rewText);
        
        // Mini coin icon
        const coin = document.createElement('div');
        coin.className = 'gold-icon';
        rewardRow.appendChild(coin);
        poster.appendChild(rewardRow);

        const desc = document.createElement('p');
        desc.className = 'quest-desc';
        desc.textContent = p.desc;
        poster.appendChild(desc);

        const btn = document.createElement('button');
        btn.className = 'quest-action-btn interactive';
        btn.textContent = "VIEW QUEST";
        btn.addEventListener('click', () => {
            playWoodClickSound();
            openProjectDialogue(p);
        });
        poster.appendChild(btn);

        corkboard.appendChild(poster);
    });
}

// Render Inventory Skills Slots Grid
function renderSkillsInventory() {
    const container = document.getElementById('inventory-grid-container');
    container.replaceChildren(); // Safe clear

    // Populate active skills (11 active, 25 empty slots to reach 36/classic grid)
    const totalSlots = 24; // Compact size for mobile compatibility
    
    for(let i = 0; i < totalSlots; i++) {
        const slot = document.createElement('div');
        slot.className = 'inventory-slot';
        
        if (i < skillsData.length) {
            const skill = skillsData[i];
            const iconImg = document.createElement('img');
            iconImg.src = skill.iconPath;
            iconImg.alt = `${skill.name} icon`;
            iconImg.className = 'inventory-icon';
            slot.appendChild(iconImg);
            slot.classList.add('interactive');
            
            // Attach hover tooltips
            slot.addEventListener('mouseenter', (e) => {
                showTooltip(e, skill);
            });
            slot.addEventListener('mouseleave', () => {
                hideTooltip();
            });
            slot.addEventListener('mousemove', (e) => {
                moveTooltip(e);
            });
        }
        container.appendChild(slot);
    }
}

// Tooltip logic
const tooltipEl = document.getElementById('skills-tooltip');
const tooltipTitle = document.getElementById('tooltip-name');
const tooltipType = document.getElementById('tooltip-level');
const tooltipDesc = document.getElementById('tooltip-text');

function showTooltip(e, skill) {
    tooltipTitle.textContent = skill.name;
    tooltipType.textContent = skill.level;
    tooltipDesc.textContent = skill.desc;
    tooltipEl.style.display = 'block';
    moveTooltip(e);
}

function moveTooltip(e) {
    const x = e.clientX + 15;
    const y = e.clientY + 15;
    // Screen boundaries adjustments
    const tooltipWidth = tooltipEl.offsetWidth;
    const screenWidth = window.innerWidth;
    
    let finalX = x;
    if (x + tooltipWidth > screenWidth) {
        finalX = e.clientX - tooltipWidth - 15;
    }
    
    tooltipEl.style.left = finalX + 'px';
    tooltipEl.style.top = y + 'px';
}

function hideTooltip() {
    tooltipEl.style.display = 'none';
}

// GitHub contribution field
const harvestGrid = document.getElementById('harvest-grid');
const harvestMonths = document.getElementById('harvest-months');
const harvestTotal = document.getElementById('harvest-total');
const harvestStreak = document.getElementById('harvest-streak');
const harvestTooltip = document.getElementById('harvest-tooltip');

function formatHarvestDate(dateString) {
    const date = new Date(`${dateString}T00:00:00`);
    return date.toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric'
    });
}

function getHarvestLevel(count, maxCount) {
    if (count <= 0 || maxCount <= 0) return 0;
    const ratio = count / maxCount;
    if (ratio >= 0.75) return 4;
    if (ratio >= 0.5) return 3;
    if (ratio >= 0.25) return 2;
    return 1;
}

function getContributionStreaks(contributions) {
    let longest = 0;
    let current = 0;
    let running = 0;

    contributions.forEach(entry => {
        if (entry.count > 0) {
            running += 1;
            longest = Math.max(longest, running);
        } else {
            running = 0;
        }
    });

    for (let index = contributions.length - 1; index >= 0; index--) {
        if (contributions[index].count > 0) {
            current += 1;
        } else {
            break;
        }
    }

    return { longest, current };
}

function moveHarvestTooltip(event) {
    if (!harvestTooltip || harvestTooltip.style.display !== 'block') return;

    const x = event.clientX + 16;
    const y = event.clientY + 18;
    const tooltipWidth = harvestTooltip.offsetWidth;
    const tooltipHeight = harvestTooltip.offsetHeight;

    let finalX = x;
    let finalY = y;

    if (finalX + tooltipWidth > window.innerWidth - 12) {
        finalX = event.clientX - tooltipWidth - 16;
    }
    if (finalY + tooltipHeight > window.innerHeight - 12) {
        finalY = event.clientY - tooltipHeight - 16;
    }

    harvestTooltip.style.left = `${finalX}px`;
    harvestTooltip.style.top = `${finalY}px`;
}

function showHarvestTooltip(event, entry) {
    if (!harvestTooltip) return;

    const label = entry.count === 1 ? 'contribution' : 'contributions';
    harvestTooltip.replaceChildren();

    const title = document.createElement('strong');
    title.textContent = `${entry.count} ${label}`;
    harvestTooltip.appendChild(title);

    const body = document.createElement('span');
    body.textContent = formatHarvestDate(entry.date);
    harvestTooltip.appendChild(body);

    harvestTooltip.style.display = 'block';
    moveHarvestTooltip(event);
}

function hideHarvestTooltip() {
    if (!harvestTooltip) return;
    harvestTooltip.style.display = 'none';
}

function createHarvestFallbackData() {
    const today = new Date();
    const contributions = [];

    for (let offset = 364; offset >= 0; offset--) {
        const date = new Date(today);
        date.setDate(today.getDate() - offset);

        const day = date.getDay();
        const month = date.getMonth();
        const base = (month % 4) + (day === 0 || day === 6 ? 0 : 1);
        const seasonalBoost = ((date.getDate() + month) % 6 === 0) ? 3 : 0;
        const count = (base + seasonalBoost) % 7;

        contributions.push({
            date: date.toISOString().slice(0, 10),
            count,
            level: 0
        });
    }

    return contributions;
}

function renderHarvest(contributions, isFallback = false) {
    if (!harvestGrid || !harvestMonths || !harvestTotal || !harvestStreak) return;

    const normalized = contributions
        .slice()
        .sort((left, right) => left.date.localeCompare(right.date))
        .slice(-371);

    if (!normalized.length) return;

    const firstDate = new Date(`${normalized[0].date}T00:00:00`);
    const paddingStart = firstDate.getDay();
    const padded = [];

    for (let index = 0; index < paddingStart; index++) {
        padded.push(null);
    }
    normalized.forEach(entry => padded.push(entry));
    while (padded.length % 7 !== 0) {
        padded.push(null);
    }

    const maxCount = normalized.reduce((max, entry) => Math.max(max, entry.count || 0), 0);
    const total = normalized.reduce((sum, entry) => sum + (entry.count || 0), 0);
    const streaks = getContributionStreaks(normalized);

    harvestGrid.replaceChildren();
    padded.forEach(entry => {
        const cell = document.createElement('button');
        cell.type = 'button';
        cell.className = 'harvest-cell';

        if (!entry) {
            cell.classList.add('level-0');
            cell.disabled = true;
            cell.setAttribute('aria-hidden', 'true');
        } else {
            const level = getHarvestLevel(entry.count || 0, maxCount);
            cell.classList.add(`level-${level}`);
            cell.setAttribute('aria-label', `${entry.count} contributions on ${formatHarvestDate(entry.date)}`);
            cell.addEventListener('mouseenter', event => showHarvestTooltip(event, entry));
            cell.addEventListener('mousemove', moveHarvestTooltip);
            cell.addEventListener('mouseleave', hideHarvestTooltip);
            cell.addEventListener('focus', event => showHarvestTooltip(event, entry));
            cell.addEventListener('blur', hideHarvestTooltip);
        }

        harvestGrid.appendChild(cell);
    });

    harvestMonths.replaceChildren();
    const weekCount = padded.length / 7;
    let lastMonthKey = '';

    for (let weekIndex = 0; weekIndex < weekCount; weekIndex++) {
        const weekEntries = padded.slice(weekIndex * 7, (weekIndex + 1) * 7).filter(Boolean);
        const firstEntry = weekEntries[0];
        if (!firstEntry) continue;

        const date = new Date(`${firstEntry.date}T00:00:00`);
        const monthKey = `${date.getFullYear()}-${date.getMonth()}`;

        if (monthKey !== lastMonthKey) {
            const label = document.createElement('span');
            label.textContent = date.toLocaleDateString('en-US', { month: 'short' });
            label.style.gridColumn = `${weekIndex + 2}`;
            harvestMonths.appendChild(label);
            lastMonthKey = monthKey;
        }
    }

    harvestTotal.textContent = isFallback
        ? `Field preview: ${total} sample commits`
        : `${total} contributions in the last year`;
    harvestStreak.textContent = `Current streak ${streaks.current}d · Best ${streaks.longest}d`;
}

function fetchGitHarvest() {
    const configObj = typeof CONFIG !== 'undefined' ? CONFIG : {
        profileUrls: { github: 'https://github.com/TiElixir' },
        fallbacks: { github: { username: 'TiElixir' } }
    };
    const githubUser = (configObj.fallbacks.github && configObj.fallbacks.github.username) || 'TiElixir';
    const fallbackData = createHarvestFallbackData();

    renderHarvest(fallbackData, true);

    fetch(`https://github-contributions-api.jogruber.de/v4/${githubUser}?y=last`)
        .then(response => response.json())
        .then(data => {
            if (data && Array.isArray(data.contributions) && data.contributions.length > 0) {
                renderHarvest(data.contributions, false);
                return;
            }

            renderHarvest(fallbackData, true);
        })
        .catch(() => {
            renderHarvest(fallbackData, true);
        });
}

// 5. DIALOGUE SYSTEM (MODAL POPUPS)
const dialogueModal = document.getElementById('project-dialogue-modal');
const dialogueClose = document.getElementById('dialogue-close-btn');
const dialogueText = document.getElementById('dialogue-text-body');
const dialogueTechGrid = document.getElementById('dialogue-tech-tags');
const dialogueGithub = document.getElementById('dialogue-github-link');
const dialogueAvatar = document.getElementById('dialogue-avatar-container');

const farmerAvatarSVG = `<svg viewBox="0 0 16 16" xmlns="http://www.w3.org/2000/svg" style="image-rendering:pixelated;"><rect x="3" y="2" width="10" height="4" fill="%23e67e22"/><rect x="4" y="1" width="8" height="2" fill="%2327ae60"/><rect x="11" y="2" width="2" height="1" fill="%2327ae60"/><rect x="4" y="5" width="8" height="6" fill="%23ffe0bd"/><rect x="5" y="7" width="1" height="1" fill="%232c3e50"/><rect x="10" y="7" width="1" height="1" fill="%232c3e50"/><rect x="4" y="8" width="1" height="1" fill="%23ff9999"/><rect x="11" y="8" width="1" height="1" fill="%23ff9999"/><rect x="7" y="9" width="2" height="1" fill="%23c0392b"/><rect x="4" y="11" width="8" height="3" fill="%232ecc71"/><rect x="5" y="14" width="6" height="2" fill="%233498db"/></svg>`;

function openProjectDialogue(project) {
    dialogueText.textContent = project.desc;
    
    // Populate tech stack tags safely
    dialogueTechGrid.replaceChildren();
    project.tech.forEach(t => {
        const tag = document.createElement('span');
        tag.className = 'tech-tag';
        tag.textContent = t;
        dialogueTechGrid.appendChild(tag);
    });

    // Set link
    dialogueGithub.setAttribute('href', 'https://github.com/TiElixir/' + project.repo);

    // Set NPC avatar
    dialogueAvatar.replaceChildren();
    appendSafeSVG(dialogueAvatar, farmerAvatarSVG);

    dialogueModal.style.display = 'flex';
}

dialogueClose.addEventListener('click', () => {
    playWoodClickSound();
    dialogueModal.style.display = 'none';
});

// Close on escape key
window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        dialogueModal.style.display = 'none';
    }
});


// 6. JOURNAL PAGES CONTROLLER
let currentPage = 1;
const totalPages = 3;
const prevBtn = document.getElementById('journal-prev-btn');
const nextBtn = document.getElementById('journal-next-btn');
const pageIndicator = document.getElementById('journal-page-num');

function updateJournalPages() {
    for(let i = 1; i <= totalPages; i++) {
        const p = document.getElementById('journal-page-' + i);
        if (i === currentPage) {
            p.classList.add('active');
        } else {
            p.classList.remove('active');
        }
    }

    pageIndicator.textContent = "Page " + currentPage + " of " + totalPages;

    if (currentPage === 1) {
        prevBtn.classList.add('disabled');
    } else {
        prevBtn.classList.remove('disabled');
    }

    if (currentPage === totalPages) {
        nextBtn.classList.add('disabled');
    } else {
        nextBtn.classList.remove('disabled');
    }
}

prevBtn.addEventListener('click', () => {
    if (currentPage > 1) {
        playWoodClickSound();
        currentPage--;
        updateJournalPages();
    }
});

nextBtn.addEventListener('click', () => {
    if (currentPage < totalPages) {
        playWoodClickSound();
        currentPage++;
        updateJournalPages();
    }
});


// 7. SEASON THEMING SYSTEMS
let activeSeason = "spring";
const seasonButtons = document.querySelectorAll('.season-btn');
const seasonLabel = document.getElementById('season-name');

function switchSeason(newSeason) {
    document.body.className = '';
    document.body.classList.add('season-' + newSeason);
    activeSeason = newSeason;
    if (seasonLabel) {
        seasonLabel.textContent = newSeason.toUpperCase();
    }
    
    // Sync calendar buttons state
    seasonButtons.forEach(btn => {
        if (btn.getAttribute('data-season') === newSeason) {
            btn.classList.add('active');
        } else {
            btn.classList.remove('active');
        }
    });
}

seasonButtons.forEach(btn => {
    btn.addEventListener('click', (e) => {
        const selected = btn.getAttribute('data-season');
        playWoodClickSound();
        switchSeason(selected);
    });
});

// Auto season rotation in title screen background (spring -> summer -> fall -> winter)
let titleSeasonInterval = null;
let titleSeasonIdx = 0;
const titleSeasons = ["spring", "summer", "fall", "winter"];

function startTitleSeasonCycling() {
    titleSeasonInterval = setInterval(() => {
        titleSeasonIdx = (titleSeasonIdx + 1) % titleSeasons.length;
        switchSeason(titleSeasons[titleSeasonIdx]);
    }, 8000); // Shift every 8 seconds
}

function stopTitleSeasonCycling() {
    clearInterval(titleSeasonInterval);
}

// Start cycling right away on title screen load
startTitleSeasonCycling();


// 8. PARALLAX BACKGROUND EFFECT
const layerSky = document.querySelector('.layer-sky');
const layerMBack = document.querySelector('.layer-mountains-back');
const layerMFront = document.querySelector('.layer-mountains-front');
const layerPines = document.querySelector('.layer-pines');

window.addEventListener('scroll', () => {
    const sTop = window.scrollY;
    
    // Shift coordinates with multipliers to simulate depth
    layerMBack.style.transform = 'translateY(' + (sTop * 0.45) + 'px)';
    layerMFront.style.transform = 'translateY(' + (sTop * 0.3) + 'px)';
    layerPines.style.transform = 'translateY(' + (sTop * 0.15) + 'px)';
});


// 9. GAMIFIED GOLD COUNTER
let currentGold = 500;
const goldValueEl = document.getElementById('gold-value');

function addGoldReward(amount) {
    currentGold += amount;
    goldValueEl.textContent = currentGold;
    playCoinSound();
}

// Award gold on interaction (clicking sections, opening quests, clicking links)
document.querySelectorAll('.interactive').forEach(el => {
    el.addEventListener('click', () => {
        // Award small amount
        addGoldReward(10);
    });
});


// 10. SOCIAL LINKS - NPC SPEECH BUBBLES
const npcs = [
    { id: "npc-github", bubble: "bubble-github" },
    { id: "npc-linkedin", bubble: "bubble-linkedin" },
    { id: "npc-email", bubble: "bubble-email" }
];

npcs.forEach(n => {
    const npcEl = document.getElementById(n.id);
    const bubbleEl = document.getElementById(n.bubble);

    npcEl.addEventListener('click', (e) => {
        e.stopPropagation();
        playWoodClickSound();
        // Close all bubbles
        npcs.forEach(item => {
            document.getElementById(item.bubble).classList.remove('active');
        });
        // Toggle clicked
        bubbleEl.classList.toggle('active');
    });
});

// Close bubble when clicking elsewhere
window.addEventListener('click', () => {
    npcs.forEach(item => {
        document.getElementById(item.bubble).classList.remove('active');
    });
});


// 11. NAVIGATION TAB LOGIC
const tabs = document.querySelectorAll('.nav-tab');
tabs.forEach(tab => {
    tab.addEventListener('click', (e) => {
        e.preventDefault();
        playWoodClickSound();
        tabs.forEach(t => t.classList.remove('active'));
        tab.classList.add('active');

        const targetId = tab.getAttribute('href');
        const targetEl = document.querySelector(targetId);
        
        if (targetEl) {
            targetEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }
    });
});


// 12. SCROLL TRIGGER POP IN ANIMATIONS
const popElements = document.querySelectorAll('.scroll-pop');
const popObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('popped-in');
        }
    });
}, { threshold: 0.1 });

popElements.forEach(el => popObserver.observe(el));


// 13. PAGE LOAD & TRANSITION MECHANICS
const loadingScreen = document.getElementById('loading-screen');
const loadingFill = document.getElementById('loading-fill');
const startBtn = document.getElementById('start-btn');
const titleScreen = document.getElementById('title-screen');
const mainInterface = document.getElementById('main-interface');

// Artificial loading sequence to wow the user
let progress = 0;
const progressTimer = setInterval(() => {
    progress += 5;
    loadingFill.style.width = progress + '%';
    if (progress >= 100) {
        clearInterval(progressTimer);
        setTimeout(() => {
            // Hide loading, show title screen
            loadingScreen.style.opacity = '0';
            setTimeout(() => {
                loadingScreen.style.visibility = 'hidden';
            }, 800);
        }, 500);
    }
}, 80);

// Click start: Transition title screen away, trigger portfolio
startBtn.addEventListener('click', () => {
    initAudio();
    playWoodClickSound();
    
    // Stop color cycling
    stopTitleSeasonCycling();
    // Default to Spring
    switchSeason("spring");

    titleScreen.style.transform = 'translateY(-100vh)';
    mainInterface.style.display = 'block';
    setTimeout(() => {
        mainInterface.style.opacity = '1';
        // Trigger star animation fill-up
        renderStarRatings();
        // Render other sections
        renderQuestsBoard();
        renderSkillsInventory();
        
        // Play soft music loop
        startMusicLoop();
    }, 100);
});

// Initialize general DOM
window.addEventListener('load', () => {
    // Setup complete
    fetchCodingProfileStats();
    fetchGitHarvest();
});

// 14. DYNAMIC PROFILE RATINGS FETCH
function fetchCodingProfileStats() {
    // Check if CONFIG exists, otherwise use fallback defaults
    const configObj = typeof CONFIG !== 'undefined' ? CONFIG : {
        usernames: { codeforces: "tielixir", leetcode: "yashbos5620x", codechef: "tielixir" },
        profileUrls: {
            codeforces: "https://codeforces.com/profile/tielixir",
            leetcode: "https://leetcode.com/u/yashbos5620x/",
            codechef: "https://www.codechef.com/users/tielixir"
        },
        fallbacks: {
            codeforces: { rating: 1600, rank: "specialist", solved: 0, totalProblems: 10000, maxRating: 4000 },
            leetcode: { solved: 350, rank: "120,400", totalQuestions: 3816 },
            codechef: { rating: 1720, stars: "3★", maxRating: 4000 }
        }
    };

    const cfUser = configObj.usernames.codeforces;
    const lcUser = configObj.usernames.leetcode;
    const ccUser = configObj.usernames.codechef;

    // Set link targets and text in Journal
    const cfLink = document.getElementById('journal-cf-link');
    const lcLink = document.getElementById('journal-lc-link');
    const ccLink = document.getElementById('journal-cc-link');

    if (cfLink) { cfLink.setAttribute('href', configObj.profileUrls.codeforces); cfLink.textContent = cfUser; }
    if (lcLink) { lcLink.setAttribute('href', configObj.profileUrls.leetcode); lcLink.textContent = lcUser; }
    if (ccLink) { ccLink.setAttribute('href', configObj.profileUrls.codechef); ccLink.textContent = ccUser; }

    // UI elements to update
    const cfRatingVal = document.getElementById('cf-rating-val');
    const lcSolvedVal = document.getElementById('lc-solved-val');
    const ccRatingVal = document.getElementById('cc-rating-val');
    
    const jcfRating = document.getElementById('journal-cf-rating');
    const jlcSolved = document.getElementById('journal-lc-solved');
    const jccRating = document.getElementById('journal-cc-rating');

    // 1. Codeforces API Calls
    fetch(`https://codeforces.com/api/user.info?handles=${cfUser}`)
        .then(res => res.json())
        .then(userData => {
            if (
                userData.status === "OK" &&
                userData.result &&
                userData.result.length > 0
            ) {
                const user = userData.result[0];
                const rating = user.rating || 0;
                const rank = user.rank || "";

                if (cfRatingVal) cfRatingVal.textContent = `${rating}`;
                if (jcfRating) jcfRating.textContent = `${rating} (${rank || 'unrated'})`;

                setProgressBar('cf-bar-inner', rating, configObj.fallbacks.codeforces.maxRating || 4000);

                const cfDetails = getCfDetails(rating, rank);
                drawStars('cf-stars', cfDetails.stars, 10, cfDetails.color);
            } else {
                useCodeforcesFallback();
            }
        })
        .catch(() => useCodeforcesFallback());

    // 2. LeetCode Stats API Call (CORS allowed proxy)
    fetch(`https://leetcode-stats-api.herokuapp.com/${lcUser}`)
        .then(res => res.json())
        .then(data => {
            if (data.status === "success") {
                const totalSolved = data.totalSolved || 0;
                const rank = data.ranking ? data.ranking.toLocaleString() : "...";
                const totalQuestions = data.totalQuestions || (data.totalEasy || 0) + (data.totalMedium || 0) + (data.totalHard || 0);
                if (lcSolvedVal) lcSolvedVal.textContent = `${totalSolved}`;
                if (jlcSolved) jlcSolved.textContent = `${totalSolved} (Rank: ${rank})`;
                setProgressBar('lc-bar-inner', totalSolved, totalQuestions);
                const lcDetails = getLcDetails(rank);
                drawStars('lc-stars', lcDetails.stars, 10, null);
            } else {
                useLeetCodeFallback();
            }
        })
        .catch(() => useLeetCodeFallback());

    // 3. CodeChef uses local fallback values to avoid unreliable third-party stats
    useCodeChefFallback();

    // Fallback bindings if API requests fail
    function useCodeforcesFallback() {
        const fallback = configObj.fallbacks.codeforces;
        if (cfRatingVal) cfRatingVal.textContent = `${fallback.rating}`;
        if (jcfRating) jcfRating.textContent = `${fallback.rating} (${fallback.rank || 'unrated'})`;
        
        const cfDetails = getCfDetails(fallback.rating, fallback.rank);
        setProgressBar('cf-bar-inner', fallback.rating, fallback.maxRating || 4000);
        drawStars('cf-stars', cfDetails.stars, 10, cfDetails.color);
    }

    function useLeetCodeFallback() {
        const fallback = configObj.fallbacks.leetcode;
        if (lcSolvedVal) lcSolvedVal.textContent = `${fallback.solved}`;
        if (jlcSolved) jlcSolved.textContent = `${fallback.solved} (Rank: ${fallback.rank})`;
        
        setProgressBar('lc-bar-inner', fallback.solved, fallback.totalQuestions || 3816);
        const lcDetails = getLcDetails(fallback.rank);
        drawStars('lc-stars', lcDetails.stars, 10, null);
    }

    function useCodeChefFallback() {
        const fallback = configObj.fallbacks.codechef;
        if (ccRatingVal) ccRatingVal.textContent = `${fallback.rating}`;
        if (jccRating) jccRating.textContent = `${fallback.rating} (${fallback.stars})`;
        
        setProgressBar('cc-bar-inner', fallback.rating, fallback.maxRating || 4000);
        const starCount = calculateCcStars(fallback.rating);
        drawStars('cc-stars', starCount, 7, null);
    }
}
