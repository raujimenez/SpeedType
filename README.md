# SpeedType
a react implementation of a typeracer, with privacy in mind. No tracking!

# Don't care and just want to try it out
https://raujimenez.github.io/SpeedType/

# Background 
A toy project to give my brother some ideas for his AP Computer Science class.

# Getting Started
Built with [Vite](https://vitejs.dev/) and React 18.

```
npm install
npm start      # dev server at http://localhost:5173/SpeedType/
npm run build  # production build into build/
npm run deploy # build and publish build/ to gh-pages
```

Words come from `random-word-api.herokuapp.com`; if that request fails the game
falls back to a bundled word list (`src/helpers/fallbackWords.js`).
