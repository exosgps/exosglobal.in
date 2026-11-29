# Deploying `exosglobal.in` (EXOS GLOBAL PRIVATE LIMITED)

This folder (`D:\EXOS-GLOBAL\exosglobal.in\`) is a clean, enterprise static website matching the visual architecture of **`exosgps.com`** — intentionally built **without product photos and without price listings** so it serves as an authoritative corporate brand portal and technical datasheet ready for Amazon Brand Qualification review.

## Folder Contents
- `index.html` — Official EXOS GLOBAL corporate & engineering homepage featuring the Computing Hardware & Navigation divisions, original vector PCIe architecture schematic, mechanical footprint drawing, technical specifications matrix, 4-step deployment guide, and Bengaluru contact desk.
- `products/oculink-pcie-riser.html` — Dedicated technical product datasheet for `EXOS-25L29-T1` with interactive vector engineering blueprints (`Architecture`, `Dimensions`, `Power & Safety`), full specifications, compatibility checklist, and 5-piece bill of materials.
- `warranty.html` — Warranty, Replacement & Technical Support Policy.
- `privacy.html` — Privacy Policy for EXOS GLOBAL PRIVATE LIMITED.
- `styles.css` & `script.js` — Shared enterprise navy/white/slate design system matched directly to `exosgps.com`.
- `CNAME` — Pre-configured with `exosglobal.in` for GitHub Pages custom domain.
- `assets/brand/` — Official `exos-global-logo-dark.png`, `exos-global-logo-light.png`, and `favicon.png`.

## Deploy Live to `https://exosglobal.in` via GitHub Pages (Same Setup as `exosgps.com`)
Right now `exosglobal.in` DNS points to GoDaddy's default parked IP (`160.153.0.53`, returning HTTP 404). Pointing it to GitHub Pages takes ~3 minutes:

1. Create a public GitHub repository (e.g., `exosglobal-in`) and upload/push all files inside `D:\EXOS-GLOBAL\exosglobal.in\`.
2. In your GitHub repo, go to **Settings → Pages**:
   - **Source:** `Deploy from a branch` → Branch `main` / `/ (root)` → **Save**.
   - **Custom domain:** `exosglobal.in` (already set via `CNAME`) → enable **Enforce HTTPS**.
3. In your **GoDaddy DNS settings** for `exosglobal.in`:
   - Delete the parked `A` record pointing to `160.153.0.53`.
   - Add the **4 GitHub Pages `A` records** for `@` (the exact same IPs your `exosgps.com` already uses):
     - `185.199.108.153`
     - `185.199.109.153`
     - `185.199.110.153`
     - `185.199.111.153`
   - Add **1 `CNAME` record** for `www` pointing to `<your-github-username>.github.io`.
4. Wait 2–5 minutes for HTTPS SSL provisioning, verify `https://exosglobal.in` loads cleanly, and you can safely add `https://exosglobal.in` in Amazon Seller Central's Brand Website URL field!
