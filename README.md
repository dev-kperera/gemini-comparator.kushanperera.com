# Gemini Model Comparator

This is a simple web application that allows you to compare the outputs of different Gemini models.

![Screenshot](https://github.com/dev-kperera/gemini-comparator.kushanperera.com/blob/3977cee54da8c25291fbcb500fab39f89c320a81/model-comparator.jpeg)

## Technologies Used

* **React:** A JavaScript library for building user interfaces.
* **Vite:** A fast build tool for modern web development.
* **TypeScript:** A typed superset of JavaScript that compiles to plain JavaScript.
* **@google/genai:** The official Google AI generative language client library for Node.js.

## Steps to Run Locally

**Prerequisites:**

*   Node.js

1.  Install dependencies:
    `npm install`
2.  Set the `GEMINI_API_KEY` in `.env.local` to your Gemini API key. You can create a `.env.local` file by copying the `.env.example` file.
3.  Run the app in development mode:
    `npm run dev`
    This will start the development server and open the app in your browser.
4.  Build the app for production:
    `npm run build`
    This will create a `dist` folder with the optimized production build.
5.  Preview the production build:
    `npm run preview`
    This will start a local server to preview the production build.
