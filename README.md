# erhanozturkdev.github.io

Personal portfolio, in the design phase. The repository currently holds three homepage concepts to compare, not a finished site.

| Route | Concept | Idea |
| --- | --- | --- |
| `/` | Review sheet | Links to the three concepts |
| `/concept-a` | Showcase | One project per screen, screenshot first |
| `/concept-b` | Journal | Large type, a full project index in the first screen, one article per main project |
| `/concept-c` | Split view | Text on the left, a stage with the matching screenshot on the right |

## Run it

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # type check, then static output in dist/
```

## Where things are

- `src/data/content.ts`: all text. Project facts come from the public repositories; missing information starts with "Placeholder".
- `src/pages/concept-*.astro`: one self-contained page per concept.
- `src/components/SiteNav.astro`: navigation shared by all three.
- `src/components/PreviewBar.astro`: the "Compare" switcher. Remove it once a direction is chosen.
- `src/assets/projects`: LexiTrack and VoxNote images come from their repositories. WazuhInsight was run locally with invented sample alerts. MonoRanger is its own simulated scene.
- `src/assets/scenes`: two original 3D renders of a desk, with those screenshots on the screens.

## Palette

`#101114` background, `#292B30` surfaces, `#B69A69` accents, `#E6E3DC` text.
