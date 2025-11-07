# 401(k) Contribution Manager

A single-page web application for managing 401(k) retirement contributions. Built with React and Vite.

## Features

- **Contribution Type Selection**: Choose between contributing a fixed dollar amount or a percentage of your paycheck
- **Intuitive Input Controls**: Interactive slider and text input for adjusting contribution rates
- **Year-to-Date Display**: View your current YTD contributions and projected annual contributions
- **Retirement Impact Calculator**: See how your current contribution rate will impact your retirement savings

## Tech Stack

- **React 18** - Modern React with hooks
- **Vite** - Fast build tool and dev server
- **CSS3** - Custom styling with CSS variables for theming
- **No Backend Implemented** - All data is mocked on the client side

## Getting Started

### Prerequisites

- Node.js (version 16 or higher)
- npm or yarn package manager

### Installation

1. **Clone or download this repository**

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm run dev
   ```

4. **Open your browser**
   - The app will be available at `http://localhost:5173` (or the port shown in your terminal)
   - The page will automatically reload when you make changes

### Building for Production

To create a production build:

```bash
npm run build
```

The built files will be in the `dist` directory. You can preview the production build with:

```bash
npm run preview
```

## Project Structure

```
take home/
├── src/
│   ├── components/          # Reusable React components
│   │   ├── ContributionTypeSelector.jsx
│   │   ├── ContributionInput.jsx
│   │   ├── YTDDisplay.jsx
│   │   ├── RetirementImpact.jsx
│   │   └── *.css           # Component-specific styles
│   ├── App.jsx             # Main application component
│   ├── App.css             # Main app styles
│   ├── main.jsx            # Application entry point
│   └── index.css           # Global styles and CSS variables
├── index.html              # HTML template
├── package.json            # Dependencies and scripts
├── vite.config.js          # Vite configuration
└── README.md               # This file
```

## Component Overview

### ContributionTypeSelector
Allows users to choose between percentage-based or fixed dollar amount contributions. Uses button-style selection with visual feedback.

### ContributionInput
Provides dual input methods (slider and text field) for setting contribution values. Automatically validates and formats input based on contribution type.

### YTDDisplay
Shows year-to-date contributions, per-paycheck amounts, and projected annual contributions in an easy-to-read card layout.

### RetirementImpact
Calculates and displays projected retirement savings using compound interest formulas. Shows the impact of current contribution settings and provides tips for increasing contributions.

## Mock Data

The application uses the following mock user data (defined in `App.jsx`):

- **Annual Salary**: $75,000
- **Paychecks Per Year**: 26 (bi-weekly)
- **Current Age**: 30
- **Retirement Age**: 65
- **YTD Contributions**: $8,750
- **Current Contribution Rate**: 5%

You can modify these values in `src/App.jsx` to test different scenarios.

## Customization

### Changing Colors

The app uses CSS variables defined in `src/index.css`. You can customize the color scheme by modifying the `:root` variables:

```css
:root {
  --primary-color: #2563eb;
  --secondary-color: #10b981;
  --accent-color: #f59e0b;
  /* ... */
}
```

### Modifying Mock Data

Edit the `userData` object in `src/App.jsx` to change salary, age, YTD contributions, etc.

### Adjusting Retirement Calculations

The retirement impact calculator uses a 7% annual return rate assumption. You can modify this in `src/components/RetirementImpact.jsx`:

```javascript
const ASSUMED_RETURN_RATE = 0.07 // Change this value
```

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Notes

- All financial calculations are simplified estimates and should not be used as actual financial advice
- The retirement impact calculator uses a basic compound interest formula
- YTD contributions and user data are mocked for demonstration purposes
- In a production environment, this data would come from a backend API

