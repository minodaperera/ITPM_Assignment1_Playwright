# Playwright Assignment 01 -ITPM

Student Registration Number: IT23312494

## Project Overview

This repository contains the Playwright automation tests for Singlish input to Sinhala language translation. The project includes all scripts, configuration files and test cases required to run and validate the application.

## Folder Structure

ITPM_Playwright_Assignment_IT23312494/
|-- IT23312494/ # All Playwright test scripts
|-- playwright.config.js # Playwright configuration file
|-- package.json # Node.js dependencies
|-- README.md # Project instructions
|-- # Other necessary files

## Prerequisites

Before running the tests, make sure the following are installed on your system:

1. **Node.js** (v18 or above recommended)  
   Download: https://nodejs.org/en/download/

2. **npm** (comes with Node.js)

3. **Playwright**  
   Can be installed using npm (see below).

## Installation

**Open your terminal and navigate to the project folder:**
cd ITPM_Playwright_Assignment_IT23312494

**Install dependencies**
npm install

**Install Playwright browsers**
npx playwright install

**Running the Tests**
**To run all tests**
npx playwright test

**To run a specific test file:**
npx playwright test tests/<filename>.spec.js

**To view the test report:**
npx playwright show-report

**Test Cases**
**All test cases are documented in the Excel file:**
IT23312494_Test_Cases.xlsx

**Make sure to check this file for details of each test, expected results, and input data.**
**GitHub Repository Link**
**The repository for this project is publicly available:**
https://github.com/minodaperera/ITPM_Assignment1_Playwright

**Notes**

Ensure Node.js version is compatible before running tests.
All test scripts are designed to be fully automated using Playwright.
Follow the folder structure carefully when adding new test scripts.

Pass means system successed to give real input and expected input correctly
Fail means system unsuccessed to give real input and expected input correctly
