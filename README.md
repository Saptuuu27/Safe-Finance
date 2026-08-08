# Safe Finance 🏦

Safe Finance is a senior-friendly, high-contrast, production-ready personal finance and spending tracker web application built with **React 19**, **TypeScript**, and **Tailwind CSS**.

It focuses on cognitive ease, clear typographic hierarchy, large touch targets, and an intuitive layout designed to reduce financial management anxiety.

---

## 🚀 Features

- **Dashboard View**: Displays total balance, safe-to-spend monthly budget progress bar, recent transactions, and quick action buttons (*Send Money*, *Pay Bills*, *Contact Advisor*).
- **Add Transaction**: Intuitive entry form for logging expenses or income deposits with category pickers.
- **Spending History**: Grouped transaction log (Today, Yesterday, Earlier) with category filters and search capabilities.
- **Settings & Accessibility**: Customize monthly spend limits, toggle high-contrast display options, and manage account details.
- **Local Storage Persistence**: Automatically saves transactions, total balance, and monthly budget settings in your browser.
- **Responsive Layout**: Desktop fixed navigation sidebar and mobile sticky headers with bottom bar navigation.

---

## 📥 How to Git Clone & Get Started Easily

Follow these 3 quick steps to clone and run the repository on your local computer:

### 1. Clone the Repository
Open your terminal (or Command Prompt) and run:
```bash
git clone https://github.com/YOUR_USERNAME/safe-finance.git
```

### 2. Navigate to Project Directory & Install Dependencies
```bash
cd safe-finance
npm install
```

### 3. Start the Application
```bash
npm run dev
```

Open your browser at `http://localhost:3000` to view the running app!

---

## 📤 How to Push Code to GitHub

Follow these steps to upload your project to a GitHub repository:

### Step 1: Initialize Git Repository (if not already done)

```bash
git init
git add .
git commit -m "Initial commit of Safe Finance production app"
```

### Step 2: Create a New GitHub Repository

1. Go to [GitHub](https://github.com) and log in.
2. Click the **"+"** icon in the top right corner and select **New repository**.
3. Name your repository (e.g., `safe-finance`).
4. Keep it **Public** or **Private**, and leave "Initialize this repository with a README" unchecked.
5. Click **Create repository**.

### Step 3: Link Local Project and Push

Copy the commands provided on the GitHub repository page, or run:

```bash
# Rename branch to main
git branch -M main

# Add your GitHub repository URL as remote
git remote add origin https://github.com/YOUR_USERNAME/safe-finance.git

# Push code to GitHub
git push -u origin main
```

---

## ⚡ How to Deploy to Vercel

Vercel provides free, instant hosting for Vite + React applications.

### Option A: Deploy via Vercel Web Dashboard (Recommended)

1. Go to [Vercel](https://vercel.com) and log in (or sign up using GitHub).
2. Click **Add New** → **Project**.
3. Import your `safe-finance` GitHub repository.
4. Configure Project Settings:
   - **Framework Preset**: `Vite`
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`
5. Click **Deploy**.
6. Vercel will build and publish your site in seconds and provide a public `.vercel.app` URL!

### Option B: Deploy via Vercel CLI

If you prefer deploying directly from your command line:

```bash
# Install Vercel CLI globally
npm i -g vercel

# Login to Vercel
vercel login

# Deploy project
vercel
```

Follow the interactive prompts in your terminal to complete deployment.

---

## 📄 License

This project is licensed under the Apache 2.0 License.
