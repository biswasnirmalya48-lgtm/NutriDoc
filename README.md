# NutriDoc

**Live app:** https://nutridoc-nu.vercel.app

NutriDoc is a simple health helper that runs in the browser and works well on phones. It does two main jobs:

1. **Food check** — Scan or search a packaged food item. NutriDoc reads the nutrition and gives it a simple score with easy reasons and better choices.
2. **Report check** — Upload or scan a medical report or prescription. NutriDoc explains it in plain language.

NutriDoc does not replace a doctor. It only helps you understand health information more easily.

---

## Live links

- **Use the app:** https://nutridoc-nu.vercel.app
- **Source code:** https://github.com/biswasnirmalya48-lgtm/NutriDoc

---

## What you can do

- **Sign in with Google** or continue as a guest.
- **Scan food with your camera**, enter a barcode, search by name, or use demo mode.
- **Get a food score** with simple labels such as sugar, salt, fat, protein, and fibre.
- **See key flags and better swaps** to help you choose a healthier option.
- **Upload a medical report or prescription** and read a simple summary.
- **Save your scan history** on your device.
- **Set your profile**: age group, language, health conditions, and allergies.
- **Use English, Hindi, or Bengali** in the app.
- **Use it like an app** on your phone with the installable web app (PWA) setup.

---

## How to use

1. Open https://nutridoc-nu.vercel.app.
2. Sign in with Google, or tap **Continue as guest**.
3. On the home screen, choose **Food scan** or **Report scan**.
4. For food:
   - Point your camera at the package, or enter the barcode.
   - Or type the product name and brand.
   - Review the result, score, and better choices.
5. For a report:
   - Upload a photo or file of the report or prescription.
   - Read the simple explanation.
6. Check **History** to see your past scans.
7. Open **Profile** to change your language, health details, or sign out.

---

## Google sign-in note

Google sign-in uses Firebase Authentication. The live domain must be allowed in Firebase before Google login works on it.

If Google login shows an "unauthorized domain" message, the project owner must do this:

1. Open the [Firebase Console](https://console.firebase.google.com/).
2. Select the NutriDoc Firebase project.
3. Go to **Authentication** → **Settings** → **Authorized domains**.
4. Add `nutridoc-nu.vercel.app`.
5. Save, then try Google sign-in again.

Guest mode works without Google sign-in.

---

## Tech stack

- **Frontend:** React, TypeScript, Vite, Tailwind CSS
- **Backend:** Express API (runs as a Vercel serverless function)
- **Sign-in and user profiles:** Firebase Authentication and Firestore
- **AI:** Groq API and Google Gemini API
- **Food data and barcode lookup:** Open Food Facts
- **Hosting:** Vercel

The frontend and the API run from the same project. The browser calls routes under `/api/*`, and Vercel sends them to the Express app.

---

## API routes

| Route | What it does |
| --- | --- |
| `POST /api/food-analysis` | Builds a simple food analysis and score from product and nutrition data. |
| `POST /api/report-analysis` | Turns report or prescription text into a simple explanation. |
| `POST /api/barcode-lookup` | Looks up a food product by barcode using Open Food Facts. |
| `POST /api/recognize-product` | Finds product details from a name, brand, or image. |
| `POST /api/ocr-scan` | Reads text from a report or package image with Gemini. |

---

## Run locally

You need Node.js and npm.

```bash
npm install
npm run dev
```

Open the local URL shown in the terminal. Camera access works on `localhost` or on HTTPS.

### Build and type check

```bash
npm run lint
npm run build
```

### Preview the production build

```bash
npm run preview
```

---

## Environment variables

Create a local `.env` file. You can start from `.env.example`.

| Name | Needed for | Notes |
| --- | --- | --- |
| `GROQ_API_KEY` | Food and report text analysis | Set this on the server. Do not put it in the browser. |
| `GEMINI_API_KEY` | Image text reading (OCR) | Needed for camera and image scanning. |
| `APP_URL` | App URL for links and callbacks | Use `https://nutridoc-nu.vercel.app` in production. |

On Vercel, add these keys in **Project Settings** → **Environment Variables**, then deploy again.

---

## Deploy to Vercel

1. Push the code to GitHub.
2. Open [Vercel](https://vercel.com/) and import the GitHub repository.
3. Use the default settings:
   - Build command: `npm run build`
   - Output folder: `dist`
4. Add the environment variables above.
5. Deploy.
6. Add the new production domain to Firebase **Authorized domains** if Google sign-in is needed.

The API is served by `api/index.ts`. It imports the Express app from `server.ts`. On Vercel, `server.ts` does not start its own HTTP listener because `api/index.ts` handles that job.

---

## Project layout

```text
api/                    Vercel serverless entry
src/                    Frontend React app
  components/           Screens and UI parts
    Auth/               Google login and auth modal
    FoodScanner/        Camera, edit, and result screens
    ReportSimplifier/   Report upload and result screens
    History/            Past scans
    Profile/            User settings
  utils/                Scoring and helper logic
  firebase.ts           Firebase app, auth, and Firestore sync
server.ts               Express API and local dev server
firebase-applet-config.json  Firebase project settings
firestore.rules         Firestore security rules
vercel.json             API rewrites and single-page app routing
```

---

## Data and privacy

- Your profile, history, and guest status are stored in your browser with `localStorage`.
- If you sign in with Google, your basic profile (name, email, photo URL) is saved to Firebase Firestore under your user ID.
- Your scan data is sent to the server to create analysis results.
- This app is for awareness and education. Always talk to a doctor or a qualified health worker for medical advice.

## License

MIT License. Copyright (c) 2026 Nirmalya Biswas. See [LICENSE](LICENSE) for the full text.
