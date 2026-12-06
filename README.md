# Musaddiq Mubin Boat: Portfolio

Source code for my personal portfolio website. I am a third-year B.E. Computer Science (AI & ML) student at Gharda Institute of Technology, Lavel, building AI-powered applications and web projects and learning DevOps and cloud.

**Live site:** https://musaddiqboat.netlify.app/

---

## What the site contains

- About, education, skills and tech stack
- **Projects**, each with a thumbnail and a written case study
- Certifications and achievements, with images of the certificates
- Resume preview and PDF download
- Contact and social links

## Projects and case studies

Each case study explains the problem, what was built, the tech used, the results where there are real numbers, and the limitations.

| Project | Case study |
|---|---|
| Silent Dropout Predictor | [projects/silent-dropout-predictor.html](projects/silent-dropout-predictor.html) |
| Urban Flood Intelligence (PS08) | [projects/urban-flood-intelligence.html](projects/urban-flood-intelligence.html) |
| Frappes Culture Digital Menu | [projects/frappes-culture.html](projects/frappes-culture.html) |
| Rumasa Culture | [projects/rumasa-culture.html](projects/rumasa-culture.html) |
| House Price Prediction | [projects/house-price-prediction.html](projects/house-price-prediction.html) |
| Amazon Review Sentiment Analysis | [projects/amazon-review-sentiment-analysis.html](projects/amazon-review-sentiment-analysis.html) |

Sales Data Analysis is listed on the home page and links to its GitHub repository.

## Features

- Responsive layout for desktop and mobile
- Dark, minimal theme
- Cursor-following snake animation (turned off on touch devices and for visitors who prefer reduced motion)
- Scroll-reveal animations
- Project case study pages that share one stylesheet
- Certificate thumbnails that open the full image

## Tech stack

- HTML5, CSS3 and vanilla JavaScript, with no framework and no build step
- Hosted on Netlify
- Git and GitHub

## Run locally

```bash
git clone https://github.com/musaddiq786/portfolio.git
cd portfolio
```

Open `index.html` in a browser. No install is needed.

## Project structure

```
portfolio/
├── index.html                  Home page
├── style.css                   Styles for all pages
├── script.js                   Navigation, reveal animations, snake
├── Musaddiq_Mubin_Resume_v2.pdf
├── certificates/               Certificate images
└── projects/
    ├── *.html                  One case study page per project
    └── thumbs/                 Project thumbnail images
```

## Adding a new project

1. Copy an existing page in `projects/` and fill in the sections from the project's repository.
2. Add a thumbnail (about 1000 px wide, under 150 KB) to `projects/thumbs/`.
3. Add a card to the projects grid in `index.html` and link it to the new page.

## Connect

- LinkedIn: https://www.linkedin.com/in/musaddiq-boat-a38b49375/
- GitHub: https://github.com/musaddiq786

## License

The code in this repository is released under the MIT License. Project names, images and certificates belong to their respective owners.
