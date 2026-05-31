import { useState } from 'react';

export function useUpdateNote(initialNote) {
  const [note, setNote] = useState(initialNote);
  const [error, setError] = useState(null);
  const [isPending, setIsPending] = useState(false);

  const save = async (patch) => {
    setIsPending(true);
    setError(null);
    setNote((prev) => ({ ...prev, ...patch }));
    try {
      const res = await fetch(`/api/notes/${initialNote.id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(patch),
      });
      if (!res.ok) {
        setError(`status ${res.status}`);
        setIsPending(false);
        return;
      }
      await res.json();
      setIsPending(false);
    } catch (e) {
      setError(String(e));
      setIsPending(false);
    }
  };

  return { note, isPending, error, save };
}
