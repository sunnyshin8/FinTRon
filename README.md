# FinTRon AI Banking Assistant

A production-grade Next.js web application for AI-powered banking assistance, featuring IBM watsonx Orchestrate chat widget integration.

## 🌟 Features

- **AI-Powered Chat Assistant**: Integrated IBM watsonx Orchestrate for intelligent banking assistance
- **Modern UI/UX**: Responsive design built with Tailwind CSS and Next.js 14+
- **Production Ready**: Optimized for Vercel deployment with static export capabilities
- **Security First**: Comprehensive Content Security Policy and security headers
- **SEO Optimized**: Complete meta tags, Open Graph, and Twitter Cards
- **Accessible**: Built with accessibility best practices
- **TypeScript**: Full TypeScript support with strict mode

## 🚀 Quick Start

### Prerequisites

- Node.js 18+ 
- npm, yarn, pnpm, or bun

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd fintron
   ```

2. **Install dependencies**
   ```bash
   npm install
   # or
   yarn install
   # or
   pnpm install
   ```

3. **Environment Setup**
   ```bash
   # Copy environment variables
   cp .env.example .env.local
   
   # Update .env.local with your values
   NEXT_PUBLIC_BASE_URL=https://your-domain.vercel.app
   NEXT_PUBLIC_WATSON_ORCHESTRATION_ID=your-orchestration-id
   NEXT_PUBLIC_WATSON_HOST_URL=https://ap-south-1.dl.watson-orchestrate.ibm.com
   NEXT_PUBLIC_WATSON_AGENT_ID=your-agent-id
   NEXT_PUBLIC_CONTACT_EMAIL=support@yourdomain.com
   NEXT_PUBLIC_CONTACT_PHONE=+1-800-YOURNUM
   ```

4. **Run the development server**
   ```bash
   npm run dev
   # or
   yarn dev
   # or
   pnpm dev
   ```

5. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

## 🏗️ Build & Deploy

### Development
```bash
npm run dev          # Start development server
npm run lint         # Run ESLint
npm run type-check   # Run TypeScript checks
```

### Production Build
```bash
npm run build        # Build for production
npm run start        # Start production server
npm run export       # Build and export as static files
```

### Deploy to Vercel

#### Option 1: Vercel CLI (Recommended)
```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel

# Deploy to production
vercel --prod
```

#### Option 2: GitHub Integration
1. Push your code to GitHub
2. Connect your repository to Vercel at [vercel.com](https://vercel.com)
3. Configure environment variables in Vercel dashboard
4. Deploy automatically on every push

#### Option 3: Manual Deploy
1. Build the project:
   ```bash
   npm run build
   ```
2. Upload the `out/` directory to your hosting provider

### Environment Variables for Production

Set these environment variables in your Vercel project settings:

```
NEXT_PUBLIC_BASE_URL=https://your-domain.vercel.app
NEXT_PUBLIC_WATSON_ORCHESTRATION_ID=your-orchestration-id
NEXT_PUBLIC_WATSON_HOST_URL=https://ap-south-1.dl.watson-orchestrate.ibm.com
NEXT_PUBLIC_WATSON_AGENT_ID=your-agent-id
NEXT_PUBLIC_CONTACT_EMAIL=support@yourdomain.com
NEXT_PUBLIC_CONTACT_PHONE=+1-800-YOURNUM
```

## 📁 Project Structure

```
├── .github/
│   └── copilot-instructions.md    # Copilot workspace instructions
├── public/
│   ├── manifest.json              # PWA manifest
│   ├── robots.txt                 # SEO robots file
│   └── ...                        # Static assets
├── src/
│   ├── app/
│   │   ├── globals.css            # Global styles
│   │   ├── layout.tsx             # Root layout with metadata
│   │   ├── page.tsx               # Home page
│   │   └── viewport.ts            # Viewport configuration
│   └── components/
│       ├── Header.tsx             # Navigation header
│       ├── Footer.tsx             # Site footer
│       └── WatsonChatWidget.tsx   # IBM Watson chat integration
├── .env.example                   # Environment variables template
├── .env.local                     # Local environment variables
├── next.config.ts                 # Next.js configuration
├── tailwind.config.js             # Tailwind CSS configuration
└── package.json                   # Dependencies and scripts
```

## 🔧 Configuration

### IBM watsonx Orchestrate Setup

1. **Get your credentials** from IBM watsonx Orchestrate dashboard
2. **Update environment variables** in `.env.local`:
   - `NEXT_PUBLIC_WATSON_ORCHESTRATION_ID`
   - `NEXT_PUBLIC_WATSON_HOST_URL`
   - `NEXT_PUBLIC_WATSON_AGENT_ID`

3. **Configure CSP headers** in `next.config.ts` if using different Watson domains

### Customization

- **Colors & Themes**: Edit `src/app/globals.css` and Tailwind config
- **Content**: Update text in `src/app/page.tsx`
- **Contact Info**: Set environment variables for email and phone
- **SEO**: Modify metadata in `src/app/layout.tsx`

## 🔐 Security Features

- **Content Security Policy (CSP)**: Restricts resource loading
- **Security Headers**: X-Frame-Options, X-Content-Type-Options, etc.
- **Input Sanitization**: Protected against XSS attacks
- **Environment Variable Validation**: Secure configuration management

## 📊 Performance

- **Static Export**: Optimized for CDN deployment
- **Image Optimization**: Next.js Image component with optimization
- **Code Splitting**: Automatic code splitting for optimal loading
- **Compression**: Gzip compression enabled
- **Caching**: Browser and CDN caching headers

## 🛠️ Development

### Adding New Components
```bash
# Create component file
touch src/components/NewComponent.tsx

# Import and use in pages
import NewComponent from '@/components/NewComponent';
```

### Styling Guidelines
- Use Tailwind CSS utility classes
- Follow mobile-first responsive design
- Maintain consistent spacing and typography
- Use CSS custom properties for theme values

### TypeScript
- All components must be typed
- Use strict TypeScript configuration
- Define interfaces for props and data structures

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature-name`
3. Make your changes and test thoroughly
4. Commit with conventional commits: `git commit -m "feat: add new feature"`
5. Push to your fork: `git push origin feature-name`
6. Create a Pull Request

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🆘 Support

- **Email**: [support@fintron.ai](mailto:support@fintron.ai)
- **Phone**: +1-800-FINTRON
- **Documentation**: Check this README and inline code comments
- **Issues**: Open a GitHub issue for bugs or feature requests

## 🚀 Deployment Checklist

- [ ] Environment variables configured
- [ ] Watson credentials tested
- [ ] Build completes without errors
- [ ] Static export works (`npm run export`)
- [ ] SEO meta tags verified
- [ ] Security headers tested
- [ ] Contact information updated
- [ ] Domain configured in Vercel
- [ ] SSL certificate active
- [ ] Performance tested (Lighthouse score 90+)

---

**Built with ❤️ using Next.js, TypeScript, Tailwind CSS, and IBM watsonx Orchestrate**