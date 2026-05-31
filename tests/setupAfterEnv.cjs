const { TextEncoder, TextDecoder } = require('util');
if (typeof global.TextEncoder === 'undefined') global.TextEncoder = TextEncoder;
if (typeof global.TextDecoder === 'undefined') global.TextDecoder = TextDecoder;

const { Blob, File } = require('buffer');
if (typeof global.Blob === 'undefined') global.Blob = Blob;
if (typeof global.File === 'undefined') global.File = File;

const stream = require('stream/web');
if (typeof global.ReadableStream === 'undefined') global.ReadableStream = stream.ReadableStream;
if (typeof global.TransformStream === 'undefined') global.TransformStream = stream.TransformStream;
if (typeof global.WritableStream === 'undefined') global.WritableStream = stream.WritableStream;

const { performance } = require('perf_hooks');
if (typeof global.performance === 'undefined') global.performance = performance;

require('whatwg-fetch');

const undici = require('undici');
global.Request = undici.Request;
global.Response = undici.Response;
global.Headers = undici.Headers;
global.fetch = undici.fetch;
global.FormData = undici.FormData;

require('@testing-library/jest-dom');
