import { useEffect, useRef } from 'react';

export function InlineEditor({ noteId, value, onChange, onCommit, onCancel }) {
  const ref = useRef(null);

  useEffect(() => {
    if (ref.current) {
      ref.current.focus();
    }
  }, []);

  const handleKeyDown = (event) => {
    if (event.key === 'Enter') {
      onCommit(value);
    } else if (event.key === 'Escape') {
      onCommit(value);
    }
  };

  const handleBlur = () => {
    onCommit(value);
  };

  return (
    <input
      ref={ref}
      data-testid={`note-edit-${noteId}`}
      value={value}
      onChange={(e) => onChange(e.target.value)}
      onKeyDown={handleKeyDown}
      onBlur={handleBlur}
    />
  );
}
