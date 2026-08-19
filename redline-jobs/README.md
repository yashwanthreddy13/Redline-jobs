# Redline Jobs

A modern, responsive job discovery and application-tracking frontend designed to help users find, organize, and manage job opportunities from a single interface.

## Overview

Redline Jobs is a frontend-focused job management experience built for the Acdyon Technologies Frontend Challenge — Part 2: **The Premium Home Page**.

The project focuses on delivering a polished product experience with a clear value proposition, responsive layouts, product-focused visuals, and purposeful interactions.

## Features

* Premium responsive landing page
* Clear hero section and primary call-to-action
* Job discovery interface
* Job details and application workflow
* Saved jobs
* Application tracking
* Pipeline view
* Analytics dashboard
* Profile and settings pages
* Responsive navigation and layouts
* Interactive UI components
* Mock job data for demonstrating the product experience

## Tech Stack

* React
* TypeScript
* Vite
* Tailwind CSS
* CSS
* React Router
* Lucide Icons

## Project Structure

```text
redline-jobs/
├── public/
├── src/
│   ├── assets/
│   ├── components/
│   ├── context/
│   ├── data/
│   ├── pages/
│   ├── services/
│   └── types/
├── .gitignore
├── DECISIONS.md
├── index.html
├── package.json
├── package-lock.json
├── postcss.config.js
├── tailwind.config.js
├── tsconfig.json
├── tsconfig.app.json
├── tsconfig.node.json
├── vercel.json
└── vite.config.ts
```

## Running Locally

### 1. Clone the repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
cd redline-jobs
```

### 2. Install dependencies

```bash
npm install
```

### 3. Start the development server

```bash
npm run dev
```

The application will be available at the local URL shown by Vite.

### 4. Create a production build

```bash
npm run build
```

### 5. Preview the production build

```bash
npm run preview
```

## Demo Data

The current frontend uses local/mock job data to demonstrate the product experience without requiring a backend service.

This keeps the assessment focused on the frontend experience and allows the application to be run and reviewed independently.

## Responsive Design

The interface is designed to work across desktop and mobile screen sizes, including the assessment's target widths:

* 390px mobile
* 1440px desktop

The layout is designed to avoid horizontal scrolling and maintain usable navigation and content across screen sizes.

## Deployment

The project is configured for deployment with Vercel.

**Live Demo:** https://redline-jobs-iykkdqwpp-yashu12330-8122s-projects.vercel.app/

**GitHub Repository:** https://github.com/yashwanthreddy13/Redline-jobs

## Assessment

This project was developed for the **Acdyon Technologies Frontend Challenge — Part 2: The Premium Home Page**.

The implementation focuses on:

* A strong first impression
* Clear product value
* Product-focused UI rather than unsupported marketing claims
* Responsive design
* Purposeful motion and interaction
* A maintainable React/TypeScript structure

Additional implementation decisions and trade-offs are documented in [`DECISIONS.md`](./DECISIONS.md).
