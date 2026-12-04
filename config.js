const CONFIG = {
    // Coding usernames to fetch dynamically
    usernames: {
        codeforces: "tielixir",
        leetcode: "yashbos5620x",
        codechef: "tielixir"
    },
    // Profile links to redirect users on click
    profileUrls: {
        github: "https://github.com/TiElixir",
        codeforces: "https://codeforces.com/profile/tielixir",
        leetcode: "https://leetcode.com/u/yashbos5620x/",
        codechef: "https://www.codechef.com/users/tielixir"
    },
    // Fallback static metrics shown if third-party APIs fail or are rate-limited
    fallbacks: {
        codeforces: {
            rating: 1103,
            rank: "newbie",
            solved: 0,
            totalProblems: 10000,
            maxRating: 4000
        },
        leetcode: {
            solved: 60,
            rank: "120,400",
            totalQuestions: 3816
        },
        codechef: {
            rating: 1301,
            stars: "1★",
            maxRating: 4000
        },
        github: {
            username: "TiElixir"
        }
    }
};
