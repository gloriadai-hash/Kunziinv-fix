# Kunzi Investment - Cross-Border Strategic Advisory


Professional website for Kunzi Investment Group, specializing in Sino-US cross-border investment, M&A advisory, and regulatory compliance.

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ 
- A Gemini API key from [Google AI Studio](https://ai.google.dev/)

### Local Development

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Set up environment variables:**
   ```bash
   cp .env.example .env.local
   ```
   Then edit `.env.local` and add your Gemini API key:
   ```
   GEMINI_API_KEY=your_actual_api_key_here
   ```

3. **Run the development server:**
   ```bash
   npm run dev
   ```
   Open [http://localhost:3000](http://localhost:3000)

4. **Build for production:**
   ```bash
   npm run build
   ```

5. **Preview production build:**
   ```bash
   npm run preview
   ```

## 🔒 Security Notes

- ✅ API keys are **never** exposed in client-side code
- ✅ All AI requests go through a secure backend API route (`/api/chat`)
- ✅ Rate limiting implemented (5 messages per minute)
- ✅ Error boundaries for graceful error handling

## 🌐 Deployment

### Recommended: Vercel (Easiest)

1. Push your code to GitHub
2. Import project in [Vercel](https://vercel.com)
3. Add environment variable:
   - Key: `GEMINI_API_KEY`
   - Value: Your Gemini API key
4. Deploy!

The `/api` folder will automatically be deployed as serverless functions.

### Alternative: Netlify

1. Install Netlify CLI: `npm install -g netlify-cli`
2. Build: `npm run build`
3. Deploy: `netlify deploy --prod`
4. Set environment variable in Netlify dashboard

### Alternative: Traditional Hosting

For traditional hosting (not serverless), you'll need to:
1. Set up a Node.js backend server
2. Move the `/api/chat.ts` logic to your backend
3. Update the API endpoint in `services/geminiService.ts`

## 📁 Project Structure

```
kunzi-web/
├── api/                    # Serverless API routes
│   └── chat.ts            # Secure Gemini API proxy
├── components/            # React components
│   ├── About.tsx
│   ├── BrandIdentity.tsx
│   ├── Contact.tsx
│   ├── ErrorBoundary.tsx
│   ├── Hero.tsx
│   ├── IntelligenceChat.tsx
│   ├── Logo.tsx
│   ├── Navbar.tsx
│   └── Services.tsx
├── services/              # API services
│   └── geminiService.ts  # Client-side API calls
├── public/               # Static assets
│   └── favicon.svg
├── App.tsx               # Main app component
├── index.html           # HTML entry point
├── index.tsx            # React entry point
├── types.ts             # TypeScript types
├── constants.tsx        # App constants
└── vite.config.ts       # Vite configuration
```

## ✨ Features

- 🌍 Bilingual support (English/Chinese)
- 🤖 AI-powered investment advisor
- 📱 Fully responsive design
- ⚡ Built with Vite for fast development
- 🎨 Tailwind CSS for styling
- 🔒 Secure API key management
- 🛡️ Error boundaries for stability
- 🚦 Rate limiting for API protection

## 🔧 Tech Stack

- **Frontend:** React 19 + TypeScript
- **Build Tool:** Vite 6
- **Styling:** Tailwind CSS
- **Icons:** Lucide React
- **AI:** Google Gemini API
- **Deployment:** Vercel/Netlify (serverless)

## 📝 Environment Variables

| Variable | Description | Required |
|----------|-------------|----------|
| `GEMINI_API_KEY` | Your Google Gemini API key | Yes |

## 🐛 Troubleshooting

### Chat not working?
- Verify your `GEMINI_API_KEY` is set correctly
- Check browser console for errors
- Ensure `/api/chat` endpoint is accessible

### Build errors?
- Delete `node_modules` and `package-lock.json`
- Run `npm install` again
- Ensure Node.js version is 18+

## 📞 Support

For issues or questions, please contact the development team.

## 📄 License

© 2024 Kunzi Investment Group LLC. All rights reserved.
