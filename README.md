# Project: Baseline Status Indicator for VS Code

## Summary

The **Baseline Status Indicator** is a Visual Studio Code extension designed to solve a critical daily problem for web developers: knowing if a web feature is safe to use across major browsers. Instead of context-switching to websites like MDN or CanIUse.com, this tool provides real-time browser compatibility information directly within the code editor. By leveraging the official `web-features` package, it instantly tells developers if a CSS property or JavaScript API is part of the Web Platform Baseline, empowering them to write modern, future-proof, and broadly compatible code with confidence.

---

## Features & Functionality

The extension integrates seamlessly into the VS Code environment, providing immediate and intuitive feedback.

* **Real-Time Hover Tooltips:** Simply hover over a CSS property or JS API, and a detailed tooltip appears.
* **Clear Baseline Status:** The tooltip displays a clear status using intuitive icons:
    * ✅ **Widely Available:** The feature is stable and has been supported for a long time.
    * ⏳ **Newly Available:** The feature is now supported in all major browsers but is still recent.
    * ℹ️ **Not Baseline:** The feature is a recognized web standard but has not yet met the Baseline criteria for universal support.
* **Key Compatibility Dates:** For features that are part of Baseline, the tooltip shows the exact date the feature achieved "Newly Available" or "Widely Available" status.
* **Official Feature Descriptions:** The tooltip includes the official, concise description of the feature, helping developers understand its purpose without leaving their editor.
* **Broad Language Support:** The extension works out-of-the-box in `CSS`, `SCSS`, `Less`, `JavaScript`, and `TypeScript` files.
* **Intelligent and Unobtrusive:** The tool is smart enough to ignore unknown properties, custom variables, and typos, ensuring it only provides feedback when relevant and never becomes noisy.



---

## Technologies Used

The project is built with standard, modern web technologies and relies on the official data source for the Baseline Hackathon.

* **Platform:** Visual Studio Code Extension API
* **Language:** TypeScript
* **Core Data Source:** `web-features` npm package
* **Environment:** Node.js
* **Package Manager:** npm

---

# Using and Contributing to This Project

This project is open-source and available for the community to use, learn from, and improve upon.

## License

The project is licensed under the **MIT License**, a permissive open-source license that allows anyone to use, modify, and distribute the code freely.

## How to Run the Code

If you want to run or build upon this extension, follow these simple steps:

1.  **Clone the Repository:** Clone the public code repository from GitHub to your local machine.
    ```bash
    git clone <your-repo-url>
    ```
2.  **Install Dependencies:** Navigate into the project directory and install the necessary npm packages.
    ```bash
    cd baseline-status-indicator
    npm install
    ```
3.  **Compile the Code:** The extension is written in TypeScript and needs to be compiled into JavaScript. You can do a one-time compile or run the watch task to recompile automatically when you save changes.
    ```bash
    # For a single compile
    npm run compile

    # To automatically recompile on save
    npm run watch
    ```
4.  **Run the Extension:** Open the project folder in VS Code and press **F5**. This will open a new "[Extension Development Host]" window with the extension running, ready for you to test.