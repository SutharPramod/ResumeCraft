import { useEffect, useRef, useState } from 'react';

export function InlineEditText({
  value,
  placeholder = 'Click to edit',
  onCommit,
  multiline = false,
  className = '',
  inputClassName = '',
  ariaLabel = 'Edit field',
  as: Tag = 'span',
}) {
  const [isEditing, setIsEditing] = useState(false);
  const [draft, setDraft] = useState(value);
  const inputRef = useRef(null);

  useEffect(() => {
    if (!isEditing) {
      setDraft(value);
    }
  }, [value, isEditing]);

  useEffect(() => {
    if (isEditing && inputRef.current) {
      inputRef.current.focus();
      const length = inputRef.current.value.length;
      inputRef.current.setSelectionRange(length, length);
    }
  }, [isEditing]);

  if (!onCommit) {
    return <Tag className={className}>{value || placeholder}</Tag>;
  }

  const commit = () => {
    setIsEditing(false);
    if (draft !== value) {
      onCommit(draft);
    }
  };

  const cancel = () => {
    setDraft(value);
    setIsEditing(false);
  };

  if (isEditing) {
    const sharedProps = {
      value: draft,
      onChange: (e) => setDraft(e.target.value),
      onBlur: commit,
      onKeyDown: (e) => {
        if (e.key === 'Escape') {
          e.preventDefault();
          cancel();
        } else if (e.key === 'Enter' && !multiline) {
          e.preventDefault();
          commit();
        } else if (e.key === 'Enter' && (e.ctrlKey || e.metaKey) && multiline) {
          e.preventDefault();
          commit();
        }
      },
      'aria-label': ariaLabel,
      className: `w-full bg-blue-50/70 text-slate-900 rounded px-1.5 py-0.5 outline-none ring-1 ring-blue-500 ${inputClassName}`,
    };

    if (multiline) {
      return (
        <textarea
          ref={(el) => {
            inputRef.current = el;
          }}
          rows={3}
          {...sharedProps}
        />
      );
    }

    return (
      <input
        ref={(el) => {
          inputRef.current = el;
        }}
        type="text"
        {...sharedProps}
      />
    );
  }

  const isEmpty = !value.trim();

  return (
    <Tag
      role="button"
      tabIndex={0}
      aria-label={`${ariaLabel}: ${value || placeholder}`}
      title="Click to edit inline"
      onClick={(e) => {
        e.stopPropagation();
        setIsEditing(true);
      }}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          setIsEditing(true);
        }
      }}
      className={`cursor-text rounded px-0.5 -mx-0.5 transition-colors hover:bg-blue-50/80 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-blue-500 ${
        isEmpty ? 'text-slate-400 italic' : ''
      } ${className}`}
    >
      {value || placeholder}
    </Tag>
  );
}
