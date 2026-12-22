# Shop website

## Editing
Change `content.js` (on GitHub: open the file, click the pencil, then Commit changes).
Add photos via the `images` folder: Add file > Upload files.
The site updates a few minutes later. Double-click `index.html` to preview on your computer.
If products disappear after an edit, check for a missing quote or comma. GitHub's History lets you go back.

## Publish on GitHub Pages
1. Create a public repository and upload everything inside this folder (index.html at the top level).
2. Settings > Pages > Deploy from a branch > main, / (root).
3. In the same screen, enter your domain under Custom domain (e.g. www.yourshop.com) and save.

## Point the GoDaddy domain (DNS settings)
Remove any existing "parked" A record and domain forwarding, then add:

| Type  | Name | Value |
|-------|------|-------|
| A     | @    | 185.199.108.153 |
| A     | @    | 185.199.109.153 |
| A     | @    | 185.199.110.153 |
| A     | @    | 185.199.111.153 |
| CNAME | www  | YOUR-GITHUB-USERNAME.github.io |

DNS can take up to a day. Then tick "Enforce HTTPS" in Settings > Pages.
