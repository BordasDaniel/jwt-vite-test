import {JSDOM} from 'jsdom';
import {expect, afterEach} from 'bun:test';
import * as matchers from '@testing-library/jest-dom/matchers';
import {cleanup} from '@testing-library/react';

const dom = new JSDOM('<!DOCTYPE html><html><body></body></html>',{
    url: 'http://localhost',
});

// Globális változók beállítása a tesztekhez
global.window = dom.window;
global.document = dom.window.document;
global.navigator = dom.window.navigator;
global.expect = expect;
expect.extend(matchers);

// Teszt utáni takarítás
afterEach(() => {
    cleanup();
});

