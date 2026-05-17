# Expense Tracker

A modern, professional expense tracking web application built with Next.js 14, TypeScript, and Tailwind CSS. Track your personal finances with ease, view analytics, and export your data.

## Features

**Core Features**
- Add, edit, and delete expenses with date, amount, category, and description
- View expenses in a clean, organized list
- Filter expenses by date range and category
- Search expenses by description
- Dashboard with spending summaries and analytics
- Expense categories: Food, Transportation, Entertainment, Shopping, Bills, Other
- Data persistence using browser localStorage

**Analytics & Reporting**
- Summary cards showing total spending, monthly spending, and top categories
- Interactive pie chart showing spending distribution by category
- Bar chart with detailed category breakdown
- Filtered statistics panel

**Data Management**
- Export expenses to CSV format
- Edit existing expenses
- Delete individual expenses with confirmation
- Clear all expenses with safety confirmation
- Local data persistence (no server required)

**Design & UX**
- Clean, modern interface with professional color scheme
- Responsive design for desktop, tablet, and mobile
- Smooth animations and transitions
- Visual feedback for all user actions
- Toast notifications for confirmations and errors
- Intuitive navigation and form validation

## Tech Stack

- Frontend Framework: Next.js 14 with App Router
- Language: TypeScript
- Styling: Tailwind CSS
- State Management: React Hooks
- Charts: Recharts
- Date Handling: date-fns
- Icons: Lucide React
- Notifications: React Hot Toast
- Data Storage: Browser localStorage

## Getting Started

### Installation

1. Navigate to the project directory:
```
cd expense-traker-ai
```

2. Install dependencies:
```
npm install
```

3. Start the development server:
```
npm run dev
```

4. Open your browser and navigate to http://localhost:3000

## Usage Guide

### Adding an Expense

1. Click the "+ Add Expense" button in the sidebar (desktop)
2. Fill in the expense details:
   - Date: Select the date of the expense
   - Amount: Enter the amount spent (must be greater than 0)
   - Category: Choose from 6 categories
   - Description: Provide a brief description
3. Click "Add Expense" to save
4. You'll see a success notification

### Managing Expenses

**Edit:** Click the Edit button on any expense card, modify details, and click Update

**Delete:** Click Delete, confirm in the dialog, and the expense is removed

**Search:** Use the search box in Filters section to search by description

### Filtering & Viewing

**Filter by Category:** Click category buttons in Filters section (or "All" for all)

**Filter by Date:** Set start and end dates in Filters section

**Clear Filters:** Click the "Clear" button to reset all filters

### Viewing Analytics

**Summary Cards:** Total spending, this month total, top category

**Charts:** 
- Pie Chart: Spending distribution by category
- Bar Chart: Detailed category comparison

**Stats Panel:** Count and total of filtered expenses

### Exporting Data

1. Click the "Export CSV" button in the sidebar
2. CSV file downloads to your computer
3. Open in Excel, Google Sheets, or any spreadsheet app

## Data Storage

All data is stored locally in your browser's localStorage:
- Your data is private and never sent to a server
- Data persists across browser sessions
- No account or login required
- Clearing browser data will delete expenses
- Data is device-specific (not synced across devices)

Important: Regularly export your data as a backup!

## Form Validation

The expense form includes validation for:
- Date: Required field
- Amount: Must be greater than 0
- Description: Required and cannot be empty
- Category: Auto-selected (Food by default)

Error messages appear below each field when validation fails.

## Browser Compatibility

Works on all modern browsers:
- Chrome/Edge 90+
- Firefox 88+
- Safari 14+
- Mobile browsers (iOS Safari, Chrome Mobile)

## Responsive Design

- Desktop: Full sidebar with all features visible
- Tablet: Responsive grid layout for charts
- Mobile: Collapsible sidebar, optimized touch targets, vertical layout

## Testing Checklist

### Feature Testing

**Adding Expenses**
- Add expense with all valid data
- Try to add with missing required fields
- Add multiple expenses
- Verify notification appears

**Editing Expenses**
- Click edit on any expense
- Modify the values
- Save changes and verify update
- Verify notification appears

**Deleting Expenses**
- Click delete on an expense
- Confirm deletion
- Verify expense is removed

**Filtering & Search**
- Search by description
- Filter by each category
- Filter by date range
- Combine filters (category + search)
- Clear all filters
- Verify "No expenses" message when filtered

**Dashboard**
- Verify summary cards display correct totals
- Check pie chart shows all categories
- Check bar chart matches data
- Verify stats update when filters change

**Export**
- Export CSV with expenses
- Open CSV in spreadsheet app
- Verify all data is correct

**Mobile Responsive**
- Test on mobile browser (or browser dev tools)
- Click menu to open/close sidebar
- Verify buttons are easily clickable
- Test form input on mobile

## Troubleshooting

**Data Not Saving?**
- Check if localStorage is enabled in browser
- Try clearing cache and reloading
- Check browser console for errors (F12)

**Charts Not Showing?**
- Add a few expenses first
- Ensure expenses have different categories
- Refresh the page

**Mobile Sidebar Issue?**
- Click the menu icon to toggle sidebar
- Close sidebar after selecting an option

**Export Not Working?**
- Ensure you have at least one expense
- Check browser security settings
- Try a different browser

## Development

### Build for Production

```
npm run build
npm run start
```

### Project Structure

```
expense-tracker/
├── app/
│   ├── components/          # React components
│   │   ├── Charts.tsx
│   │   ├── ExportButton.tsx
│   │   ├── ExpenseForm.tsx
│   │   ├── ExpenseList.tsx
│   │   ├── Filters.tsx
│   │   └── SummaryCards.tsx
│   ├── lib/                 # Utility functions
│   │   ├── storage.ts       # localStorage management
│   │   └── utils.ts         # Formatting & calculations
│   ├── types/               # TypeScript types
│   │   └── expense.ts
│   ├── page.tsx             # Main dashboard
│   ├── layout.tsx           # Root layout
│   └── globals.css          # Global styles
├── public/                  # Static assets
├── package.json
└── README.md
```

## Performance

- Lightweight bundle (optimized Next.js build)
- Fast page loads (no external API calls)
- Smooth animations (GPU-accelerated CSS)
- Efficient filtering and calculations
- Lazy-loaded charts (recharts)

---

Built with Next.js 14, React, and TypeScript
