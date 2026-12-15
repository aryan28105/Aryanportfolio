/* ========================================================================
   START HERE — YOUR PORTFOLIO SETTINGS (EDIT THIS FILE FIRST)
   ========================================================================
   1. Fill in email, phone, instagram and linkedin with your PUBLIC contact details.
   2. For each video, paste your Google Drive share link between the quotes.
      Example: 'https://drive.google.com/file/d/YOUR_FILE_ID/view?usp=sharing'
      Drive sharing must allow your intended viewers; for a public portfolio,
      choose Anyone with the link > Viewer. Only share authorised footage.
      You can also use a YouTube EMBED URL or assets/video.mp4.
   3. Thumbnail: use 'assets/amazon.webp' after placing the file in assets/.
      Empty thumbnail = abstract artwork. Empty video = local preview placeholder.
   4. Edit title, category and description freely. art is fallback poster text;
      \n represents a new line. background is a CSS gradient; color is its accent.
   5. To add a project, duplicate a project object, keeping commas between objects.
      Update the static archive-count label in index.html to reflect the new total.
      The project selector and preview counter are generated automatically.
   Do not delete brackets or property names. Keep quote marks around text.
   Changes take effect after saving and refreshing the browser.
   ======================================================================== */
const portfolio = {
    // PUBLIC CONTACT DETAILS — displayed in the Contact section.
    email: 'aryanthesingh1010@gmail.com',
    phone: '+91-7905195509', // Include country code. Spaces and hyphens are OK.
    whatsappEnabled: true, // Set true only if this number accepts WhatsApp enquiries.
    instagram: '', // full profile URL
    linkedin: '', // full profile URL

    // GOOGLE FORM — CONTACT SECTION (EDIT HERE)
    // Open your published form, copy its responder URL or the iframe src from
    // Embed HTML. Paste the FULL docs.google.com/forms/.../viewform URL below.
    // Do not paste the whole iframe tag, the edit URL or a shortened forms.gle link.
    // Leave empty to keep the original local project brief form.
    googleFormUrl: 'https://docs.google.com/forms/d/e/1FAIpQLScfDYlzK7IOPEGmF4fAiFLLfgz9PahSUP2R8E-H-ikFqGxmjA/viewform?usp=publish-editor',
    googleFormHeight: 850, // iframe height in pixels; increase for a longer form
    // 'cinematic' = dark embed. 'original' = Google's unmodified colours.
    // For gold accents in cinematic mode, set the Google Form theme colour
    // to #0A4AB1 (blue). The inversion displays it as #F5B54E (gold).
    googleFormTheme: 'cinematic',

    // MAIN SHOWREEL: opens from the home section.
    showreel: {
        title: 'Showreel',
        category: 'Selected work',
        description: 'Play the last 15 sec',
        video: 'https://drive.google.com/file/d/1Uq7VZOjXBM_57MqApxNkOE2mn72goV2X/view?usp=sharing' // EDIT: paste the full Google Drive link here
    },
    // PROJECT ARCHIVE: one object per video, in the order shown on screen.
    projects: [
        {
            title: 'E-Summit',
            category: 'Event films',
            description: 'Campus event aftermovie and promotional editing.',
            art: 'E–\nSUMMIT',
            background: 'radial-gradient(ellipse at 30% 20%,#a75534,#39231f 50%,#151314)',
            color: '#ffd1a3',
            thumbnail: '', // EDIT: image path, e.g. assets/amazon.webp
            video: 'https://drive.google.com/file/d/1qQvK98Ml4yxPilJsfxTndJb5AjcfQudK/view?usp=sharing' // EDIT: paste this project's video link here
        },
        {
            title: 'Gyan Therapy',
            category: 'YouTube',
            description: 'Editing experience with Gyan Therapy.',
            art: 'GYAN\nTHERAPY',
            background: 'radial-gradient(ellipse at 70% 30%,#3659b1,#152645 55%,#10131b)',
            color: '#c6d7ff',
            thumbnail: 'https://drive.google.com/file/d/1NbPmqRyPFC5EZMzmJxX0a7UVpgtzMluw/view?usp=drive_link', // EDIT: image path, e.g. assets/amazon.webp
            video: '' // EDIT: paste this project's video link here
        },
        {
            title: 'Amazon',
            category: 'Brand work',
            description: 'A video editing project for Amazon.',
            art: 'AMAZON',
            background: 'radial-gradient(ellipse at 70% 20%,#977029,#42321c 45%,#17130d)',
            color: '#ffe6a5',
            thumbnail: 'https://drive.google.com/file/d/1MEryaCcYOZNxFeLPX9f3Ej9furxKIn_c/view?usp=drive_link', // EDIT: image path, e.g. assets/amazon.webp
            video: '' // EDIT: paste this project's video link here
        },
        {
            title: 'Tech Start',
            category: 'YouTube',
            description: 'Editing experience with Tech Start.',
            art: 'TECH\nSTART',
            background: 'radial-gradient(ellipse at 40% 40%,#347b6f,#183b39 45%,#10191b)',
            color: '#a9ffdf',
            thumbnail: 'https://drive.google.com/file/d/13SHH6XTEE80RsmRNROpxAt-iBiIL4F1E/view?usp=drive_link', // EDIT: image path, e.g. assets/amazon.webp
            video: '' // EDIT: paste this project's video link here
        },
        
    ]
};
