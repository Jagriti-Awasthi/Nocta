# Nocta

Nocta is a responsive frontend catalogue for discovering movies, series and anime. The project uses 18 fictional titles, sample ratings and AI-generated artwork.

## Features
- Movie, series and anime browsing
- Search, genre filtering and rating-based sorting
- Title details modal
- Demo login and sign-up
- Personal watchlist with add/remove actions
- Client-side pagination
- Responsive layout and custom 404 page

## Technology stack
HTML5, CSS3, vanilla JavaScript and browser storage. No framework, backend, API key or build step is required.

## Project structure
```text
Nocta/
├── index.html
├── 404.html
├── README.md
├── images/       # 18 posters and 3 banners
└── src/
    ├── main.js    # Routing and UI interactions
    ├── auth.js    # Demo account handling
    ├── catalog.js # Sample title data
    ├── icons.js   # UI icons
    └── style.css  # Responsive styling
```

## Getting started
Once the source files are uploaded, clone the repository:
```bash
git clone https://github.com/Jagriti-Awasthi/Nocta.git
cd Nocta
```
Open `index.html` in Chrome or Edge, or use the VS Code Live Server extension. No npm install is needed. For static hosting, publish the directory containing `index.html`.

## Usage and testing
1. Browse Discover and navigate to page 2 to see six titles.
2. Filter by Sci-Fi and sort by descending rating; Orbit Nine should appear first.
3. Open a title to view its details.
4. Create a demo account using a dummy password, bookmark a title and check My watchlist.
5. Remove the title and verify the empty state.
6. Append `#missing` to the URL to test the error view.

## Limitations
Accounts and watchlists use browser storage with an in-memory fallback. Password hashes are salted for the demo, but this is not production authentication. Use localhost or HTTPS for consistent account testing. There is no server authentication or cross-device sync.

## Future enhancements
Real catalogue API integration, backend authentication, cross-device watchlist synchronization and additional accessibility testing.

## Author
Jagriti Awasthi — [GitHub](https://github.com/Jagriti-Awasthi)
