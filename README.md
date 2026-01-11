# AI Product Content Generator

A modern React-based web application that leverages Google's Gemini AI to generate compelling product titles, descriptions, and tags based on user-provided product names and categories.

## Features

- **Intuitive Input Form**: Simple form to enter product name and category
- **AI-Powered Generation**: Uses Google's Gemini 2.5 Flash model to create content
- **Responsive Design**: Beautiful, mobile-friendly UI with gradient backgrounds and animations
- **Real-time Feedback**: Loading states and error handling for a smooth user experience

## Technologies Used

- **Frontend**: React 19, Vite
- **AI Service**: Google Gemini AI (@google/genai)
- **Styling**: CSS with responsive design
- **Build Tool**: Vite for fast development and building

## Installation

1. Clone the repository:

   ```bash
   git clone <repository-url>
   cd ai-product-cards
   ```

2. Install dependencies:

   ```bash
   npm install
   ```

3. Create a `.env` file in the root directory and add your Google Gemini API key:

   ```
   VITE_OPENAI_API_KEY=your_google_gemini_api_key_here
   ```

   > Note: Despite the variable name, this should be your Google Gemini API key.

4. Start the development server:

   ```bash
   npm run dev
   ```

5. Open your browser and navigate to `http://localhost:5173`

## Usage

1. Enter a product name (e.g., "Wireless Headphones")
2. Enter a product category (e.g., "Electronics")
3. Click "Generate Content"
4. View the generated product card with title, description, and tags

## Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run lint` - Run ESLint
- `npm run preview` - Preview production build

## Project Structure

```
src/
├── components/
│   ├── ProductCard.jsx    # Displays generated product content
│   ├── ProductCard.css    # Styling for product card
│   ├── ProductForm.jsx    # Input form component
│   └── ProductForm.css    # Styling for form
├── services/
│   └── aiService.js       # Google Gemini AI integration
├── App.jsx                # Main app component
├── App.css                # Global styles
└── main.jsx               # App entry point
```

## Contributing

Feel free to submit issues and enhancement requests!

## License

This project is private and not licensed for public use.
