import '@testing-library/jest-dom';

const { TextEncoder, TextDecoder } = require('util');
global.TextEncoder = TextEncoder;
global.TextDecoder = TextDecoder;
global.confirm = jest.fn();

global.Request = class Request {} as any;
global.Response = class Response {} as any;
global.ReadableStream = class ReadableStream {} as any;
