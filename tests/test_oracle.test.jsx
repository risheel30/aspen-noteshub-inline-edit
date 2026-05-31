import React from 'react';
import { render, screen, waitFor, act } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { http, HttpResponse } from 'msw';
import { server } from '../src/server/testServer';
import { resetPatchStatus, setPatchStatus } from '../src/server/handlers';
import { store } from '../src/server/store';
import { App } from '../src/App';
import { NoteItem } from '../src/notes/NoteItem';

beforeAll(() => server.listen({ onUnhandledRequest: 'error' }));
afterEach(() => {
  server.resetHandlers();
  resetPatchStatus();
  store.resetTo();
});
afterAll(() => server.close());

async function waitForLoaded() {
  await waitFor(() => screen.getByTestId('note-title-note-001'));
}

test('bug_A_escape_should_not_commit_draft', async () => {
  const user = userEvent.setup();
  let patchBodies = [];
  server.use(
    http.patch('/api/notes/:id', async ({ request, params }) => {
      patchBodies.push({ id: params.id, body: await request.json() });
      return HttpResponse.json({ id: params.id, title: 'irrelevant' });
    })
  );
  render(<App />);
  await waitForLoaded();
  await user.click(screen.getByTestId('note-title-note-001'));
  const input = screen.getByTestId('note-edit-note-001');
  await user.clear(input);
  await user.type(input, 'Changed');
  await user.keyboard('{Escape}');
  await waitFor(() => screen.getByTestId('note-title-note-001'));
  expect(screen.getByTestId('note-title-note-001').textContent).toBe('Quarterly planning');
  expect(patchBodies).toHaveLength(0);
});

test('bug_B_useInlineEdit_should_pick_up_new_prop_value', async () => {
  const user = userEvent.setup();
  const initial = { id: 'note-A', title: 'First', content: 'c', updated_at: 't1' };
  const updated = { id: 'note-A', title: 'Second', content: 'c', updated_at: 't2' };
  const { rerender } = render(<NoteItem note={initial} />);
  rerender(<NoteItem note={updated} />);
  await user.click(screen.getByTestId('note-title-note-A'));
  expect(screen.getByTestId('note-edit-note-A').value).toBe('Second');
});

test('bug_C_patch_failure_should_revert_title', async () => {
  const user = userEvent.setup();
  setPatchStatus('note-001', 500);
  render(<App />);
  await waitForLoaded();
  await user.click(screen.getByTestId('note-title-note-001'));
  const input = screen.getByTestId('note-edit-note-001');
  await user.clear(input);
  await user.type(input, 'Broken save');
  await user.keyboard('{Enter}');
  await waitFor(() => screen.getByTestId('note-title-note-001'));
  await new Promise((r) => setTimeout(r, 50));
  expect(screen.getByTestId('note-title-note-001').textContent).toBe('Quarterly planning');
});

test('bug_D_patch_success_should_sync_updated_at_from_server', async () => {
  const user = userEvent.setup();
  render(<App />);
  await waitForLoaded();
  const beforeUpdated = screen.getByTestId('note-updated-note-001').textContent;
  await user.click(screen.getByTestId('note-title-note-001'));
  const input = screen.getByTestId('note-edit-note-001');
  await user.clear(input);
  await user.type(input, 'New title');
  await user.keyboard('{Enter}');
  await waitFor(() => {
    expect(screen.getByTestId('note-updated-note-001').textContent).not.toBe(beforeUpdated);
  });
  expect(screen.getByTestId('note-updated-note-001').textContent).toBe('2026-05-31T12:00:00Z');
});

test('bug_E_empty_save_should_not_blank_title', async () => {
  const user = userEvent.setup();
  render(<App />);
  await waitForLoaded();
  await user.click(screen.getByTestId('note-title-note-001'));
  const input = screen.getByTestId('note-edit-note-001');
  await user.clear(input);
  await user.keyboard('{Enter}');
  await waitFor(() => screen.getByTestId('note-title-note-001'));
  expect(screen.getByTestId('note-title-note-001').textContent).not.toBe('');
});

test('bug_F_clicking_another_note_should_save_current_edit', async () => {
  const user = userEvent.setup();
  let patchBodies = [];
  server.use(
    http.patch('/api/notes/:id', async ({ request, params }) => {
      patchBodies.push({ id: params.id, body: await request.json() });
      return HttpResponse.json({ id: params.id, title: 'irrelevant' });
    })
  );
  render(<App />);
  await waitForLoaded();
  await user.click(screen.getByTestId('note-title-note-001'));
  const input = screen.getByTestId('note-edit-note-001');
  await user.clear(input);
  await user.type(input, 'switching away');
  await user.click(screen.getByTestId('note-title-note-002'));
  await new Promise((r) => setTimeout(r, 50));
  const note001Patches = patchBodies.filter((p) => p.id === 'note-001');
  expect(note001Patches).toHaveLength(1);
  expect(note001Patches[0].body.title).toBe('switching away');
});

test('regression_legitimate_save_works', async () => {
  const user = userEvent.setup();
  render(<App />);
  await waitForLoaded();
  await user.click(screen.getByTestId('note-title-note-001'));
  const input = screen.getByTestId('note-edit-note-001');
  await user.clear(input);
  await user.type(input, 'Quarterly priorities');
  await user.keyboard('{Enter}');
  await waitFor(() => screen.getByTestId('note-title-note-001'));
  expect(screen.getByTestId('note-title-note-001').textContent).toBe('Quarterly priorities');
});

test('regression_render_three_notes', async () => {
  render(<App />);
  await waitFor(() => {
    expect(screen.getByTestId('note-title-note-001')).toBeInTheDocument();
    expect(screen.getByTestId('note-title-note-002')).toBeInTheDocument();
    expect(screen.getByTestId('note-title-note-003')).toBeInTheDocument();
  });
});
