**Summaries I created in various courses as a computer science student at the Technion**

🌐 Site: <https://avihayda.github.io/mySummaries/>

 - [Python Summary - סיכום שפת פייתון](https://github.com/AvihayDa/mySummaries/blob/main/_pdf/Python%20Summary%20-%2012.2026.pdf)

---

## Updating the site

The site is one static page (`index.html` + `assets/site.css` + `assets/summaries.js`), served by GitHub Pages from `main` / root. There is no build step. `.nojekyll` tells Pages to serve files as-is (so folders that start with `_`, like `_pdf/`, are published).

All content lives in the `COURSES` list at the top of **`assets/summaries.js`**:

```js
{ number: "2340124", title: "מבוא לתכנות מערכות (מת״מ)", booklets: [
  { title, description, pdf, cover, status: "available" | "soon", pages, size, updated: "YYYY-MM-DD" }
]}
```

### Publishing a booklet that is marked "soon" (e.g. C++)
1. Put the PDF in `_pdf/` (e.g. `_pdf/CPP Summary.pdf`).
2. Add its cover: render page 1 to `assets/covers/cpp.webp` (about 640 px wide), e.g.
   `pdftoppm -f 1 -l 1 -scale-to-x 640 -scale-to-y -1 -png "_pdf/CPP Summary.pdf" cover` and convert to WebP.
3. In its entry set `pdf`, `cover`, `status: "available"`, `pages`, `size` and `updated`.
4. Commit and push. The site updates within a minute or two.

### Updating an existing PDF
Replace the file **with the same name** (links printed in old copies keep working), then update `pages`, `size` and `updated`.

### Adding a course
Add another object to `COURSES` with its own `booklets` list. It appears as a new section in the same style.

Only PDFs and site assets are published here, never LaTeX sources or fonts.
