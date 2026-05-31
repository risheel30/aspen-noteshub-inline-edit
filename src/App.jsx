import { useEffect, useState } from 'react';
import { NoteList } from './notes/NoteList';

export function App() {
  const [notes, setNotes] = useState([]);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    fetch('/api/notes')
      .then((r) => r.json())
      .then((body) => {
        setNotes(body.notes);
        setLoaded(true);
      });
  }, []);

  if (!loaded) {
    return <div data-testid="notes-loading">loading</div>;
  }

  return <NoteList notes={notes} />;
}
