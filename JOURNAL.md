# Final Project Journal (CS 463/563)

This journal documents my code contributions, decisions, issues, and fixes while building this project.

## Links

- GitHub repository: `https://github.com/rafaelipuente/Portfolio-website`
- Deployed site: `https://rafaelipuente.github.io/Portfolio-website/`

## Session Log

### Session 1 - Project setup and structure

- Defined single-page architecture with semantic sections: About, Previous Work, Projects, Contact.
- Implemented sticky navbar and anchor-based navigation.
- Added initial custom stylesheet and Bootstrap base integration.

### Session 2 - Core styling and responsive layout

- Built dark theme visual language and spacing scale.
- Implemented responsive hero layout and section rhythm.
- Added reusable card and button styles for consistency.

### Session 3 - Interactivity and validation

- Added theme toggle with persisted state.
- Implemented smooth-scroll behavior and active nav highlighting.
- Added real-time form validation and status feedback.

### Session 4 - Project content and media

- Added real projects, links, and technology tags.
- Integrated carousel with project screenshots and caption overlays.
- Tuned image display and controls for improved readability.

### Session 5 - Accessibility and polish

- Audited accessibility and resolved contrast/focus issues.
- Improved button focus states and reduced-motion behavior.
- Updated semantic labels and alt text for images and controls.

### Session 6 - Documentation and deployment prep

- Wrote README with run steps, deployment info, and sources.
- Added this journal and a final submission checklist.
- Prepared repository for GitHub Pages deployment and final submission.

## Issues and resolutions

1. **Carousel images looked too zoomed in**  
   Resolved by switching to `object-fit: contain` and adding a framed background treatment.

2. **Navbar brand had low contrast in light mode**  
   Resolved by explicitly applying theme-aware text color in navbar brand styles.

3. **Need for stronger visual polish while staying minimal**  
   Resolved by adding subtle texture/background pattern and restrained glass-style button effects.

## Outside resources used

- Bootstrap docs for components and responsive behavior
- MDN docs for JavaScript APIs and accessibility patterns
- GitHub API docs for repository fetch logic
- Pa11y for automated accessibility checks

All borrowed references are documented in `README.md`.
