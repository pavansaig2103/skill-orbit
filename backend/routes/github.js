import express from "express";
import axios from "axios";

const router = express.Router();
const GITHUB_API = "https://api.github.com";

// Fetch GitHub profile
router.post("/analyze", async (req, res) => {
  const { username } = req.body;

  if (!username) {
    return res.status(400).json({ detail: "Username required" });
  }

  try {
    const userResponse = await axios.get(`${GITHUB_API}/users/${username}`);
    const reposResponse = await axios.get(
      `${GITHUB_API}/users/${username}/repos?sort=stars&per_page=10`
    );

    const profile = userResponse.data;
    const repos = reposResponse.data;

    // Get languages for each repo
    const reposWithLanguages = await Promise.all(
      repos.map(async (repo) => {
        try {
          const langResponse = await axios.get(
            `${GITHUB_API}/repos/${username}/${repo.name}/languages`
          );
          const languages = Object.keys(langResponse.data);
          return {
            name: repo.name,
            url: repo.html_url,
            description: repo.description,
            stars: repo.stargazers_count,
            forks: repo.forks_count,
            language: languages[0] || "Unknown",
            languages: languages,
          };
        } catch {
          return {
            name: repo.name,
            url: repo.html_url,
            description: repo.description,
            stars: repo.stargazers_count,
            forks: repo.forks_count,
            language: repo.language || "Unknown",
            languages: repo.language ? [repo.language] : [],
          };
        }
      })
    );

    // Calculate stats
    const totalRepos = profile.public_repos;
    const totalStars = repos.reduce((sum, r) => sum + r.stargazers_count, 0);
    const allLanguages = {};

    reposWithLanguages.forEach((repo) => {
      repo.languages.forEach((lang) => {
        allLanguages[lang] = (allLanguages[lang] || 0) + 1;
      });
    });

    const topLanguage = Object.keys(allLanguages).sort(
      (a, b) => allLanguages[b] - allLanguages[a]
    )[0];

    res.json({
      data: {
        profile: {
          name: profile.name || username,
          avatar: profile.avatar_url,
          bio: profile.bio,
          location: profile.location,
          followers: profile.followers,
          following: profile.following,
          publicRepos: profile.public_repos,
          url: profile.html_url,
        },
        stats: {
          total_repos: totalRepos,
          total_stars: totalStars,
          top_language: topLanguage,
          languages: allLanguages,
        },
        repositories: reposWithLanguages,
      },
    });
  } catch (error) {
    res.status(404).json({
      detail: error.response?.status === 404 ? "User not found" : "Failed to fetch GitHub data",
    });
  }
});

// Get profile without analysis
router.get("/:username", async (req, res) => {
  const { username } = req.params;

  try {
    const response = await axios.get(`${GITHUB_API}/users/${username}`);
    const data = response.data;

    res.json({
      data: {
        name: data.name || username,
        avatar: data.avatar_url,
        bio: data.bio,
        location: data.location,
        followers: data.followers,
        following: data.following,
        publicRepos: data.public_repos,
        url: data.html_url,
      },
    });
  } catch (error) {
    res.status(404).json({ detail: "User not found" });
  }
});

// Get repositories
router.get("/:username/repos", async (req, res) => {
  const { username } = req.params;

  try {
    const response = await axios.get(
      `${GITHUB_API}/users/${username}/repos?sort=stars&per_page=10`
    );

    const repos = response.data.map((repo) => ({
      name: repo.name,
      url: repo.html_url,
      description: repo.description,
      stars: repo.stargazers_count,
      forks: repo.forks_count,
      language: repo.language || "Unknown",
    }));

    res.json({ data: repos });
  } catch (error) {
    res.status(404).json({ detail: "Repositories not found" });
  }
});

// Get languages
router.get("/:username/languages", async (req, res) => {
  const { username } = req.params;

  try {
    const reposResponse = await axios.get(
      `${GITHUB_API}/users/${username}/repos?sort=stars&per_page=30`
    );

    const languages = {};

    await Promise.all(
      reposResponse.data.map(async (repo) => {
        try {
          const langResponse = await axios.get(
            `${GITHUB_API}/repos/${username}/${repo.name}/languages`
          );
          Object.keys(langResponse.data).forEach((lang) => {
            languages[lang] = (languages[lang] || 0) + 1;
          });
        } catch {}
      })
    );

    res.json({ data: languages });
  } catch (error) {
    res.status(404).json({ detail: "Failed to fetch languages" });
  }
});

export default router;
