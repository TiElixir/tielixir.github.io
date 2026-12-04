const ABOUT = {
    school: "IIEST Shibpur (2025-2029)",
    degree: "B.Tech Computer Science and Engineering",
    intro: "Computer Science student focusing on full-stack development, ML operations, data engineering, and secure system architectures."
};

const projectsData = [
    { title: "Deepfake Detection", reward: "15,000g", repo: "deepfake-detection", tech: ["Python", "PyTorch", "FastAPI"],
      desc: "Real-time voice deepfake detection framework powered by PyTorch models and served using FastAPI backends." },
    { title: "GameTheory PD", reward: "12,000g", repo: "GameTheory-pd", tech: ["Python", "PyTorch", "ML"],
      desc: "Iterated Prisoner's Dilemma simulator testing 19 custom game theoretic strategies and trained via a PyTorch reinforcement learning AI." },
    { title: "Attend Ease", reward: "18,000g", repo: "attend-ease", tech: ["FastAPI", "Next.js", "Firebase", "React"],
      desc: "Full-stack attendance tracker dashboard with secure sign-in, database management, and Google OAuth authorization." },
    { title: "Panch Vani", reward: "20,000g", repo: "panch-vani", tech: ["FastAPI", "React", "Firebase", "Tailwind CSS"],
      desc: "Privacy-first double-blind voting system, preventing malicious coordinate compromises and validating ballot privacy." },
    { title: "Lyrnios AI", reward: "15,000g", repo: "lyrnios.ai", tech: ["Next.js", "React", "Node.js", "Express.js"],
      desc: "AI-powered learning pipeline web application to structure, catalog, and generate dynamic workflows." },
    { title: "MineAFKjs", reward: "8,000g", repo: "MineAFKjs", tech: ["Node.js", "JavaScript"],
      desc: "Node.js automation and script parsing bot for Minecraft server interactions, mimicking standard keyboard and mouse clicks." },
    { title: "File Organizer", reward: "5,000g", repo: "Python-File-Organizer", tech: ["Python"],
      desc: "Rule-based file and directory automation utility written in Python to group assets by extension and name hashes." }
];

const skillsData = [
    { name: "Python", level: 10, icon: "python", desc: "A sleek programming serpent. Vital for ML research and backend server systems." },
    { name: "JavaScript", level: 9, icon: "javascript", desc: "Cozy interactive scripting core. Animates menus and interfaces on the client side." },
    { name: "React", level: 9, icon: "react", desc: "A glowing blue crystal. Assembles interface elements recursively and dynamically." },
    { name: "Node.js", level: 8, icon: "nodejs", desc: "A fresh green sapling. Establishes robust, asynchronous server structures." },
    { name: "Express.js", level: 8, icon: "express", desc: "A rapid routing conduit. Fast HTTP pipelines for clean API distribution." },
    { name: "MongoDB", level: 8, icon: "mongodb", desc: "A dense earthen crystal. Stores collections of items safely across time." },
    { name: "Tailwind CSS", level: 9, icon: "tailwind", desc: "A woven fabric of utility classes. Speeds up style crafting." },
    { name: "PyTorch", level: 8, icon: "pytorch", desc: "A warm volcanic crystal. Ignites machine learning networks and models." },
    { name: "FastAPI", level: 8, icon: "fastapi", desc: "A glowing lightning elixir. Boosts API request speed tremendously." },
    { name: "Next.js", level: 8, icon: "nextjs", desc: "A shiny obsidian fragment. Enables server-side rendering for complex client farms." },
    { name: "Firebase", level: 8, icon: "firebase", desc: "A magic fire chalice. Synchronizes databases, logs, and OAuth tokens." }
];

const journalData = [
    { title: "Academic Log: IIEST Shibpur", paragraphs: [
        "B.Tech Computer Science and Engineering (2025-2029).",
        "Taking courses in Data Structures, Algorithms, Discrete Mathematics, and Computer Architecture. Actively expanding knowledge into server systems, databases, and secure programming practices.",
        "Currently researching and building solutions for voice privacy, deepfake defenses, and distributed authentication APIs." ] },
    { title: "Mining Log: Algorithms", paragraphs: [
        "Competitive programming and problem solving.",
        "Mining deep in the caverns of Codeforces and LeetCode, solving algorithmic challenges using Python and C++." ] },
    { title: "General Notes: Automation and ML", paragraphs: [
        "Fascinated by scripting tasks to save energy, just like sprinklers on a farm. Built Minecraft Node.js control bots (MineAFKjs) and file organizer tools.",
        "Experimenting with AI workflows (lyrnios.ai), PyTorch reinforcement learning simulations (GameTheory-pd), and Next.js full-stack systems." ] }
];

const villagersData = {
    rowan: { name: "Rowan", role: "Keeper of the code", face: "assets/art/face-rowan.png",
        line: "You can look through the code repositories over on GitHub. Try not to break anything.",
        action: "Visit GitHub", url: () => CONFIG.profileUrls.github },
    marigold: { name: "Marigold", role: "Town messenger", face: "assets/art/face-marigold.png",
        line: "Hi! There's always news from the B.Tech cohort. Let's connect on LinkedIn!",
        action: "Connect on LinkedIn", url: () => CONFIG.profileUrls.linkedin },
    mailbox: { name: "Farm Mailbox", role: "Email", face: null,
        line: "You've got mail! Send inquiries straight to my inbox.",
        action: "Write a letter", url: () => `mailto:${CONFIG.email}` }
};
