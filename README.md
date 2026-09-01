# Finora — Local-First Personal Finance Tracker

Finora is a fully client-side personal finance web app that lets you track income, expenses, debts, budgets, and savings goals — no account, no subscription, no server required. Built as a genuinely free alternative in a market saturated with paid finance-tracking apps.

Features

Real-time dashboard with net balance, income/expense breakdown, and category spending
Full transaction log with custom categories
Debt tracker with interest rate, monthly payments, remaining term calculation, and payment history
Budget management by category with alert thresholds
Savings goals and bill scheduling
JSON export/import for manual data backup and portability
Multi-currency support (20+ currencies)
Dark mode and multi-language settings (Arabic, English, French)
"Fino" — an AI assistant page currently running as a demo placeholder, reserved for future API integration

Architecture: A single shell page (index.html) loads each section into an iframe, with postMessage handling cross-page navigation and data sync. All data persists in localStorage — no backend by design at this stage.

Tech stack: Vanilla HTML/CSS/JavaScript, no frameworks.

Status: Frontend-complete MVP. Backend integration (real user accounts, cloud sync) is intentionally deferred — this project was built to deepen fundamentals in vanilla JS and client-side architecture before introducing a server layer.
