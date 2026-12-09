// A4 Unit Testing: React Router needs TextEncoder, which Jest's fake browser (jsdom) does not have
const { TextEncoder, TextDecoder } = require("util");
global.TextEncoder = TextEncoder;
global.TextDecoder = TextDecoder;