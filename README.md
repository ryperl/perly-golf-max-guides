# Perly Golf Max guides

Short walkthroughs for golfers using [Perly Golf Max](https://github.com/ryperl/perlygolfmax).

**Open the site: <https://ryperl.github.io/perly-golf-max-guides/>**

The app itself is at <https://dev.perlygolf.com>. Every page links to it from the top navigation.

| Guide | Folder |
| --- | --- |
| Set up a Quick round (slides) | `quick-start/` |
| Add the app to your phone | `home-screen/` |
| One page per game, plus full handicap or strokes off low | `games/` |
| Dots specials presets and game templates | `presets/` |

## Add a guide

There is no build step. GitHub Pages serves the `main` branch as it is.

1. Make a folder named for the guide, with an `index.html` inside. Copy
   `home-screen/index.html` for a page or `quick-start/index.html` for slides.
2. Link to it from `index.html`. Add it to the top navigation on each page if it
   belongs there.
3. To link to one slide, add its id: `quick-start/#/teams`. To open the game
   finder on a game: `quick-start/?game=Wolf#/games`.
4. After changing `assets/site.css` or `assets/menu.js`, raise the `?v=` number
   on its links in every page so phones load the new copy.

## Rules

- This repository is public. Use made-up golfers, courses and scores only. Never
  add real names, handicaps, emails or trip details.
- Check that steps match the app before publishing.

## Credits

Slides use [reveal.js](https://revealjs.com) (MIT). The typeface is Plus Jakarta
Sans (SIL Open Font License, see `assets/jakarta-LICENSE.txt`).
