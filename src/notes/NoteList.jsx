import { NoteItem } from './NoteItem';

export function NoteList({ notes }) {
  return (
    <div data-testid="note-list">
      {notes.map((n) => (
        <NoteItem key={n.id} note={n} />
      ))}
    </div>
  );
}
