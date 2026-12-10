import { useRef, useState, type PointerEvent } from 'react';

import type { Annotations, Stroke } from '@/types/project';

import classes from './AnnotationLayer.module.css';

export type AnnotateTool = 'pen' | 'highlighter' | 'text' | 'eraser';

interface AnnotationLayerProps {
  annotations: Annotations;
  editing: boolean;
  tool: AnnotateTool;
  onCommit: (next: Annotations) => void;
}

const ERASE_RADIUS = 12;
const newId = () => Math.random().toString(36).slice(2, 10);

const toPath = (points: [number, number][]) =>
  points.map(([x, y], i) => `${i === 0 ? 'M' : 'L'}${x.toFixed(1)} ${y.toFixed(1)}`).join(' ');

const strokeStyle = (tool: Stroke['tool']) =>
  tool === 'pen'
    ? { stroke: 'var(--mantine-color-clay-8)', strokeWidth: 2.5, opacity: 1 }
    : {
        stroke: 'var(--mantine-color-yellow-3)',
        strokeWidth: 18,
        opacity: 0.6,
        style: { mixBlendMode: 'multiply' as const },
      };

export function AnnotationLayer({ annotations, editing, tool, onCommit }: AnnotationLayerProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [draft, setDraft] = useState<Stroke | null>(null);
  const [erased, setErased] = useState<Set<string> | null>(null);
  const [editingNote, setEditingNote] = useState<{ x: number; y: number } | null>(null);

  const point = (e: PointerEvent): [number, number] => {
    const rect = ref.current!.getBoundingClientRect();
    return [e.clientX - rect.left, e.clientY - rect.top];
  };

  const eraseAt = ([x, y]: [number, number], current: Set<string>) => {
    const hits = annotations.strokes.filter((s) =>
      s.points.some(([px, py]) => Math.hypot(px - x, py - y) < ERASE_RADIUS + 6),
    );
    if (hits.length === 0) return current;
    return new Set([...current, ...hits.map((s) => s.id)]);
  };

  const onPointerDown = (e: PointerEvent<HTMLDivElement>) => {
    if (!editing || e.button !== 0) return;
    if ((e.target as HTMLElement).closest('textarea, [data-note]')) return;
    const p = point(e);
    if (tool === 'text') {
      e.preventDefault();
      setEditingNote({ x: p[0], y: p[1] });
      return;
    }
    e.currentTarget.setPointerCapture(e.pointerId);
    if (tool === 'eraser') setErased(eraseAt(p, new Set()));
    else setDraft({ id: newId(), tool, points: [p] });
  };

  const onPointerMove = (e: PointerEvent<HTMLDivElement>) => {
    if (draft) setDraft({ ...draft, points: [...draft.points, point(e)] });
    else if (erased) setErased(eraseAt(point(e), erased));
  };

  const onPointerUp = () => {
    if (draft && draft.points.length > 1) {
      onCommit({ ...annotations, strokes: [...annotations.strokes, draft] });
    }
    if (erased?.size) {
      onCommit({ ...annotations, strokes: annotations.strokes.filter((s) => !erased.has(s.id)) });
    }
    setDraft(null);
    setErased(null);
  };

  const saveNote = (text: string) => {
    if (editingNote && text.trim()) {
      onCommit({
        ...annotations,
        notes: [...annotations.notes, { id: newId(), ...editingNote, text: text.trim() }],
      });
    }
    setEditingNote(null);
  };

  const removeNote = (id: string) =>
    onCommit({ ...annotations, notes: annotations.notes.filter((n) => n.id !== id) });

  const strokes = draft ? [...annotations.strokes, draft] : annotations.strokes;

  return (
    <div
      ref={ref}
      className={classes.layer}
      data-editing={editing || undefined}
      data-tool={editing ? tool : undefined}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={onPointerUp}
      onPointerCancel={onPointerUp}
      onMouseDown={(e) => {
        if (editing && tool === 'text' && !(e.target as HTMLElement).closest('textarea')) {
          e.preventDefault();
        }
      }}
      aria-hidden={!editing}
    >
      <svg className={classes.svg}>
        {strokes.map((s) => (
          <path
            key={s.id}
            d={toPath(s.points)}
            fill="none"
            strokeLinecap="round"
            strokeLinejoin="round"
            {...strokeStyle(s.tool)}
            opacity={erased?.has(s.id) ? 0.15 : strokeStyle(s.tool).opacity}
          />
        ))}
      </svg>

      {annotations.notes.map((n) => (
        <div
          key={n.id}
          className={classes.note}
          data-note
          style={{
            left: n.x,
            top: n.y,
            cursor: editing && tool === 'eraser' ? 'pointer' : 'default',
          }}
          onPointerDown={(e) => {
            if (editing && tool === 'eraser') {
              e.stopPropagation();
              removeNote(n.id);
            }
          }}
        >
          {n.text}
        </div>
      ))}

      {editingNote && (
        <textarea
          className={classes.noteInput}
          style={{ left: editingNote.x, top: editingNote.y }}
          placeholder="Type a note…"
          autoFocus
          rows={2}
          onPointerDown={(e) => e.stopPropagation()}
          onBlur={(e) => saveNote(e.currentTarget.value)}
          onKeyDown={(e) => {
            if (e.key === 'Escape') setEditingNote(null);
            if (e.key === 'Enter' && !e.shiftKey) {
              e.preventDefault();
              saveNote(e.currentTarget.value);
            }
          }}
        />
      )}
    </div>
  );
}
