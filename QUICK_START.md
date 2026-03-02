# ⚡ QUICK START - 5 Minute Deploy

Copy & paste commands to go live immediately!

## Step 1: Push to GitHub (2 min)

```bash
# Replace YOUR-USERNAME with your GitHub username
git remote add origin https://github.com/YOUR-USERNAME/samblans-website.git
git branch -M main
git push -u origin main
```

✅ Code is now on GitHub!

---

## Step 2: Deploy to Cloudflare (3 min)

1. Go to: https://pages.cloudflare.com
2. Click: **"Create a project"**
3. Select: **"Connect to Git"**
4. Choose: Your **samblans-website** repository
5. Build settings:
   - Build command: `npm run build`
   - Build output directory: `dist`
6. Click: **"Save and Deploy"**

✅ Site is now LIVE! 🎉

---

## Your Live URLs

After deployment, Cloudflare gives you:

- **Automatic URL**: `samblans-website.pages.dev`
- **Custom domain** (optional): `samblans.com`

Share this URL! Your DJ booking site is live!

---

## Next: Customize

While it's deploying, customize these:

### 1. Update DJ Photo
Edit `src/components/Hero.tsx` line 42:
```tsx
// Add your DJ photo here (1920x1920px)
<img src="/dj-photo.jpg" alt="DJ Samblans" />
```

### 2. Add Contact Info
Edit `src/components/Contact.tsx` to update:
- Instagram handle
- Email address
- Booking agent contact

### 3. Connect SoundCloud
Edit `src/components/SoundCloud.tsx` to add:
```tsx
<iframe 
  src="https://w.soundcloud.com/player/?url=YOUR_SOUNDCLOUD_URL"
/>
```

### 4. Update Gig Dates
Edit `src/components/GigCalendar.tsx` to add real dates:
```tsx
{
  date: new Date(today.getTime() + 7 * 24 * 60 * 60 * 1000),
  venue: 'Your Club Name',
  city: 'Amsterdam',
}
```

---

## Deploy Changes

After customizing:

```bash
git add .
git commit -m "Update DJ info and customize site"
git push
```

✅ Changes auto-deploy in 2-3 minutes!

---

## Full Documentation

- 📖 **README.md** - Features & how it works
- 📖 **PROJECT_SUMMARY.md** - Complete overview
- 📖 **DEPLOYMENT_GUIDE.md** - Detailed setup
- 📖 **GITHUB_SETUP.md** - GitHub help

---

## Common Questions

**Q: Is it secure?**
A: Yes! Cloudflare provides HTTPS, SSL, and DDoS protection by default.

**Q: Can I change colors?**
A: Yes! Edit `tailwind.config.js` to customize neon cyan colors.

**Q: How do I accept bookings?**
A: Form logs to console by default. Enable email with Formspree (free) or Cloudflare Workers.

**Q: What's the cost?**
A: FREE! Cloudflare Pages has no hosting charges.

**Q: Can I add a custom domain?**
A: Yes! In Cloudflare Pages settings → Custom domains. Update your domain's DNS nameservers to Cloudflare.

---

## You're Done! 🎧

Your dark techno DJ booking website is now live!

**Share your URL**: 
```
https://samblans-website.pages.dev
```

**Or with custom domain:**
```
https://samblans.com
```

---

Need more detailed help? See:
- `DEPLOYMENT_GUIDE.md` - Complete walkthrough
- `GITHUB_SETUP.md` - GitHub instructions
- `README.md` - Full feature documentation

**Questions? Issues? Check the docs or Cloudflare support!**

---

**Built with ⚡ React + Vite + Tailwind + Cloudflare Pages**
