# User Directory

## Live Demo

https://user-directory-mu-ochre.vercel.app/

A responsive user directory application built with Next.js. The application fetches user data from the JSONPlaceholder API and allows users to browse a list of users and view detailed information for each user.

This project was built as a frontend take-home assignment for Entelligo.

## Features

- Fetches user data from the JSONPlaceholder API
- Displays users in a responsive card layout
- Dynamic user details pages
- Loading states using skeleton components
- Error handling with a retry option
- Responsive design for mobile and desktop devices

## Tech Stack

- Next.js
- TypeScript
- Tailwind CSS
- shadcn/ui
- JSONPlaceholder API

## Pages

### Home Page

The home page fetches and displays all users in a responsive card grid. Each card shows the user's name, username, email, company, and city.

Clicking a card navigates to that user's details page.

### User Details Page

Each user has a dynamic route:

`/users/[id]`

The details page displays additional information including:

- Name
- Username
- Email
- Phone
- Website
- Company
- Address

## Loading and Error States

The application includes loading states for both the user directory and individual user details pages.

Skeleton components from shadcn/ui are displayed while route content is loading.

If the user data cannot be fetched, an error screen is displayed with an option to retry the request.

## Getting Started

Clone the repository and install the dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Open `http://localhost:3000` in your browser.

## Production Build

To create a production build:

```bash
npm run build
```

To run the production build locally:

```bash
npm start
```

## API

User data is fetched from the JSONPlaceholder users endpoint:

`https://jsonplaceholder.typicode.com/users`
