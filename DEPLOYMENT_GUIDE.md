# Deployment Guide - DJ Samblans Website

## Quick Deployment (5 minutes)

### Step 1: Create GitHub Repository

```bash
# Initialize git (already done)
git log --oneline  # Verify initial commit

# Create new repo on GitHub.com
# https://github.com/new
# Name: samblans-website
# Description: Dark Techno DJ Booking Website
# Public

# Add remote and push
git remote add origin https://github.com/YOUR_USERNAME/samblans-website.git
git branch -M main
git push -u origin main
```

### Step 2: Deploy to Cloudflare Pages

1. **Go to [Cloudflare Pages](https://pages.cloudflare.com/)**

2. **Click "Create a project" → "Connect to Git"**

3. **Select your GitHub account and repository**

4. **Build Settings:**
   - Framework preset: None (custom)
   - Build command: `npm run build`
   - Build output directory: `dist`
   - Root directory: `/` (default)

5. **Click "Save and Deploy"**

Cloudflare will automatically:
- Clone your repository
- Run `npm install`
- Run `npm run build`
- Deploy the `dist` folder
- Assign a unique URL (samblans-website.pages.dev)

### Step 3: Custom Domain (Optional)

1. **In Cloudflare Pages project settings:**
   - Click "Custom domains"
   - Add your domain (e.g., samblans.com)

2. **Update your domain's DNS:**
   - Log into your domain registrar
   - Point nameservers to Cloudflare:
     - `alice.ns.cloudflare.com`
     - `bob.ns.cloudflare.com`

3. **Verify in Cloudflare dashboard** - Usually takes 5-60 minutes

## Production Checklist

Before deploying, verify:

- [ ] DJ photos/images updated
- [ ] Contact email addresses correct
- [ ] SoundCloud/Instagram links added
- [ ] Booking form backend configured
- [ ] Google Analytics added (if needed)
- [ ] Meta tags and SEO info correct
- [ ] Custom domain ready

## Environment Variables

Add these in Cloudflare Pages project settings:

```
VITE_FORM_ENDPOINT=https://your-backend.com/api/booking
VITE_SITE_URL=https://samblans.com
```

Use in code:
```tsx
const endpoint = import.meta.env.VITE_FORM_ENDPOINT;
```

## Continuous Deployment

After initial setup, **every push to main branch** automatically:

1. ✅ Builds the project
2. ✅ Runs tests (if configured)
3. ✅ Deploys to Cloudflare Pages
4. ✅ Updates your live site

**No additional steps needed!**

## Rollback (If needed)

In Cloudflare Pages:
1. Go to "Deployments"
2. Find previous working version
3. Click "Rollback to this deployment"

## Monitoring & Analytics

### View Deployment Status

```bash
# Check git history
git log --oneline

# View build logs in Cloudflare Pages dashboard
```

### Monitor Performance

Cloudflare Pages includes:
- SSL/TLS encryption
- DDoS protection
- Global CDN (200+ edge locations)
- Performance analytics

## Troubleshooting

### Build Fails

Check Cloudflare Pages build logs:
1. Go to your project
2. Click "Deployments"
3. Select failed deployment
4. View build logs

Common issues:
- Missing dependencies: `npm install`
- TypeScript errors: `npm run build` locally first
- Environment variables not set

### Site Shows Blank

1. Check if `dist` folder contains files
2. Verify `npm run build` works locally
3. Clear Cloudflare cache (caching in project settings)

### Forms Not Working

1. Verify form backend is running
2. Check CORS settings if needed
3. Test locally with `npm run dev`

## Updates & Maintenance

### Update Dependencies

```bash
npm update
npm audit fix
git add -A
git commit -m "Dependencies updated"
git push  # Auto-deploys!
```

### Change Content

1. Edit any `.tsx` or `.css` file
2. Test locally: `npm run dev`
3. Push to GitHub: `git push`
4. Cloudflare auto-deploys (2-3 minutes)

## Need Help?

- **Cloudflare Docs**: https://developers.cloudflare.com/pages/
- **Vite Docs**: https://vitejs.dev/
- **React Docs**: https://react.dev/
- **Tailwind Docs**: https://tailwindcss.com/docs

---

**Your site is live! 🎧 Share the URL:**

After deployment, Cloudflare will give you a URL like:
```
https://samblans-website.pages.dev
https://samblans.com  (with custom domain)
```
