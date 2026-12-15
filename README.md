# THE FINAL CUT — v21 / Editable source code

This is Version 20 with a new direct contact panel for email and phone, copy buttons and optional WhatsApp. The cinematic Google Form treatment is retained. Six main scenes remain, with the 3D desktop lens, 2D mobile layout and other interactive features retained. Navigation, scroll poses and the 72-second timeline are updated. The code is plain HTML, CSS and JavaScript; no npm install or build step is required.

## 1. Open the site

1. Extract the **entire** ZIP, keeping the folder structure intact.
2. Open the extracted folder in VS Code (File > Open Folder).
3. Open `index.html` with Live Server, or open it directly in Chrome. Live Server is recommended for development.
4. Save changes with Command + S and refresh if needed.

## 2. Edit your personal details and videos (start here)

Open `js/config.js`. All five projects, the showreel and public contact links are grouped at the top of this file.

```js
email: 'your-public-email@example.com',
phone: '+91-XXXXXXXXXX',
whatsappEnabled: false, // set true if the number accepts WhatsApp
instagram: 'https://www.instagram.com/YOUR_USERNAME/',
linkedin: 'https://www.linkedin.com/in/YOUR_USERNAME/',
```

The public contact details are already configured in this release. The panel appears above either the embedded Google Form or the fallback form. Email opens a mail app; Phone opens a dialer; Copy copies the displayed detail. Set `whatsappEnabled: true` only if you want WhatsApp enquiries on that number. Leave a value empty to hide it.

For a project, edit the values after the colons, leaving quotes and commas in place. Example (replace with your own file ID and thumbnail name):

```js
thumbnail: 'assets/amazon.webp',
video: 'https://drive.google.com/file/d/YOUR_FILE_ID/view?usp=sharing'
```

Copy your actual thumbnail into `assets/` first. Google Drive: Share > General access > Anyone with the link > Viewer for public viewing. Only share work you have permission to publish. The website automatically converts the share link to a preview URL and offers a fallback Drive link. Actual playback depends on access, browser restrictions and Drive processing. YouTube **embed** URLs and direct MP4 URLs or relative paths such as `assets/video.mp4` are also accepted.

For a showreel, use `showreel.video`. Empty links display the local preview placeholder; empty thumbnails display generated art. The project title, category and description are also editable here. To add a project, duplicate an existing object, separate objects with commas, and change the static `archive-count` in `index.html` to match the new total. Keep at least one project. The decorative artwork cycles through its original five designs.

## 3. Where to edit everything else

| Change | File | Search for |
|---|---|---|
| Hero headline / introduction | `index.html` | `01 INTRODUCTION` |
| Biography | `index.html` | `03 ABOUT ME` |
| Navigation labels | `index.html` | `NAVIGATION:` |
| Google Form URL / height / theme | `js/config.js` | `GOOGLE FORM` |
| Local fallback form labels / options | `index.html` | `LOCAL PROJECT ENQUIRY` |
| Main palette | `css/styles.css` | `EDITORIAL PALETTE` |
| Mobile layout (no 3D) | `css/styles.css` | `MOBILE-FIRST FLAT` |
| Project gallery and player | `js/main.js` | `Update the active project` / `Google Drive` |
| 3D lens and motion | `js/main.js` | `3D lens scene` |
| Shutter animation speed | `js/main.js` | `Transition timing` |
| Editing process and software | `js/creative-labs.js` | `EDIT HERE` |
| Opening animation | `js/opening.js` | `CINEMATIC OPENING` |
| Sound effects | `js/sound.js` | `SOUND DESIGN` |
| Custom cursor | `js/cursor.js` | `CAMERA-FOCUS CURSOR` |
| Hidden commentary | `js/easter-egg.js` | `EDIT HERE` |

The CSS keeps the original cascade order; later rules can override earlier ones. The palette variables control many colours, but some animation and artwork colours are specified separately. Do not change section IDs without also updating navigation, timeline and scroll poses. The creative lab and toolkit arrays match the buttons and initial text in `index.html`.

## 4. Logos

- `assets/logo-full.webp` — original embedded opening/end-credit artwork, extracted without changing image bytes.
- `assets/logo-nav.webp` — original embedded navigation artwork.
- `assets/favicon.svg` — browser tab icon.
- `assets/original-logo.webp` — original uploaded logo for your records.

Replace files with the same names, or change their paths in `index.html`. The full and nav variants are separate; replacing the original-logo file alone does not alter the live site.

## 5. Contact and publishing

### Connect your Google Form

1. Create a form at https://forms.google.com with the questions you need (name, email, project type, budget, deadline and project details).
2. Publish it and allow your intended responders to access it. For a public portfolio, avoid sign-in requirements if possible.
3. Copy the full responder link or the `src` URL from the Embed HTML option. If you have a short `forms.gle` link, open it and copy the full URL from the address bar.
4. In `js/config.js`, paste that URL between the quotes of `googleFormUrl`. Example format (replace YOUR_FORM_ID):

```js
googleFormUrl: 'https://docs.google.com/forms/d/e/YOUR_FORM_ID/viewform',
googleFormHeight: 850,
googleFormTheme: 'cinematic', // or 'original'
```

5. Save and refresh. The embedded form replaces the local brief automatically. Adjust the height if needed; the form can also scroll internally. A direct link is provided beneath the frame if embedding fails.
6. In Google Forms, use Responses to see submissions or link a Google Sheet. Customize the form's own theme and confirmation message there; website CSS cannot individually style content inside Google's iframe. Test with a signed-out browser before publishing.

### Match the gold-and-black website theme

- The default `googleFormTheme: 'cinematic'` setting visually inverts the embedded form, making white cards dark and dark text light. It does not modify Google Forms or its submission behavior.
- In the Google Forms editor, select the theme palette, set a custom theme colour of `#0A4AB1` (blue), and choose a light background. When displayed with the cinematic filter, the blue becomes the website's signature gold `#F5B54E`. Google may generate other shades automatically, so not every colour will match exactly.
- Use a text-only form or test images carefully: the filter also inverts images, logos and validation colours. The **Original colours** toggle restores the unmodified form without refreshing it or clearing typed answers. Alternatively, set `googleFormTheme: 'original'` for the default light appearance. The open-in-new-tab link always opens the original Google Form.
- If exact field-by-field styling is essential, use a custom form and a supported submission backend instead of an iframe.

When the Google Form URL is empty or invalid, the original local form remains. Without an email in `js/config.js`, the fallback form copies or saves enquiries on the visitor's device. With an email, it opens a prefilled draft in their email app. This is not a server-based form and does not send mail automatically. Your project videos, thumbnails and Google Form URL are still empty; email and phone are configured. Upload all files/folders together to a static web host when ready. Do not publish this README if you wish to keep the hidden feature secret.

## 6. Owner-only Easter egg

Type AS within 1.5 seconds outside form inputs, or activate the closing logo three times (less than 850 ms apart). Escape closes the secret scene. Sound is muted by default and can be enabled with the speaker toggle. The mobile layout keeps the 3D stage hidden.

## 7. Verification

The Google Form requires your own published responder URL. Test actual submissions and access in a signed-out browser. Actual Drive streaming requires your own public video links.

## 8. Updating an existing copy

This release starts from the original v20 ZIP, not your locally edited copy. Preserve your own media assets, form URL and existing config values. Copy your existing project, form and social settings into the new config.js, keeping the new `phone` and `whatsappEnabled` settings. The changed files are index.html, css/styles.css, js/main.js, js/config.js and README.md.
