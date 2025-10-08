This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `src/app/page.tsx`. The page auto-updates as you edit the file.

## 📁 Project Structure

```
src/
├── app/                    # Next.js App Router pages
│   ├── fundamentals/        # Diamond fundamentals page
│   ├── four-cs/             # Four Cs education page
│   ├── famous-diamonds/     # Famous diamonds gallery
│   ├── natural-vs-lab/      # Natural vs lab diamonds
│   └── ethics/              # Ethics and sustainability
├── components/             # Reusable UI components
│   ├── ui/                  # Shadcn/ui components
│   ├── Diamond3DViewer.tsx  # 3D diamond viewer
│   ├── DiamondLoader.tsx    # Custom loading component
│   └── Navigation.tsx       # Main navigation
└── lib/                    # Utility functions
```

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## 🚀 Deployment on Netlify

This application is deployed on [Netlify](https://www.netlify.com/). The deployment process:

1. **Build Command**: `bun run build`
2. **Publish Directory**: `.next`
3. **Node Version**: 22.20.0
4. **Framework**: Next.js (automatically detected)

### Deploy Your Own

1. Fork this repository
2. Connect your GitHub repository to Netlify
3. Configure build settings:
   - Build command: `bun run build`
   - Publish directory: `.next`
4. Deploy!

[![Deploy to Netlify](https://www.netlify.com/img/deploy/button.svg)](https://app.netlify.com/start/deploy?repository=https://github.com/Meet-personal/diamond-codex)

## 📚 Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📝 License

This project is open source and available under the [MIT License](LICENSE).

---

**Built with ♥️ by [Meet Kinkhabwala](https://github.com/Meet-personal)**
