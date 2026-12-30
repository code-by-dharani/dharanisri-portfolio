# Dharanisri D. — Developer Portfolio

A static, zero-cost personal portfolio website built with **React**, **TypeScript**, **Vite**, **Tailwind CSS**, **Framer Motion**, and **Lucide React**, configured for automated deployment on **GitHub Pages** (`₹0` hosting cost).

- **GitHub Profile:** https://github.com/code-by-dharani
- **Repository:** `dharanisri-portfolio`
- **Expected Public URL:** https://code-by-dharani.github.io/dharanisri-portfolio/

---

## Project Structure

All personal content is maintained cleanly in typed data files so updating your portfolio never requires rewriting UI components:

- `src/data/profile.ts` — Name, titles, roles, photo path, email, LinkedIn URL, availability label, resume settings, and About paragraphs.
- `src/data/education.ts` — Academic and research timeline milestones.
- `src/data/projects.ts` — All featured projects, categories, status labels, verified feature lists, architecture nodes, workflow steps, and repository links.
- `src/data/skills.ts` — Categorized technical skills (without artificial percentages).
- `src/data/experience.ts` — Experience timeline (starts with Maiyyam — AI Trainee, Nov 20 – Dec 8, 2026).
- `src/data/certifications.ts` — Certification categories and verified credential entries.
- `public/assets/aistudio/dharu_db1a9546.png` — Your uploaded profile photograph.
- `public/resume/` — Drop your resume PDF here.
- `.github/workflows/deploy.yml` — Automated GitHub Pages build & deployment workflow.

---

## How to Update Your Personal Details

### 1. Add Your Email & LinkedIn URL
Open `src/data/profile.ts` and update:

```ts
linkedinUrl: 'https://www.linkedin.com/in/your-handle',
email: 'your-professional-email@example.com',
```

Once set, the LinkedIn button in the Hero/Footer and the Contact section links update automatically, and the `mailto:` contact form targets your email.

### 2. Replace Your Profile Photograph
Replace the file at:

```
public/assets/aistudio/dharu_db1a9546.png
```

Or save a new image under `public/assets/` and update `photoPath` in `src/data/profile.ts`.
Keep a vertical or portrait aspect ratio (`4:5` recommended) for the cleanest crop in both the Hero and About sections. Also update the `og:image` and `twitter:image` URLs in `index.html` if you rename the file.

### 3. Upload Your Resume PDF
1. Place your PDF inside `public/resume/` named:
   ```
   public/resume/Dharanisri_D_Resume.pdf
   ```
2. Open `src/data/profile.ts` and set:
   ```ts
   resume: {
     isUploaded: true,
     pdfPath: 'resume/Dharanisri_D_Resume.pdf',
     downloadFilename: 'Dharanisri_D_Resume.pdf',
     lastUpdatedLabel: 'Updated December 2026',
   }
   ```
The **Download Resume** buttons and inline PDF preview in the Resume section will activate automatically.

### 4. Add a New Project
Open `src/data/projects.ts` and append a new object to the `projects` array with its `id`, `number`, `title`, `categories`, `status`, `summary`, `technologies`, `architecture`, `workflow`, `implementedFeatures`, and links (`githubUrl`, `liveUrl`).

### 5. Update Experience & Certifications
- **Experience:** Edit `src/data/experience.ts` to fill in responsibilities, technologies, mentor details, outcomes, achievements, and certificate URLs for Maiyyam, or append future internships.
- **Certifications:** Place real certificate images or PDFs under `public/certificates/` and add entries in `src/data/certifications.ts`.

---

## Local Development

```bash
npm install
npm run dev
```

To test the exact GitHub Pages subpath build locally:

```bash
VITE_BASE_PATH=/dharanisri-portfolio/ npm run build
npm run preview
```

---

## Free GitHub Pages Deployment (`₹0` Cost)

1. Push this repository to GitHub under **`https://github.com/code-by-dharani/dharanisri-portfolio`** on the `main` branch.
2. In your GitHub repository, open **Settings → Pages**.
3. Under **Build and deployment → Source**, choose **GitHub Actions**.
4. Push any commit to `main` (or trigger **Actions → Deploy Portfolio to GitHub Pages → Run workflow**).
5. The included workflow builds the site with `VITE_BASE_PATH=/dharanisri-portfolio/` and deploys `./dist` to:
   ```
   https://code-by-dharani.github.io/dharanisri-portfolio/
   ```

No paid hosting, custom domain, backend server, or paid API keys are required.
