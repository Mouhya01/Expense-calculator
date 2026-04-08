# 📊 Expense Tracker Pro

A sleek, functional, and responsive web application designed to help users manage their personal finances. Users can set an initial income, track expenses by category, and visualize their spending habits through dynamic charts.

![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)
![Version](https://img.shields.io/badge/Version-1.0.0-blue)

## 🚀 Features

* **Income Management**: Set and update your starting balance.
* **Expense Tracking**: Add expenses with specific names, amounts, and categories.
* **Data Visualization**: Real-time Pie Chart representation of spending distribution using **Chart.js**.
* **Persistent Storage**: Utilizes **Browser LocalStorage** so your data remains even after refreshing the page.
* **Financial Summary**: Automatic calculation of Total Expenses and Remaining Balance.
* **Responsive Design**: Fully optimized for both desktop and mobile devices.

## 🛠️ Tech Stack

* **Frontend**: HTML5, CSS3 (Modern UI with Flexbox/Grid)
* **Scripting**: Vanilla JavaScript (ES6+)
* **Library**: [Chart.js](https://www.chartjs.org/) for data visualization
* **Icons**: [Font Awesome 6](https://fontawesome.com/)

## 📋 How to Use

1.  **Set Income**: Enter your total budget or monthly salary in the "Income" section and click "Validate".
2.  **Add Expenses**: 
    * Enter the name of the purchase.
    * Input the amount.
    * Select a category (Food, Transport, Leisure, etc.).
    * Click "Add Expense".
3.  **Review & Delete**: Check the expense list table. You can remove any entry by clicking the ❌ icon; the summary and chart will update automatically.
4.  **Analyze**: View the "Expense Distribution" chart to see where your money is going.

## 📂 Project Structure

```text
.
├── calculateur.html   # Main structure and UI components
├── style.css          # Custom styling and responsive layout
├── script.js          # Core logic, LocalStorage management, and Chart.js integration
└── README.md          # Project documentation