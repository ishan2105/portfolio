# Ishan Gupta — The Series

A cinematic, responsive personal portfolio for **Ishan Gupta**, a Java Full-Stack Developer from Indore, India.

The website uses a dark streaming-platform-inspired visual direction to present Ishan's background, projects, technical toolkit, leadership experience and professional journey in a clear and memorable way.

## Live experience

- LinkedIn: https://www.linkedin.com/in/ishan-gupta-3a33a1267/
- GitHub: https://github.com/ishan2105

## Highlights

- Cinematic opening sequence with skip and keyboard controls
- Reduced-motion support and accessible navigation
- Responsive portrait-focused hero section
- Animated journey timeline and section reveals
- Project showcase with detailed animated modals
- Complete professional experience and education history
- Leadership and achievements section
- Real PDF resume viewer and download controls
- Clickable email, phone, GitHub and LinkedIn links
- Scroll progress indicator and Lenis smooth scrolling
- Mobile navigation and horizontally swipeable cards

## Technology stack

- React 19
- TypeScript
- Vite
- Tailwind CSS 4
- Framer Motion
- Lenis
- Lucide React

## Project structure

```text
public/
  images/ishan-portrait.jpg
  resume.pdf
src/
  data/portfolio.ts
  App.tsx
  index.css
  main.tsx
```

Personal information and project content are centralized in `src/data/portfolio.ts`.

## Run locally

Requirements:

- Node.js 20 or newer
- npm

```bash
npm install
npm run dev
```

Open the local URL printed by Vite.

## Production build

```bash
npm run lint
npm run build
npm run preview
```

The production files are generated in `dist/`.

## Resume and profile photo

The application uses the real uploaded assets directly:

- `/images/ishan-portrait.jpg`
- `/resume.pdf`

The assets are also present in `public/` and will be copied into the Vite production build automatically.

## Deployment

This project is ready for deployment on Vercel. Import the repository, keep the build command as `npm run build`, and use `dist` as the output directory.

## Contact

- Email: [ishang6664@gmail.com](mailto:ishang6664@gmail.com)
- Phone: [+91 8982147245](tel:+918982147245)
- LinkedIn: https://www.linkedin.com/in/ishan-gupta-3a33a1267/
- GitHub: https://github.com/ishan2105

## License

This portfolio represents Ishan Gupta's personal work and identity. Project content and personal assets should be reused only with permission.
