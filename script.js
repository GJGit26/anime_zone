const params = new URLSearchParams(window.location.search);
const animeKey = params.get("anime");

fetch("data.json")
  .then((res) => res.json())
  .then((data) => {
    const anime = data[animeKey];
    if (!anime) return;

    document.getElementById("title").textContent = anime.title;
    document.getElementById("desc").textContent = anime.description;
    document.getElementById("rating").textContent = anime.rating;
    document.getElementById("episodes").textContent = anime.episodes;
    document.getElementById("genre").textContent = anime.genre;

    document.querySelectorAll("#poster").forEach((img) => {
      img.src = anime.image;
    });

    // 🔥 Season configuration
    const seasons = [
      {
        btn: "downloadBtn1",
        link: anime.season1downloadLinks,
        label: "Season 1",
      },
      {
        btn: "downloadBtn2",
        link: anime.season2downloadLinks,
        label: "Season 2",
      },
      {
        btn: "downloadBtn3",
        link: anime.season3downloadLinks,
        label: "Season 3",
      },
      {
        btn: "downloadBtn4",
        link: anime.season4downloadLinks,
        label: "Season 4",
      },
    ];

    seasons.forEach((season) => {
      const button = document.getElementById(season.btn);
      if (!button) return;

      if (season.link) {
        button.addEventListener("click", () => {
          window.open(season.link, "_blank");
        });
      } else {
        button.disabled = true;
        button.textContent = `${season.label} Not Available`;
        button.classList.add("opacity-50", "cursor-not-allowed");
      }
    });
  });
