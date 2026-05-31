import { useState } from 'react';

export function useInlineEdit(initialValue) {
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState(initialValue);

  const beginEdit = () => {
    setEditing(true);
  };

  const updateDraft = (next) => {
    setDraft(next);
  };

  const commit = () => {
    setEditing(false);
    return draft;
  };

  const cancel = () => {
    setEditing(false);
    return draft;
  };

  return { editing, draft, beginEdit, updateDraft, commit, cancel };
}
