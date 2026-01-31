# Content guide: what to provide for a professional portfolio

Use this checklist so your site is **yours** and ready to share (e.g. on LinkedIn, resume, or when someone asks “where can I see your work?”).

---

## 1. Profile (one place to edit)

**File:** `src/data/profile.js`

| What to provide | Where it appears | Example |
|-----------------|-------------------|---------|
| **Name** | Hero, nav, page title | Already set to **Uyi Rex** |
| **Roles** (typing line) | Hero – cycles as “Developer”, “Designer”, etc. | `['Developer', 'Designer', 'Problem Solver']` – change to match you (e.g. Frontend Developer, Full‑stack) |
| **Short bio** | Hero – 1–2 sentences under the typing line | Your pitch: what you build, what you care about |
| **Email** | Contact section + mailto when form is submitted | Your real email so people can reach you |
| **Social links** | Hero – links under the bio | GitHub, LinkedIn, Twitter, etc. Edit `href` and add/remove entries |

---

## 2. Projects (your 4 personal projects)

**File:** `src/data/projects.js`

There are **4 project slots**. For each project, fill in:

| Field | What to provide |
|-------|------------------|
| **title** | Short name (e.g. “E‑commerce shop”, “Task app”) |
| **description** | 1–2 sentences: what it does, tech used, your role |
| **tags** | Technologies (e.g. `['React', 'Tailwind', 'Node.js']`) |
| **links** | At least one of: **Live** (deployed URL), **Code** (GitHub/repo URL). Use `type: 'live'` or `type: 'code'` so link labels are accessible. |
| **image** | Optional. Use `null` or put a screenshot in `public/projects/` and set e.g. `image: '/projects/screenshot-1.png'` |

**Example (one project):**

```js
{
  id: '1',
  title: 'Rex Shop',
  description: 'Full‑stack e‑commerce with cart, checkout, and admin. Built with React and Node.js.',
  tags: ['React', 'Node.js', 'Tailwind', 'MongoDB'],
  links: [
    { label: 'Live', href: 'https://rex-shop.netlify.app', type: 'live' },
    { label: 'Code', href: 'https://github.com/yourusername/rex-shop', type: 'code' },
  ],
  image: '/projects/rex-shop.png',  // put rex-shop.png in public/projects/
},
```

All project links open in a new tab and have accessible labels (e.g. “Open [Project] live site (opens in new tab)”).

---

## 3. Skills

**File:** `src/data/skills.js`

List skills with a **level 0–100** (used for the progress bars). Update labels and values to match what you want to show (e.g. JavaScript 90, React 85, Git 80).

---

## 4. Optional but recommended

| What | How |
|------|-----|
| **Favicon** | Replace `public/vite.svg` with your own icon (same filename or update the `<link rel="icon">` in `index.html`). |
| **Meta description** | In `index.html` add `<meta name="description" content="Uyi Rex – Developer portfolio" />` for SEO and link previews. |
| **Profile/hero image** | If you want a photo in the Hero, we can add a small “about” block that uses an image from `public/` (you’d add path in profile). |

---

## 5. After you fill the data

1. Run `npm run dev` and check every section (Hero, Projects, Skills, Contact).
2. Test the contact form: submit and confirm the mailto opens with **your** email.
3. Test all project links (Live and Code) and social links; they should open in a new tab and be readable by screen readers.
4. Deploy (e.g. Netlify/Vercel) and share the URL (e.g. `https://uyirex.dev` or `https://yourusername.netlify.app`).

---

## Quick reference: files to edit

| To change… | Edit this file |
|------------|----------------|
| Name, bio, email, social links, roles | `src/data/profile.js` |
| Your 4 projects | `src/data/projects.js` |
| Skills and levels | `src/data/skills.js` |
| Page title in browser tab | `index.html` (already “Uyi Rex \| Portfolio”) |

Once these are filled with your real info and project links, the site is **your** professional portfolio to refer people to.
