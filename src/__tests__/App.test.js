import React from 'react';
import ReactTestUtils from 'react-dom/test-utils';
import { BrowserRouter } from "react-router";
import { test } from '@jest/globals';
import { render } from '@testing-library/react';
import App from '../App'

test('Renders App component', () => {
    render(<BrowserRouter><App /></BrowserRouter>);
});