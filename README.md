# MTN Nigeria Landing Page Replica

A pixel-perfect replica of the MTN Nigeria official website landing page, built with Next.js 14, React 18, and Tailwind CSS. This project recreates the complete user experience including responsive design, interactive carousel, and all visual elements.

## 🚀 Features

- **Exact Visual Replica**: Pixel-perfect recreation of MTN Nigeria's landing page
- **Fully Responsive**: Mobile-first design that works on all screen sizes
- **Interactive Carousel**: Auto-scrolling hero section with manual navigation
- **Sticky Navigation**: Fixed header that remains visible while scrolling
- **Modern Tech Stack**: Built with Next.js 14, React 18, and Tailwind CSS
- **Performance Optimized**: Fast loading with optimized images and components
- **Accessibility**: Screen reader friendly with proper ARIA labels

## 🛠️ Technologies Used

- **Framework**: Next.js 14 (App Router)
- **Frontend**: React 18, TypeScript
- **Styling**: Tailwind CSS v4
- **Icons**: Lucide React
- **UI Components**: shadcn/ui
- **Fonts**: Next.js Google Fonts (Geist Sans & Mono)

## 📦 Installation

### Prerequisites
- Node.js 18+ 
- npm or yarn

### Setup Instructions

1. **Clone or download the project**
   \`\`\`bash
   git clone [your-repo-url]
   cd mtn-landing-page-replica
   \`\`\`

2. **Install dependencies**
   
   If you encounter dependency conflicts with React 19, use one of these methods:
   
   **Option A: Use legacy peer deps (Recommended)**
   \`\`\`bash
   npm install --legacy-peer-deps
   \`\`\`
   
   **Option B: Manually fix React version**
   Edit `package.json` and change React version from `^19.1.1` to `^18.3.1`:
   \`\`\`json
   "react": "^18.3.1",
   "react-dom": "^18.3.1"
   \`\`\`
   Then run:
   \`\`\`bash
   npm install
   \`\`\`

3. **Start development server**
   \`\`\`bash
   npm run dev
   \`\`\`

4. **Open in browser**
   Navigate to `http://localhost:3000`

## 🏗️ Project Structure

\`\`\`
mtn-landing-page-replica/
├── app/
│   ├── globals.css          # Global styles and Tailwind config
│   ├── layout.tsx           # Root layout with fonts
│   ├── page.tsx             # Main landing page
│   └── loading.tsx          # Loading component
├── components/
│   └── ui/                  # shadcn/ui components
├── public/
│   ├── *.png               # MTN brand assets and icons
│   └── *.jpg               # Hero and feature images
├── lib/
│   └── utils.ts            # Utility functions
└── README.md
\`\`\`

## 🎨 Key Components

### Hero Carousel
- Auto-scrolling carousel with 4 slides
- Manual navigation with arrows and indicators
- 5-second auto-advance timing
- Smooth transitions with fade effects

### Navigation
- Sticky top navigation bar
- MTN yellow branded header
- Responsive mobile menu
- Service quick links

### Service Grid
- 6 main service categories
- Hover effects and animations
- Responsive grid layout
- Icon-based navigation

### Device Showcase
- Product cards with pricing
- Feature highlights
- Call-to-action buttons
- Responsive card layout

## 🎯 Features Implemented

- ✅ Complete header with navigation
- ✅ Interactive hero carousel
- ✅ Service icons grid
- ✅ Device showcase section
- ✅ Feature highlights
- ✅ Comprehensive footer
- ✅ Floating chat widget
- ✅ Mobile responsiveness
- ✅ Sticky navigation
- ✅ Loading states

## 🚀 Deployment

### Vercel (Recommended)
1. Push code to GitHub
2. Connect repository to Vercel
3. Deploy automatically

### Other Platforms
\`\`\`bash
npm run build
npm start
\`\`\`

## 🐛 Troubleshooting

### Dependency Issues
If you encounter React version conflicts:
- Use `npm install --legacy-peer-deps`
- Or downgrade React to version 18.3.1
- Or use `yarn` instead of `npm`

### Build Issues
- Ensure Node.js version is 18+
- Clear npm cache: `npm cache clean --force`
- Delete `node_modules` and reinstall

## 📱 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## 🤝 Contributing

1. Fork the repository
2. Create feature branch (`git checkout -b feature/amazing-feature`)
3. Commit changes (`git commit -m 'Add amazing feature'`)
4. Push to branch (`git push origin feature/amazing-feature`)
5. Open Pull Request

## 📄 License

This project is for educational purposes only. MTN Nigeria and all related trademarks belong to their respective owners.

## 🙏 Acknowledgments

- MTN Nigeria for the original design inspiration
- Next.js team for the amazing framework
- Tailwind CSS for the utility-first CSS framework
- shadcn/ui for the beautiful component library

---

**Note**: This is a replica project created for educational purposes. It is not affiliated with or endorsed by MTN Nigeria.
