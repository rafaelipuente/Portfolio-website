# Rafael Puente Portfolio Website

Single-page personal portfolio for Rafael Puente, Computer Science graduate from Portland State University.

## Project overview

This website highlights:

- About section with professional summary
- Previous Work section with experience, skills, and coursework
- Projects section with real project cards and screenshot carousel
- Contact section with validation and accessible form feedback
- Theme toggle, smooth scrolling, active navigation state, and live GitHub API integration

## Tech stack

- HTML5
- CSS3 (custom styles)
- JavaScript (ES6+)
- Bootstrap 5

## How to run locally

1. Clone this repository.
2. Open `index.html` directly in a browser, or serve with a static server.
3. Optional static server example:

```bash
python3 -m http.server 8080
```

Then visit `http://localhost:8080`.

## Deployment

This site is intended to be deployed with GitHub Pages.

- Repository URL: `https://github.com/rafaelipuente/Portfolio-website`
- Deployed URL: `https://rafaelipuente.github.io/Portfolio-website/` (set in GitHub Pages Settings > Pages > Deploy from `main`)

## Features implemented

- Sticky navigation with active section highlighting
- Light/dark mode toggle with persisted preference
- Responsive project cards and image carousel
- Contact form with real-time client-side validation
- Live fetch of public repositories from GitHub API
- Accessibility-focused structure and labels

## Outside sources and references

- [Bootstrap 5 documentation](https://getbootstrap.com/docs/5.3/getting-started/introduction/)
- [MDN Web Docs](https://developer.mozilla.org/)
- [GitHub REST API docs](https://docs.github.com/en/rest/repos/repos#list-repositories-for-a-user)
- [Pa11y accessibility testing](https://pa11y.org/)

All project-specific content, layout decisions, and custom styling were authored for this assignment.
