# Kabankalan Catholic College Inc. Landing Page

A responsive institutional landing page for **Kabankalan Catholic College Inc.**, developed by **Charise Dee Arcanio**.

## Design Direction

The page uses an editorial academic style with:

- Burgundy, warm ivory, soft beige, and dark charcoal palette
- Large serif headings
- Burgundy hero section
- Cream content backgrounds
- Asymmetrical image and text sections
- Magazine-style news layout
- Elegant academic program cards
- Professional multi-column footer

## Official Information Used

- **School name:** Kabankalan Catholic College Inc.
- **Address:** Guanzon St., Brgy. 1, Kabankalan City, Negros Occidental
- **Phone:** +63 34 471 2574
- **Official Facebook Page name:** Kabankalan Catholic College Inc.

The map uses publicly listed coordinates for the college: `9.997119, 122.814903`.

## Website Sections

- Navigation bar with smooth-scroll links
- Burgundy hero section
- About the College
- Academic Programs
- Admissions
- Campus Life gallery
- News and Announcements
- Contact section with map
- Multi-column footer

## Important Content Notes

- Academic programs are presented as **example programs** until current availability is verified with the institution.
- Admission requirements, deadlines, and enrollment schedules are not invented. Applicants should confirm them with the college.
- News entries are clearly marked as **demonstration content**.
- Campus and news images are representative images for layout demonstration and should be replaced with official KCC photos when available.
- The contact form is a **demonstration form** and is not connected to a backend.

## Technologies

- HTML5
- CSS3
- Bootstrap 5
- JavaScript
- Bootstrap Icons
- Google Fonts
- Responsive layout
- OpenStreetMap embed

## Folder Structure

```text
arcanio-project-2/
├── index.html
├── README.md
├── robots.txt
├── .htaccess
├── css/
│   └── style.css
├── js/
│   └── script.js
└── assets/
    ├── logo.png
    └── images/
        ├── about-students.jpg
        ├── campus-activity.jpg
        ├── campus-classroom.jpg
        ├── campus-graduation.jpg
        ├── campus-grounds.jpg
        ├── campus-group-study.jpg
        ├── campus-library.jpg
        ├── hero-campus.jpg
        └── news-feature.jpg
```

## Run Locally

### Option 1: Open directly

Open `index.html` in a modern web browser.

### Option 2: XAMPP

1. Place the project folder inside `C:\xampp\htdocs\`.
2. Start Apache in the XAMPP Control Panel.
3. Open:

```text
http://localhost/Arcanio-project-2/
```

### Option 3: Live Server

Use a local development server such as VS Code Live Server and open `index.html`.

## GitHub Pages

The project is ready for GitHub Pages deployment because it uses relative asset paths.

1. Push the repository to GitHub.
2. In the repository settings, enable GitHub Pages.
3. Select the `master` or `main` branch and the `/` root folder.
4. The site will be available at:

```text
https://<username>.github.io/arcanio-project-2/
```

## Accessibility and Performance Notes

- Semantic landmarks and skip link are included.
- Navigation exposes `aria-current="location"` for the active section.
- Images include descriptive alternative text, intrinsic dimensions, and lazy loading where appropriate.
- The contact form uses native validation and an `aria-live` status region for demonstration feedback.
- `prefers-reduced-motion` is respected for reveal animations.
- A print stylesheet hides interactive chrome for cleaner printed output.

## Verification

Before publishing, verify:

- Desktop, tablet, and mobile layouts
- Navigation links and smooth scrolling
- Contact form demo message
- Image loading from `assets/images/`
- Map iframe loading
- Official school information accuracy
