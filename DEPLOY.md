# Deploy your portfolio

## 1. Push to GitHub

Your project is ready to be pushed to GitHub. Do this **first** so Netlify and Vercel can use the same repo.

### If you don’t have a GitHub repo yet

1. Go to [github.com](https://github.com) and sign in (or create an account).
2. Click **New** (or the **+** menu → **New repository**).
3. Name it (e.g. `personal-portfolio` or `uyirex-portfolio`).
4. Leave **Add a README** unchecked (you already have code).
5. Click **Create repository**.
6. In a terminal, open your project folder and run (replace `YOUR_USERNAME` and `YOUR_REPO` with your GitHub username and repo name):

```powershell
cd "C:\Users\Uyi Rex\Desktop\UYI REX\Personal portfolio"

git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO.git
git branch -M main
git push -u origin main
```

If GitHub asks for login, use a **Personal Access Token** as the password (Settings → Developer settings → Personal access tokens).

---

## 2. Deploy on Netlify

1. Go to [netlify.com](https://netlify.com) and sign in (e.g. with GitHub).
2. Click **Add new site** → **Import an existing project**.
3. Choose **GitHub** and pick your portfolio repo.
4. Netlify will read `netlify.toml` in your repo:
   - **Build command:** `npm run build`
   - **Publish directory:** `dist`
5. Click **Deploy site**. Your site will be at `https://something.netlify.app`. You can change the name in **Site settings** → **Domain management**.

---

## 3. Deploy on Vercel

1. Go to [vercel.com](https://vercel.com) and sign in (e.g. with GitHub).
2. Click **Add New** → **Project**.
3. Import your portfolio repo from GitHub.
4. Vercel will use `vercel.json` in your repo (build command, output folder, SPA redirects). Click **Deploy**.
5. Your site will be at `https://your-project.vercel.app`. You can add a custom domain in the project settings.

---

## 4. Run the app outside Cursor (on your PC)

### Option A: From File Explorer

1. Open **File Explorer** and go to:  
   `C:\Users\Uyi Rex\Desktop\UYI REX\Personal portfolio`
2. In the address bar, type `cmd` or `powershell` and press Enter so a terminal opens in that folder.
3. Run:
   ```powershell
   npm run dev
   ```
4. Open your browser and go to: **http://localhost:5173** (Vite shows this URL in the terminal).

### Option B: From PowerShell / Command Prompt

1. Open **PowerShell** or **Command Prompt** (Windows key, type “PowerShell” or “cmd”).
2. Go to the project folder:
   ```powershell
   cd "C:\Users\Uyi Rex\Desktop\UYI REX\Personal portfolio"
   ```
3. Run:
   ```powershell
   npm run dev
   ```
4. In the browser, open **http://localhost:5173**.

### To stop the dev server

Press **Ctrl + C** in the terminal.

### To open the live (deployed) app

After you deploy to Netlify or Vercel, open the URL they give you (e.g. `https://your-site.netlify.app` or `https://your-project.vercel.app`) in any browser—no Cursor or terminal needed.
