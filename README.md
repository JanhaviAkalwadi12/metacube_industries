# Metacube Industries Pvt. Ltd. - Corporate Website

Static frontend (HTML/CSS/vanilla JS) in `public/`, served by a lightweight Flask app (`api/index.py`) on Vercel.

## Run locally
```
python -m venv .venv
.venv\Scripts\activate          # Windows   (macOS/Linux: source .venv/bin/activate)
pip install -r requirements.txt
python api/index.py            # http://localhost:5000
```

## Deploy
```
npm i -g vercel
vercel --prod
```

## Contact form
`POST /api/contact` validates input. With no configuration, enquiries are written to the server log. To email them set:
`SMTP_HOST`, `SMTP_PORT` (587), `SMTP_USER`, `SMTP_PASSWORD`, `SMTP_FROM`, `CONTACT_TO_EMAIL`.

## Before launch
- Fill the three contact placeholders in `public/index.html`.
- Replace the generated images in `public/images/` with real Metacube photographs (same filenames).

## Photography
Gallery, capability, process and experience photos are free-to-use Pexels images (https://www.pexels.com/license/), loaded from the Pexels CDN with a local fallback image if a request fails. To host them yourself, run once with internet access:
```
python tools/fetch_photos.py
```
This saves them to `public/assets/photos/` and rewrites `index.html` to use the local copies. Main photo IDs (pexels.com/photo/ID): 40760513, 16045267, 7254467, 29988966, 39839892, 15947586, 31349535, 36003970, 38804512, 37602851, 37561815, 30279323, 29224625, 34938429, 6615190, 36522023, 32845661, 32200451, 36003972, 38804515.
Replace stock photos with Metacube's own plant photography when available.
