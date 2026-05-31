import { InlineEditor } from './InlineEditor';
import { useInlineEdit } from './useInlineEdit';
import { useUpdateNote } from './useUpdateNote';

export function NoteItem({ note: initialNote }) {
  const { note, save } = useUpdateNote(initialNote);
  const { editing, draft, beginEdit, updateDraft, commit } = useInlineEdit(note.title);

  const handleCommit = (next) => {
    commit();
    save({ title: next });
  };

  return (
    <div data-testid={`note-card-${note.id}`}>
      {editing ? (
        <InlineEditor
          noteId={note.id}
          value={draft}
          onChange={updateDraft}
          onCommit={handleCommit}
        />
      ) : (
        <h3
          data-testid={`note-title-${note.id}`}
          onClick={beginEdit}
        >
          {note.title}
        </h3>
      )}
      <p data-testid={`note-content-${note.id}`}>{note.content}</p>
      <span data-testid={`note-updated-${note.id}`}>{note.updated_at}</span>
    </div>
  );
}
