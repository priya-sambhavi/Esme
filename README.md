# Meera Jewels — Website

A static jewelry catalog website with a Netlify CMS admin panel for inventory management.

---

## Project Structure

```
meera-jewels/
├── index.html          Homepage
├── catalog.html        Full product catalog with search & filters
├── css/
│   └── style.css       All styles (mobile-first)
├── js/
│   ├── products.js     Product data, loading, card rendering
│   ├── cart.js         Cart logic & WhatsApp order generation
│   └── catalog.js      Catalog page: filters, search, grid
├── data/
│   └── products.json   CMS-managed product catalog (edit via admin panel)
├── images/
│   └── uploads/        Product photos/videos uploaded via admin panel
├── admin/
│   ├── index.html      Decap CMS entry point
│   └── config.yml      CMS field configuration
├── netlify.toml        Netlify build & header config
└── README.md
```

---

## Deploy to Netlify (Step by Step)

### Step 1 — Push to GitHub

1. Create a new repository on GitHub (github.com → New repository)
2. Upload all these files to the repository (or use git push)

### Step 2 — Connect to Netlify

1. Go to [netlify.com](https://netlify.com) and sign up / log in (free account)
2. Click **"Add new site"** → **"Import an existing project"**
3. Choose **GitHub** and select your repository
4. Build settings:
   - **Build command:** *(leave blank)*
   - **Publish directory:** `.`
5. Click **"Deploy site"**

Your site will be live at a URL like `https://random-name.netlify.app`

### Step 3 — Enable Netlify Identity (for CMS login)

1. In your Netlify dashboard, go to **Site configuration → Identity**
2. Click **"Enable Identity"**
3. Under **Registration**, set to **"Invite only"** (so only you can log in)
4. Scroll down to **Services → Git Gateway** and click **"Enable Git Gateway"**

### Step 4 — Invite yourself as admin

1. Still in Identity settings, click **"Invite users"**
2. Enter your email address and send the invite
3. Check your email and click the invite link to set your password

### Step 5 — Log in to the Admin Panel

1. Visit `https://your-site.netlify.app/admin/`
2. Log in with the email & password you just set
3. You'll see the **Product Catalog** — add, edit, or delete products here
4. Click **Publish** after making changes — the site updates automatically within 1–2 minutes

---

## Before Going Live — Replace Placeholders

### 1. WhatsApp Number

Open `js/cart.js` and find line ~8:

```js
const WHATSAPP_NUMBER = '91XXXXXXXXXX';
```

Replace `XXXXXXXXXX` with the 10-digit mobile number (keep the `91` country code):

```js
const WHATSAPP_NUMBER = '919876543210';
```

Also update the WhatsApp links in `index.html` (search for `91XXXXXXXXXX` — there are 2 occurrences).

### 2. Product Photos

In the admin panel, edit each product and upload real product photos.
- Square photos (1:1 ratio) look best
- JPG or WebP recommended
- Under 1 MB per image for fast loading

### 3. Site Name & Domain

- In Netlify dashboard → **Site configuration → General**, rename the site
- You can also add a custom domain (e.g. `meerajewels.in`) under **Domain management**

---

## Using the Admin Panel

The admin panel at `/admin/` lets you manage the product catalog without any coding:

| Field | What to enter |
|---|---|
| **Product ID** | A short unique code like `p016`. Don't change after setting. |
| **Product Name** | e.g. "Kundan Jhumka Set" |
| **Category** | Pick from the dropdown |
| **Price (₹)** | Numbers only, e.g. `1299` |
| **Product Photo** | Upload from your phone or computer |
| **Short Video** | Optional. Upload MP4 under 15 seconds |
| **Dimensions** | e.g. "5 cm drop, 2.5 cm diameter" |
| **Materials** | e.g. "Gold-plated brass, Kundan stones" |
| **Stock Status** | Available or Sold Out |

After editing, click **Save** then **Publish** at the top of the page.

---

## Local Development

Since this is a plain static site, you can preview it locally with any simple server:

```bash
# Option 1: Python (usually pre-installed on Mac)
python3 -m http.server 8000
# Open http://localhost:8000

# Option 2: Node (if installed)
npx serve .
# Open http://localhost:3000
```

> **Note:** Opening `index.html` directly as a file (`file://...`) will work for the visual design but product loading may not work due to browser fetch restrictions on `file://` URLs. Use a local server for full testing.

---

## Customisation

### Change the WhatsApp message format
Edit the `whatsappURL()` method in `js/cart.js`.

### Add a new product category
1. Add an entry to the `CATEGORIES` array in `js/products.js`
2. Add the same option to `admin/config.yml` under the category field options

### Change colors / fonts
All design tokens are CSS variables at the top of `css/style.css` under `:root { ... }`.
Key variables:
- `--primary` — deep purple (nav, headings, buttons)
- `--accent` — rose gold (highlights, prices)
- `--accent-2` — deep magenta (badges, totals)

---

## Tech Stack

- **Frontend:** Pure HTML5, CSS3, vanilla JavaScript — no frameworks, no build step
- **CMS:** [Decap CMS](https://decapcms.org) (formerly Netlify CMS) — writes directly to your GitHub repo
- **Hosting:** [Netlify](https://netlify.com) — free tier, auto-deploys on every change
- **Auth:** Netlify Identity — password-protected admin panel
