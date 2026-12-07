# Nə Edək? — build and publish guide

The project is already on GitHub (oruczada/baku-plans), and every change builds automatically.

## 1. Test on your phone (free)
1. Open the **Actions** tab of the repository and the latest **Build Android app** run.
2. Under **Artifacts**, download **needek-test-apk**, unzip it and install `app-debug.apk` on your Android phone (allow "install unknown apps").

## 2. Check the places list (important)
Open `www/js/places.js` (or ask Claude). It's a **draft** made from web research. Remove places that have closed or aren't good, and add your favourites. Your local knowledge is what makes the app worth using.

## 3. Add the signing key to GitHub (for the Play Store version)
Done on 7 December 2026: the upload key `needek-upload-key.jks` and `SIGNING-KEY-SECRETS.txt` were made then and sent to the owner (never put them in the repository). The 4 secrets were taken from that file and add the 4 secrets in **Settings → Secrets and variables → Actions**. Run the workflow again and download **needek-play-store-aab**. That's the file you upload to Google Play.

## 3b. Turn on the in-app map (free Google key)
1. Go to console.cloud.google.com and create a project (e.g. "Ne Edek").
2. **APIs & Services → Library**, search **Maps Embed API**, click **Enable** (Google may ask you to set up billing; the Embed API itself is free).
3. **APIs & Services → Credentials → Create credentials → API key**. Open the new key → **API restrictions → Restrict key → Maps Embed API** → Save.
4. Copy the key. In GitHub: **Settings → Secrets and variables → Actions → New repository secret**, name `MAPS_EMBED_KEY`, paste the key.
5. Run **Actions → Build Android app → Run workflow**. Places now show a map inside the app. Without the key, the app falls back to opening Google Maps.

## 4. Google Play developer account
Use the same account as Liftmark: one $25 account covers all your apps.

## 5. Privacy policy link
Replace `YOUR-EMAIL@example.com` in `docs/privacy-policy.html`, then turn on **Settings → Pages → Deploy from branch → main → /docs**. Your link will be `https://oruczada.github.io/baku-plans/privacy-policy.html`.

## 6. Create the app in Play Console
Name, descriptions, graphics and form answers are all in `store/listing.md`. Add the Azerbaijani translation of the listing too.

## 7. Closed test → production
New personal accounts need a closed test with at least 12 testers for 14 days before applying for production. Then upload the latest `.aab` to Production.

App ID: `com.needek.app`. This becomes permanent after the first upload.
