# Ganesh Deore — Professional Portfolio Website

A premium, dark-themed personal portfolio built with **semantic HTML5, CSS3, and Vanilla JavaScript** — zero frameworks, zero unnecessary dependencies, responsive across desktop, tablet, and mobile, and ready for GitHub Pages deployment.

## Project Structure

```text
ganesh-portfolio/
├── index.html
├── css/
│   ├── style.css         # Design system, layout, components, modals
│   ├── animations.css    # Ambient orbs, grid shift, geometric drift, reveals
│   └── responsive.css    # Breakpoints for laptop, tablet, and mobile
├── js/
│   ├── config.js         # Centralized personal details, links & placeholders
│   ├── projects.js       # Project cards, category filtering, SVG previews & modals
│   ├── animations.js     # Particle network canvas, scroll spy & reveals
│   └── main.js           # Dynamic rendering, resume handling, contact form
├── assets/
│   ├── images/           # favicon.svg (add profile.jpg + projects/*.png here)
│   ├── icons/
│   ├── certificates/     # Drop verified certificate PDFs/images here
│   └── documents/        # Drop Ganesh_Deore_Resume.pdf & paper PDF here
├── README.md
└── .gitignore
```

## Updating Your Personal Details (Single Source of Truth)

All editable personal fields live inside **`js/config.js`** and **`js/projects.js`**:

1. **Profile Photograph**: Place your headshot at `assets/images/profile.jpg` and set `profile.photoAvailable = true` in `js/config.js`.
2. **Resume PDF**: Place your resume at `assets/documents/Ganesh_Deore_Resume.pdf` and set `resume.available = true` in `js/config.js`.
3. **Contact Info & Socials**: Fill in `contact.email`, `contact.phone`, `contact.linkedin`, and `contact.formspreeEndpoint` (create a free Formspree form and paste the endpoint URL) inside `js/config.js`.
4. **Frido Product Management Internship**: Update `experience[0]` duration, location, verified responsibilities, and outcomes, then set `verified: true`.
5. **Projects & Screenshots**: Drop real screenshots into `assets/images/projects/` and set `screenshotPath` in `js/projects.js`. Add verified GitHub links for Banking Analytics, DrishtiX / FaceAttend, and CareerConnect once confirmed.
6. **Research Paper (ICITCBT'26, Paper ID 307)**: Fill in the exact title, authors, abstract, publication date, DOI URL (when available), and optional PDF path in `js/config.js`.
7. **Certifications**: Replace the placeholder entries inside `certifications` in `js/config.js`, set `verified: true`, and place matching files inside `assets/certificates/`.
8. **Achievements & Education**: Fill in exact competition names/dates, IEEE/Corporate Outreach roles, and verified CGPA in `js/config.js`.

## Running Locally

Using Python:

```bash
python -m http.server 5500
```

Then open `http://localhost:5500`.

## Live Deployment (GitHub Pages)

Repository: `https://github.com/Deore-Ganesh/Ganesh-Portfolio`  
Live URL (after enabling Pages): **`https://deore-ganesh.github.io/Ganesh-Portfolio/`**

### Push Updates

```bash
git add .
git commit -m "Update portfolio"
git push
```

### Enable GitHub Pages (One-Time)
1. Open `https://github.com/Deore-Ganesh/Ganesh-Portfolio/settings/pages`
2. Under **Build and deployment**, select **Deploy from a branch**
3. Choose branch **`main`** and folder **`/ (root)`**, then click **Save**

GitHub Pages automatically publishes updates within 1–2 minutes.
