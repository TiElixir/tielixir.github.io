const CONFIG = {
    farmName: "Elixir Farm",
    owner: "Yashvardhan Rai",
    email: "yashv6407@gmail.com",
    // Coding usernames to fetch dynamically
    usernames: {
        codeforces: "tielixir",
        leetcode: "yashbos5620x",
        codechef: "tielixir",
        github: "TiElixir"
    },
    // Profile links to redirect users on click
    profileUrls: {
        github: "https://github.com/TiElixir",
        linkedin: "https://linkedin.com/in/yashvardhan-rai",
        codeforces: "https://codeforces.com/profile/tielixir",
        leetcode: "https://leetcode.com/u/yashbos5620x/",
        codechef: "https://www.codechef.com/users/tielixir"
    },
    // Saved metrics shown (and labelled as saved) if third-party APIs fail
    fallbacks: {
        codeforces: { rating: 1103, rank: "newbie" },
        leetcode: { solved: 60, rank: 120400 },
        codechef: { rating: 1301 }
    }
};
