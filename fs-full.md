# Project Structure

```
├── public
├── src
    ├── app
    │   ├── providers
    │   │   ├── user
    │   │   │   ├── UserContext.jsx
    │   │   │   ├── UserProvider.jsx
    │   │   │   └── useUserAuth.js
    │   │   ├── watchlist
    │   │   │   ├── useWatchlist.js
    │   │   │   ├── WatchlistContext.jsx
    │   │   │   └── WatchlistProvider.jsx
    │   │   └── index.js
    │   ├── routes
    │   │   ├── ErrorPage.jsx
    │   │   ├── HomePage.jsx
    │   │   ├── index.jsx
    │   │   ├── MovieDetails.jsx
    │   │   ├── SearchPage.jsx
    │   │   └── WatchList.jsx
    │   └── App.jsx
    ├── assets
    │   └── design
    │   │   ├── home.png
    │   │   ├── movie_details.png
    │   │   ├── search_filters.png
    │   │   └── watchlist.png
    ├── components
    │   ├── layouts
    │   │   └── AppLayout.jsx
    │   ├── AsideBar.jsx
    │   ├── Footer.jsx
    │   ├── MovieBanner.jsx
    │   ├── MovieCard.jsx
    │   ├── MovieSkeletonBanner.jsx
    │   ├── MovieSkeletonCard.jsx
    │   ├── NavBar.jsx
    │   └── SkeletonBlock.jsx
    ├── config
    │   ├── env.js
    │   └── routes.js
    ├── features
    │   ├── discover_movies
    │   │   ├── api
    │   │   │   └── discover_movies.js
    │   │   └── index.js
    │   ├── genres
    │   │   ├── api
    │   │   │   ├── genres.js
    │   │   │   └── mocke.js
    │   │   ├── json
    │   │   │   └── response.example.json
    │   │   └── index.js
    │   ├── top_rated_movies
    │   │   ├── api
    │   │   │   └── top_rated.js
    │   │   ├── json
    │   │   │   └── response.example.json
    │   │   └── index.js
    │   ├── trending_movies
    │   │   ├── api
    │   │   │   └── trending_movies.js
    │   │   ├── json
    │   │   │   └── response.example.json
    │   │   └── index.js
    │   ├── up_comming_movies
    │   │   ├── api
    │   │   │   └── upcomming_movies.js
    │   │   └── index.js
    │   └── index.js
    ├── lib
    │   └── axios.js
    ├── utils
    │   ├── date_formattor.js
    │   ├── image_path_connector.js
    │   ├── index.js
    │   └── string.js
    ├── index.css
    └── main.jsx
├── DESIGN.md
├── eslint.config.js
├── fs-full.md
├── h.html
├── index.html
├── package-lock.json
├── package.json
├── postcss.config.js
├── README.md
├── tailwind.config.js
└── vite.config.js
```
