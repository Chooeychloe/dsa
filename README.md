# Sorting Empirical Analysis Dashboard

Empirical Analysis of Algorithms:

This project is a React + Vite application designed to measure and visualize the performance of Quick Sort and Merge Sort on 13th Generation Intel hardware (specifically optimized for the i5-13420H).

## 🛠️ Installation

Follow these steps to set up the project locally:

1. Clone the Repository:
```bash
git clone https://github.com/your-username/sorting-analysis.git
cd sorting-analysis

```
2. Install Dependencies:
Make sure you have Node.js installed.
```bash
npm install
```
3. Launch the Development Server:
```bash
npm run dev
```
The app will be available at http://localhost:5173.

## ⚙️ Environment Configuration

The dashboard features a Hardware-Aware Metadata Engine. To ensure the reports correctly reflect the hardware being used (e.g., your Nitro V vs. a laboratory PC), you must configure the environment variables.

1. Create the Environment File
In the root directory of the project, create a file named .env.development.

2. Add Your Hardware Metadata
Copy and paste the following into the file, adjusting the values to match your current machine:
```bash
# Specific Processor Name for the Dashboard Header
VITE_PROCESSOR_NAME=Intel Core i5-13420H (Nitro V)
```
3. **How it Works**

- **Processor Name:**
The value in VITE_PROCESSOR_NAME will be displayed in the System Environment Fingerprint section of the UI.

- **Auto-Detection:** The dashboard will automatically detect Logical Cores (Threads) and Clock Precision using built-in browser APIs (navigator.hardwareConcurrency and performance.now()).

## 🧪 Running the Analysis

1. **Select Distribution**: Choose between Random, Sorted, or Reverse-Sorted.
2. **Execute Tests**: Click "Run Analysis".
3. **Results**: View the Log-Log Regression and Normalization Tables to determine the empirical complexity class.


## 📝 Academic Disclosure

This dashboard was developed to fulfill the requirements of Edan A. Belgica's MSCS requirement: Empirical Analysis. It uses amortized timing (averaging 10 trials per size $n$) to bypass browser-enforced timing jitter, ensuring sub-millisecond accuracy on modern 13th Gen Intel architectures.