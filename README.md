# Expense Tracker (Frontend)

This is the frontend application for the Expense Tracker project. It is built using modern web technologies to provide a clean, responsive, and intuitive user interface for managing daily expenses.

## Tech Stack
- **Framework:** Next.js (React)
- **Language:** TypeScript
- **Styling:** Tailwind CSS
- **Data Fetching:** Axios
- **Charts:** Recharts
- **Forms & Dates:** React Datepicker

## Features
- **Dashboard Overview:** View all your expenses in a comprehensive list.
- **Add New Expenses:** Easily log new expenses with titles, amounts, categories, and dates.
- **Visual Analytics:** View a dynamic pie chart summarizing your spending by category.
- **Responsive Design:** Fully responsive layout that works seamlessly on desktop, tablet, and mobile devices.

## Getting Started

### Prerequisites
Make sure you have [Node.js](https://nodejs.org/) installed on your machine.

### Installation
1. Clone the repository:
   ```bash
   git clone https://github.com/mahmudul194/Expense-Tracker-client.git
   ```
2. Navigate into the project directory:
   ```bash
   cd Expense-Tracker-client
   ```
3. Install the dependencies:
   ```bash
   npm install
   ```

### Running Locally
To start the development server, run:
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) with your browser to see the application.

## API Integration
This frontend connects to the Expense Tracker backend API. Ensure the backend server is running concurrently on port `5000` (or configure the base URL accordingly in the source code if deployed).
