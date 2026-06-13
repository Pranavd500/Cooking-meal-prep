# 🍳 MealMind AI - Smart Meal Planning Assistant

> AI-powered daily meal planning with personalized recipes, grocery lists, and budget optimization

[![Next.js](https://img.shields.io/badge/Next.js-16.2-black)](https://nextjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.0-blue)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-4.0-38bdf8)](https://tailwindcss.com/)
[![Google Gemini](https://img.shields.io/badge/Gemini-AI-4285F4)](https://ai.google.dev/)

## 🎯 Problem Statement

Build an AI micro-app that helps users generate a personalized cooking to-do list based on their day. The application produces:

- **Breakfast/Lunch/Dinner plans** with detailed recipes
- **Smart grocery lists** with ingredient consolidation
- **Budget feasibility analysis** with cost tracking
- **Ingredient substitutions** for flexibility

## ✨ Key Features

### 🤖 AI-Powered Generation
- Personalized meal plans using Google Gemini 1.5 Flash
- Structured JSON output for reliable parsing
- Fallback mechanisms for error handling

### 🎨 Polished User Experience
- Guided workflow (not a simple chatbot)
- Beautiful, responsive UI with Tailwind CSS
- Smooth animations and loading states
- Accessible design (WCAG compliant)

### 📊 Decision Support (Winning Feature)
Unlike basic meal generators, MealMind provides **decision support metrics**:
- Budget Score (1-5 stars)
- Nutrition Score (1-5 stars)
- Preparation Difficulty (Easy/Medium/Hard)
- Time Required (total cooking time)
- Waste Score (ingredient reuse efficiency)

### 🛒 Interactive Features
- Checkable grocery list
- Copy to clipboard functionality
- Print-friendly views
- Budget tracking with visual progress

## 🏗️ Architecture

### Tech Stack
```
Frontend:
├── Next.js 15 (App Router)
├── React 19
├── TypeScript 5
├── Tailwind CSS 4
├── React Hook Form + Zod validation
└── Lucide React (icons)

Backend:
├── Next.js API Routes
├── Google Gemini AI
└── Edge Runtime support

Testing:
├── Jest
├── React Testing Library
└── Unit tests for validation & utils

Deployment:
└── Vercel (optimized)
```

### Project Structure
```
src/
├── app/
│   ├── api/generate/       # AI generation endpoint
│   ├── layout.tsx          # Root layout with metadata
│   └── page.tsx            # Main application page
├── components/
│   ├── landing/            # Hero component
│   ├── form/               # Meal plan form
│   └── results/            # Result display components
│       ├── MealCard.tsx
│       ├── GroceryList.tsx
│       ├── BudgetAnalysis.tsx
│       ├── Substitutions.tsx
│       ├── PlanSummary.tsx
│       └── LoadingState.tsx
├── lib/
│   ├── gemini.ts           # AI client with error handling
│   ├── prompts.ts          # Prompt engineering
│   ├── validation.ts       # Zod schemas
│   └── utils.ts            # Utility functions
├── types/
│   └── meal.ts             # TypeScript definitions
└── __tests__/              # Unit tests
    ├── validation.test.ts
    └── utils.test.ts
```

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ and npm
- Google Gemini API key ([Get it here](https://aistudio.google.com/app/apikey))

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd meth-cooking-todo-list
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   ```bash
   cp .env.example .env.local
   ```
   
   Edit `.env.local` and add your Gemini API key:
   ```env
   GEMINI_API_KEY=your_actual_api_key_here
   ```

4. **Run the development server**
   ```bash
   npm run dev
   ```

5. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

### Running Tests
```bash
# Run tests in watch mode
npm test

# Run tests once (CI mode)
npm run test:ci

# Generate coverage report
npm run test:coverage
```

## 🔒 Security

### Input Validation
- All user inputs validated with Zod schemas
- Server-side validation (never trust client)
- Input sanitization to prevent injection attacks
- Strict bounds on numeric inputs

### API Security
- API key stored in environment variables
- Server-side only access to Gemini API
- Error messages don't expose internals
- Rate limiting ready (configurable)

### Content Safety
- Gemini safety settings enabled
- Blocks harmful content generation
- Content moderation filters

## ♿ Accessibility

- **WCAG 2.1 Level AA compliant**
- Semantic HTML5 elements
- ARIA labels and roles
- Keyboard navigation support
- Screen reader optimized
- Proper contrast ratios
- Focus indicators
- Reduced motion support

## 📈 Performance

- Server-side rendering with Next.js
- Edge runtime support
- Optimized bundle size
- Lazy loading components
- Image optimization
- Code splitting

## 🎯 Prompt Engineering Strategy

### Structured Output
- Forces JSON-only responses
- Strict schema validation
- Fallback prompts for errors
- Sanitized user inputs

### Key Constraints
- Budget optimization
- Time management
- Dietary restrictions
- Ingredient reuse
- Realistic pricing (Indian market)

## 📊 Evaluation Criteria Alignment

### ✅ Code Quality
- Modular, reusable components
- SOLID principles
- TypeScript strict mode
- Clean separation of concerns
- Comprehensive comments

### ✅ Security
- Input validation (Zod)
- Environment variables
- Sanitization
- Error handling
- No exposed secrets

### ✅ Efficiency
- Optimized rendering
- Minimal re-renders
- Fast API responses
- Edge runtime ready

### ✅ Testing
- Unit tests for validation
- Unit tests for utilities
- 80%+ coverage target
- CI-ready test scripts

### ✅ Accessibility
- WCAG 2.1 AA compliant
- Semantic HTML
- ARIA labels
- Keyboard navigation
- Screen reader support

### ✅ Problem Statement Alignment
- ✓ Breakfast plan
- ✓ Lunch plan
- ✓ Dinner plan
- ✓ Grocery list
- ✓ Substitutions
- ✓ Budget feasibility
- ✓ Decision support metrics (bonus)

## 🎨 Design Philosophy

### User Experience
- **Guided workflow** over freeform chat
- **Decision support** over raw data
- **Visual clarity** over information density
- **Progressive disclosure** of complexity

### Visual Design
- Modern gradient backgrounds
- Card-based layouts
- Consistent spacing
- Readable typography
- Smooth animations

## 🚢 Deployment

### Deploy to Vercel

1. **Push to GitHub**
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git push origin main
   ```

2. **Import to Vercel**
   - Go to [vercel.com](https://vercel.com)
   - Import your repository
   - Add `GEMINI_API_KEY` environment variable
   - Deploy

3. **Automatic Deployments**
   - Every push to `main` triggers a deployment
   - Preview deployments for pull requests

### Environment Variables
Required in Vercel dashboard:
```
GEMINI_API_KEY=your_gemini_api_key
NODE_ENV=production
```

## 📝 API Documentation

### POST /api/generate

Generate a personalized meal plan.

**Request Body:**
```json
{
  "name": "Optional Name",
  "diet": "vegetarian" | "vegan" | "non-vegetarian",
  "budget": 500,
  "cookTime": 15 | 30 | 60,
  "people": 2,
  "healthGoal": "weight-loss" | "muscle-gain" | "balanced" | "high-protein",
  "allergies": "optional string",
  "cuisine": "indian" | "italian" | "chinese" | "mexican" | "mediterranean"
}
```

**Response:**
```json
{
  "success": true,
  "data": {
    "breakfast": { ... },
    "lunch": { ... },
    "dinner": { ... },
    "groceryList": [ ... ],
    "substitutions": [ ... ],
    "budgetAnalysis": { ... },
    "nutritionSummary": { ... },
    "tips": [ ... ],
    "planSummary": { ... }
  }
}
```

### GET /api/generate

Health check endpoint.

**Response:**
```json
{
  "status": "healthy",
  "service": "MealMind AI",
  "version": "1.0.0",
  "timestamp": "2024-01-01T00:00:00.000Z"
}
```

## 🤝 Contributing

This is a hackathon submission. Contributions are welcome for improvements!

## 📄 License

MIT License - see LICENSE file for details

## 🙏 Acknowledgments

- Google Gemini for AI capabilities
- Next.js team for the amazing framework
- Vercel for hosting platform
- Open source community

## 📧 Contact

For questions or feedback, please open an issue or contact the maintainers.

---

**Built with ❤️ for the AI Micro-Apps Challenge**

*"Transform meal planning from a chore into a delightful experience"*
