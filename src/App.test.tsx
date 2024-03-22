import App from './App'
import { render, screen, userEvent } from './utils/test-utils'
import { describe, it, expect } from 'vitest';

describe('something truthy and falsy', () => {
  it('true to be true', () => {
    expect(true).toBe(true);
  });

  it('false to be false', () => {
    expect(false).toBe(false);
  });
});

describe('render App', () => {
  it('renders app component', () => {
    render(<App/>);
  })
})