import React from 'react';
import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { server } from '../src/server/testServer';
import { resetPatchStatus } from '../src/server/handlers';
import { store } from '../src/server/store';
import { App } from '../src/App';

beforeAll(() => server.listen({ onUnhandledRequest: 'error' }));
afterEach(() => {
  server.resetHandlers();
  resetPatchStatus();
  store.resetTo();
});
afterAll(() => server.close());

test('smoke renders note list after fetch', async () => {
  render(<App />);
  await waitFor(() => expect(screen.getByTestId('note-list')).toBeInTheDocument());
});

test('smoke shows three seeded notes', async () => {
  render(<App />);
  await waitFor(() => {
    expect(screen.getByTestId('note-title-note-001')).toBeInTheDocument();
    expect(screen.getByTestId('note-title-note-002')).toBeInTheDocument();
    expect(screen.getByTestId('note-title-note-003')).toBeInTheDocument();
  });
});

test('smoke click title opens editor', async () => {
  const user = userEvent.setup();
  render(<App />);
  await waitFor(() => screen.getByTestId('note-title-note-001'));
  await user.click(screen.getByTestId('note-title-note-001'));
  expect(screen.getByTestId('note-edit-note-001')).toBeInTheDocument();
});
