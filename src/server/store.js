const seed = () => ([
  { id: 'note-001', title: 'Quarterly planning', content: 'Brainstorm priorities for Q3 across teams.', updated_at: '2026-05-01T10:00:00Z' },
  { id: 'note-002', title: 'Hiring loop notes', content: 'Followups from the recent hiring loop and panel.', updated_at: '2026-05-12T15:30:00Z' },
  { id: 'note-003', title: 'Architecture review', content: 'Walk through the queue topology with the team.', updated_at: '2026-05-20T09:15:00Z' },
]);

let notes = seed();

export const store = {
  list() {
    return notes.map((n) => ({ ...n }));
  },
  get(id) {
    const n = notes.find((x) => x.id === id);
    return n ? { ...n } : null;
  },
  patch(id, patch) {
    const idx = notes.findIndex((x) => x.id === id);
    if (idx === -1) return null;
    notes[idx] = { ...notes[idx], ...patch, updated_at: '2026-05-31T12:00:00Z' };
    return { ...notes[idx] };
  },
  resetTo() {
    notes = seed();
  },
};
