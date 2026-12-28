# School Supplies POS System

## System Overview

A simple point-of-sale web app for cashiers, built with HTML, CSS and JavaScript.

## Problem Statement

Manual checkout is slow and prone to computation errors, especially with discounts and change.

## Solution and Scope

The system computes subtotal, discount, net total and change automatically. It covers cashier login, product selection, checkout, receipts and a shift summary.

## Features

- Cashier login with Show PIN and lockout after 3 failed attempts
- Product checkboxes with quantity inputs
- Discounts: None, Senior/PWD (20%), Student (10%)
- Receipt popup after each sale
- Shift summary and CSV export
- Alerts for invalid quantity, no items and insufficient cash
- Manage products (add, edit, delete), saved in the browser
- Date and time on receipts
## How to Run

1. Open the folder in VS Code.
2. Open index.html and click Go Live.
3. Log in with ID-101 / 1234 or ID-102 / 5678.

## Project Structure

- models: Cashier, Product, SaleItem
- ui: LoginFrame, CheckoutFrame
- utils: ReceiptBuilder, SalesTracker
- css: style.css
- app.js: cashier and product lists

## Limitations

Sales are cleared when the page is refreshed. There is no database.

## Group Members

- Fiel John Cuervo

