# Muminatou Barrow: portfolio website

A single-page portfolio built with Next.js and TypeScript. All the words on the site live in the `data/` folder, so you can update it without touching the page code.

---

## 1. One-time setup

1. **Install Node.js** (the "LTS" version, 20.9 or newer) from https://nodejs.org
2. Open a terminal and check it worked:
   ```
   node -v
   ```
   You should see a version number such as `v22.x.x`.
3. **Unzip** `mumi-portfolio.zip`. You'll get a folder called `mumi-portfolio`.
4. Open **VS Code** → **File → Open Folder** → choose `mumi-portfolio`.
5. Open VS Code's terminal: **Terminal → New Terminal**.

## 2. Run the site on your computer

In the VS Code terminal:

```
npm install
npm run dev
```

- `npm install` downloads everything the project needs. Run it once (it takes a minute).
- `npm run dev` starts the site. Open http://localhost:3000 in your browser.
- Leave the terminal running while you work. The page refreshes each time you save a file.
- Press `Ctrl + C` in the terminal to stop it.

---

## 3. Add your photo, CV and links

**Photo**
1. Put your picture in `public/images/` (for example `profile.jpg`).
2. Open `data/site.ts` and change `photo: ''` to `photo: '/images/profile.jpg'`.

**CV**
1. Rename your PDF to `Muminatou-Barrow-CV.pdf`.
2. Put it directly inside the `public/` folder (next to the `images` folder).
3. The "Download CV" button now works. If you'd rather keep a different file name, change `cvFile` in `data/site.ts` to match.

**LinkedIn and GitHub**
Open `data/site.ts` and paste your full addresses between the quotes:
```
linkedin: 'https://www.linkedin.com/in/your-name',
github: 'https://github.com/your-username',
```
Until you do, the site shows "link coming soon" instead of a broken link.

---

## 4. What each file does

| File or folder | What it does |
| --- | --- |
| `package.json` | Lists the tools the project needs and the commands (`npm run dev`). |
| `tsconfig.json` | Settings for TypeScript. You won't need to change it. |
| `app/layout.tsx` | The outer shell of the page and the browser tab title. |
| `app/page.tsx` | The page itself: a list of the sections in order. |
| `app/globals.css` | All the colours, fonts, spacing and the gradients. |
| `components/` | One small file per section (Hero, About, Experience and so on). |
| `data/` | **Your content.** This is the folder you'll edit most. |
| `public/` | Files served as they are: your photo (in `images/`) and your CV. |

### The `data/` folder

| File | What to edit |
| --- | --- |
| `site.ts` | Name, headline, intro, photo, CV file name, LinkedIn and GitHub links. |
| `experience.ts` | Your roles. You can add `period` and `details` to any role. |
| `cybersecurity.ts` | Courses and their status, plus your areas of interest. |
| `projects.ts` | Project cards and the filters. |
| `skills.ts` | Skill groups. |
| `education.ts` | Education and professional development. |
| `activities.ts` | Leadership roles and achievements. |
| `types.ts` | The three status labels. You won't need to change it. |

---

## 5. Common updates

**Finish a course.** In `data/cybersecurity.ts`, change `status: 'in-progress'` to `status: 'completed'`. The badge and the progress bar update by themselves.

**Add a new course.** Copy one `{ ... }` block in `courses`, paste it below, and edit the text.

**Add or finish a project.** In `data/projects.ts`, copy a block, edit it and set the `status`. When it's done, set `status: 'completed'`, list the tools and add a link:
```
tools: ['Excel'],
status: 'completed',
link: 'https://github.com/your-username/your-repo',
linkLabel: 'View on GitHub',
```
Only mark something `completed` once the work is finished and you can show it.

**Add details to a role.** In `data/experience.ts`, add lines like these to any role:
```
period: 'October 2025 – Present',
details: ['One thing you did', 'Another thing you did'],
```

**Add a skill.** In `data/skills.ts`, add `{ name: 'New skill' }` to a group. Add `note: 'learning'` to show a small tag.

Be careful to keep the commas and quote marks. If the page breaks, check the file you just edited.

---

## 6. Change the look

- Colours: the top of `app/globals.css` (the `:root` block).
- Gradients: there are three small ones, defined at the top of the same file. To remove a gradient, replace its value with a plain colour such as `var(--bg)`.
- Font: set in the `body` rule (Arial).

---

## 7. Put it online (free)

1. Create a free account at https://github.com and upload this project as a new repository (in VS Code: Source Control → Publish to GitHub).
2. Create a free account at https://vercel.com and sign in with GitHub.
3. Click **Add New → Project**, choose your repository, and click **Deploy**.
4. Every time you push a change to GitHub, Vercel updates your live site.

---

## 8. If something goes wrong

- **`npm` is not recognised:** Node.js isn't installed, or you need to restart VS Code after installing it.
- **Port 3000 is in use:** another site is already running. Stop it with `Ctrl + C`, or open the address the terminal prints.
- **Red error screen after an edit:** read the file name and line number in the message. It's usually a missing comma, quote or bracket in the file you just changed.
- **Photo or CV not showing:** check the file name matches exactly (including capital letters) and that it's in the right folder.
