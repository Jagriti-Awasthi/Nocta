# Nocta

A frontend catalogue for discovering movies, series and anime. It includes 18 fictional titles, sample ratings and AI-generated artwork.

## Run

Extract the entire folder. Open index.html in Chrome or Edge, or open this folder in VS Code and use Live Server on index.html. No package installation or build command is required. For static hosting, publish the folder containing index.html.

## Project layout

- index.html contains the layout and dialog.
- src/main.js handles routing, search, genre filters, rating sorting, pagination, modal details and watchlists.
- src/catalog.js holds the title information. Array indices match the poster filenames.
- src/auth.js derives salted password hashes for demo accounts.
- src/icons.js and src/style.css provide icons and responsive styling.
- images/ contains 18 posters and three banners.
- 404.html is the standalone error page.

## Testing

On Discover, page 2 shows six titles. Filter by Sci-Fi and sort by descending rating to see Orbit Nine first. Bookmark it, create a demo account and check My watchlist. Remove the title and verify the empty state. Append #missing to the URL for the error view.

Accounts and watchlists use browser storage with an in-memory fallback if unavailable. Use a dummy password. Local file storage depends on browser settings. Use localhost or HTTPS for consistent account testing. No server authentication or cross-device sync is included.
