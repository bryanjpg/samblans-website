# GitHub Setup - DJ Samblans Website

## Step-by-Step GitHub Deployment

### Prerequisites

- GitHub account (free at github.com)
- Git installed on your computer
- This project folder

### Setup Instructions

#### 1. Create GitHub Repository

1. Go to https://github.com/new
2. Fill in:
   - **Repository name**: `samblans-website`
   - **Description**: `Dark Techno DJ Booking Website`
   - **Visibility**: Public (or Private if preferred)
   - Leave other settings as default
3. Click **"Create repository"**

#### 2. Connect Local Repository to GitHub

Copy the HTTPS URL from your new GitHub repo (looks like: `https://github.com/YOUR-USERNAME/samblans-website.git`)

Then run these commands:

```bash
cd samblans-website

# Add GitHub as remote
git remote add origin https://github.com/YOUR-USERNAME/samblans-website.git

# Rename branch to main (optional but recommended)
git branch -M main

# Push all commits to GitHub
git push -u origin main
```

You should see:
```
Enumerating objects: 30, done.
...
To https://github.com/YOUR-USERNAME/samblans-website.git
 * [new branch]      main -> main
Branch 'main' set up to track remote branch 'main' from 'origin'.
```

✅ **Your code is now on GitHub!**

### Verify on GitHub

1. Go to your repository: `https://github.com/YOUR-USERNAME/samblans-website`
2. You should see:
   - All project files
   - Commit history (2+ commits)
   - README.md displayed
   - Green "Code" button

## Next: Deploy to Cloudflare Pages

See `DEPLOYMENT_GUIDE.md` for Cloudflare Pages setup!

Quick summary:
1. Go to https://pages.cloudflare.com
2. Click "Create a project"
3. Select your GitHub repository
4. Configure build:
   - Build command: `npm run build`
   - Build output: `dist`
5. Deploy!

---

**That's it! Your website is now:**
- ✅ Version controlled on GitHub
- ✅ Auto-deploying to Cloudflare Pages
- ✅ Live on the internet
- ✅ Updated on every push

## Making Changes

After deployment, to update your site:

```bash
# Make changes to files
# Edit src/components/Hero.tsx, etc.

# Stage changes
git add .

# Commit with message
git commit -m "Update DJ bio"

# Push to GitHub (auto-deploys!)
git push
```

Cloudflare will automatically rebuild and deploy within 2-3 minutes! 🚀

## Useful Git Commands

```bash
# Check status
git status

# View commit history
git log --oneline

# Undo changes (before commit)
git checkout -- filename

# Undo last commit
git reset --soft HEAD~1

# View what changed
git diff
```

## Troubleshooting

### "fatal: No commits yet"

You're in a new directory. Run:
```bash
git init
git add .
git commit -m "Initial commit"
# Then follow GitHub setup steps above
```

### "fatal: origin already exists"

Run:
```bash
git remote remove origin
# Then follow GitHub setup steps above
```

### Connection refused / Not authenticated

Make sure you:
1. Have SSH key set up OR
2. Use HTTPS URL (this guide uses HTTPS)
3. Have GitHub CLI installed (optional)

---

**Questions?** Check GitHub's official guide:
https://docs.github.com/en/get-started/importing-your-projects-to-github

Once pushed, you're ready for Cloudflare Pages deployment! 🎧
