// A4 Unit Testing: Jest settings
module.exports = {
  // Pretend to be a browser so React components can render
  testEnvironment: "jsdom",
  // Ignore CSS and image imports during tests
  moduleNameMapper: {
    "\\.(css)$": "identity-obj-proxy",
    "\\.(jpg|jpeg|png|svg)$": "identity-obj-proxy",
  },
  // Runs before the tests - adds TextEncoder for React Router
  setupFiles: ["<rootDir>/jest.setup.cjs"],
  // Adds extra checks like toBeInTheDocument() and toHaveTextContent()
  setupFilesAfterEnv: ["@testing-library/jest-dom"],
};