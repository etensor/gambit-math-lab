# <img src="./gambit.svg" width="38" height="38" align="absmiddle" alt=""> Gambit Math Lab

Rotate a vector until it lines up with its image. Then work out why it happens.

Explore advanced math with 24 lessons, 48 exercises, an interactive eigenvector plot and a LaTeX notebook. Everything runs in your browser. No account or API key required.

**[Download offline app](https://github.com/etensor/gambit-math-lab/releases/latest/download/gambit-math-lab.html)** &nbsp; · &nbsp; [Quick start](#quick-start) &nbsp; · &nbsp; [First steps](#first-steps) &nbsp; · &nbsp; [Development](#development) &nbsp; · &nbsp; [Report an issue](https://github.com/etensor/gambit-math-lab/issues)

![Eigenvalues and eigenvectors with the lesson navigator and rendered equations](docs/preview.png)

## Quick start

Save [gambit-math-lab.html](https://github.com/etensor/gambit-math-lab/releases/latest/download/gambit-math-lab.html) and open the file in a desktop browser. No installation required. Export a JSON backup before moving or replacing it.

### Run from source

Use Node.js 24.15+ (24.x) or 26 and npm.

```sh
git clone https://github.com/etensor/gambit-math-lab.git
cd gambit-math-lab
npm ci
npm run dev
```

Open [localhost:5173](http://localhost:5173). To return later, run `npm run dev` in the same folder.

## First steps

Open **Linear algebra** and choose **Try the interactive example**. Set the angle to 45°, then 135°. Both vectors stay on the same line. Why does the stretch change from four to two? Open the worked example to check your derivation.

- **Learn** — Press `/` to search by topic or lesson. Use the list under the active topic to jump between lessons.
- **Practice** — Answer a multiple-choice question, then write a proof or solve a second problem. Compare your written answer with the worked solution and rate it yourself.
- **Review** — Retry difficult exercises after one day and mastered ones after a week.
- **Notebook** — Bookmark lessons and write notes. Use `$x^2$` inline or `$$\sum_{i=1}^n i$$` on its own line.

**Queue** saves ideas for later. Use **+** next to Topics to create a study outline with your own reading, question and solution. A title alone creates a template.

## Keeping your work

Open the **settings gear** to export or restore your work as JSON. Progress lives in browser storage. Local files and localhost use separate storage, and some browsers restrict saving for local files. Export before moving the file, updating the app, changing browsers or clearing site data. Treat backups as private.

## Development

[curriculum.js](curriculum.js) contains the course. [model.js](model.js) handles progress, scheduling and backup validation. Keep topic IDs and lesson order stable when editing the course so existing notes stay attached. [experiment.js](experiment.js) implements the interactive example.

| Command | Result |
| --- | --- |
| `npm test` | Check curriculum, equations, scheduling, backup validation and a study session |
| `npm run build` | Generate the static app in `dist/` |
| `npm run offline` | Bundle a standalone `dist/offline/index.html` |
| `npm run screenshot` | Regenerate the preview in a clean Chromium profile. Set `CHROMIUM` to override the executable |

---

**More from Gambit** &nbsp; [Security Lab](https://github.com/etensor/gambit-security-lab) &nbsp; · &nbsp; [Engineer 2027](https://github.com/etensor/gambit-engineer-2027)
