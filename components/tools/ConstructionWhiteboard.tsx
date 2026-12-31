"use client";

import React, { useCallback, useEffect, useReducer, useRef, useState, useSyncExternalStore } from 'react';
import Link from 'next/link';
import {
  ArrowUpRight,
  Circle,
  Download,
  Eraser,
  Minus,
  MousePointer2,
  PenTool,
  Redo2,
  Square,
  SquarePen,
  Trash2,
  Type,
  Undo2,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import ToolWorkspaceHeading from './ToolWorkspaceHeading';

type Tool = 'select' | 'pen' | 'eraser' | 'rect' | 'ellipse' | 'line' | 'text';

type Point = [number, number];

interface StrokeItem {
  id: string;
  type: 'stroke';
  points: Point[];
  color: string;
  size: number;
}

interface ShapeItem {
  id: string;
  type: 'rect' | 'ellipse' | 'line';
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  color: string;
  size: number;
}

interface TextItem {
  id: string;
  type: 'text';
  x: number;
  y: number;
  text: string;
  color: string;
  size: number;
}

interface NoteItem {
  id: string;
  type: 'note';
  x: number;
  y: number;
  w: number;
  h: number;
  text: string;
  color: string;
}

type BoardItem = StrokeItem | ShapeItem | TextItem | NoteItem;

type ShapeType = ShapeItem['type'];

interface BoardState {
  items: BoardItem[];
  past: BoardItem[][];
  future: BoardItem[][];
}

type BoardAction =
  | { type: 'load'; items: BoardItem[] }
  | { type: 'commit'; items: BoardItem[] }
  | { type: 'live'; items: BoardItem[] }
  | { type: 'finish'; previous: BoardItem[]; items: BoardItem[] }
  | { type: 'undo' }
  | { type: 'redo' };

const STORAGE_KEY = 'spacecapture:tool:construction-whiteboard:v1';
const HISTORY_LIMIT = 40;
const FONT_FAMILY = 'system-ui, -apple-system, "Segoe UI", Roboto, sans-serif';
const SHAPE_SIZE = 3;
const PEN_SIZE = 3;
const ERASER_SIZE = 22;
const TEXT_SIZE = 18;
const EMPTY_STATE: BoardState = { items: [], past: [], future: [] };

const INK_COLORS = [
  { name: 'Navy', value: '#0f172a' },
  { name: 'Blue', value: '#2563eb' },
  { name: 'Red', value: '#dc2626' },
  { name: 'Green', value: '#16a34a' },
  { name: 'Orange', value: '#ea580c' },
];

const NOTE_COLORS = [
  { name: 'Yellow', value: '#fde68a' },
  { name: 'Blue', value: '#bfdbfe' },
  { name: 'Pink', value: '#fbcfe8' },
  { name: 'Green', value: '#bbf7d0' },
];

const TOOL_BUTTONS: { id: Tool; label: string; ariaLabel: string; icon: LucideIcon }[] = [
  { id: 'select', label: 'Select', ariaLabel: 'Select and move notes', icon: MousePointer2 },
  { id: 'pen', label: 'Pen', ariaLabel: 'Pen tool', icon: PenTool },
  { id: 'eraser', label: 'Eraser', ariaLabel: 'Eraser tool', icon: Eraser },
  { id: 'rect', label: 'Rectangle', ariaLabel: 'Rectangle tool', icon: Square },
  { id: 'ellipse', label: 'Circle', ariaLabel: 'Circle tool', icon: Circle },
  { id: 'line', label: 'Line', ariaLabel: 'Line tool', icon: Minus },
  { id: 'text', label: 'Text', ariaLabel: 'Text tool', icon: Type },
];

const createId = () =>
  typeof crypto !== 'undefined' && 'randomUUID' in crypto
    ? crypto.randomUUID()
    : `${Date.now()}-${Math.random().toString(36).slice(2, 10)}`;

const clamp = (value: number, min: number, max: number) => Math.min(max, Math.max(min, value));

function boardReducer(state: BoardState, action: BoardAction): BoardState {
  switch (action.type) {
    case 'load':
      return { items: action.items, past: [], future: [] };
    case 'commit':
      return {
        items: action.items,
        past: [...state.past, state.items].slice(-HISTORY_LIMIT),
        future: [],
      };
    case 'live':
      return { ...state, items: action.items };
    case 'finish':
      return {
        items: action.items,
        past: [...state.past, action.previous].slice(-HISTORY_LIMIT),
        future: [],
      };
    case 'undo': {
      if (state.past.length === 0) return state;
      const previous = state.past[state.past.length - 1];
      return {
        items: previous,
        past: state.past.slice(0, -1),
        future: [state.items, ...state.future].slice(0, HISTORY_LIMIT),
      };
    }
    case 'redo': {
      if (state.future.length === 0) return state;
      const next = state.future[0];
      return {
        items: next,
        past: [...state.past, state.items].slice(-HISTORY_LIMIT),
        future: state.future.slice(1),
      };
    }
    default:
      return state;
  }
}

const HEX_COLOR = /^#[0-9a-fA-F]{3,8}$/;

function parseItems(raw: string | null): BoardItem[] {
  if (!raw) return [];
  try {
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    const items: BoardItem[] = [];

    for (const entry of parsed) {
      if (!entry || typeof entry !== 'object') continue;
      const value = entry as Record<string, unknown>;
      if (typeof value.id !== 'string' || typeof value.type !== 'string') continue;

      const color =
        typeof value.color === 'string' && HEX_COLOR.test(value.color) ? value.color : '#0f172a';
      const size =
        typeof value.size === 'number' && Number.isFinite(value.size) && value.size > 0
          ? value.size
          : 3;

      if (value.type === 'stroke') {
        if (!Array.isArray(value.points)) continue;
        const points: Point[] = [];
        for (const point of value.points) {
          if (
            Array.isArray(point) &&
            point.length >= 2 &&
            typeof point[0] === 'number' &&
            typeof point[1] === 'number' &&
            Number.isFinite(point[0]) &&
            Number.isFinite(point[1])
          ) {
            points.push([point[0], point[1]]);
          }
        }
        if (points.length === 0) continue;
        items.push({ id: value.id, type: 'stroke', points, color, size });
        continue;
      }

      if (value.type === 'rect' || value.type === 'ellipse' || value.type === 'line') {
        const coords = [value.x1, value.y1, value.x2, value.y2];
        if (!coords.every((n) => typeof n === 'number' && Number.isFinite(n))) continue;
        items.push({
          id: value.id,
          type: value.type,
          x1: value.x1 as number,
          y1: value.y1 as number,
          x2: value.x2 as number,
          y2: value.y2 as number,
          color,
          size,
        });
        continue;
      }

      if (value.type === 'text') {
        if (
          typeof value.x !== 'number' ||
          typeof value.y !== 'number' ||
          typeof value.text !== 'string' ||
          !Number.isFinite(value.x) ||
          !Number.isFinite(value.y)
        ) {
          continue;
        }
        const fontSize =
          typeof value.size === 'number' && value.size > 0 && value.size < 200 ? value.size : TEXT_SIZE;
        items.push({ id: value.id, type: 'text', x: value.x, y: value.y, text: value.text, color, size: fontSize });
        continue;
      }

      if (value.type === 'note') {
        if (
          typeof value.x !== 'number' ||
          typeof value.y !== 'number' ||
          typeof value.w !== 'number' ||
          typeof value.h !== 'number' ||
          typeof value.text !== 'string' ||
          !Number.isFinite(value.x) ||
          !Number.isFinite(value.y) ||
          !Number.isFinite(value.w) ||
          !Number.isFinite(value.h) ||
          value.w <= 0 ||
          value.h <= 0
        ) {
          continue;
        }
        items.push({
          id: value.id,
          type: 'note',
          x: value.x,
          y: value.y,
          w: value.w,
          h: value.h,
          text: value.text,
          color,
        });
      }
    }

    return items;
  } catch {
    return [];
  }
}

function roundedRectPath(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  radius: number,
) {
  const r = Math.min(radius, w / 2, h / 2);
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

function wrapText(ctx: CanvasRenderingContext2D, text: string, maxWidth: number): string[] {
  const lines: string[] = [];
  for (const paragraph of text.split('\n')) {
    if (!paragraph.trim()) {
      lines.push('');
      continue;
    }
    let line = '';
    for (const word of paragraph.trim().split(/\s+/)) {
      const candidate = line ? `${line} ${word}` : word;
      if (line && ctx.measureText(candidate).width > maxWidth) {
        lines.push(line);
        line = word;
      } else {
        line = candidate;
      }
    }
    if (line) lines.push(line);
  }
  return lines;
}

function drawItem(ctx: CanvasRenderingContext2D, item: BoardItem, showHints: boolean) {
  if (item.type === 'stroke') {
    if (item.points.length === 0) return;
    ctx.save();
    ctx.strokeStyle = item.color;
    ctx.lineWidth = item.size;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.beginPath();
    const [first, ...rest] = item.points;
    ctx.moveTo(first[0], first[1]);
    if (rest.length === 0) {
      ctx.lineTo(first[0] + 0.01, first[1]);
    } else {
      for (const [x, y] of rest) ctx.lineTo(x, y);
    }
    ctx.stroke();
    ctx.restore();
    return;
  }

  if (item.type === 'rect') {
    const x = Math.min(item.x1, item.x2);
    const y = Math.min(item.y1, item.y2);
    const w = Math.abs(item.x2 - item.x1);
    const h = Math.abs(item.y2 - item.y1);
    ctx.save();
    ctx.strokeStyle = item.color;
    ctx.lineWidth = item.size;
    ctx.lineJoin = 'round';
    ctx.strokeRect(x, y, w, h);
    ctx.restore();
    return;
  }

  if (item.type === 'ellipse') {
    const cx = (item.x1 + item.x2) / 2;
    const cy = (item.y1 + item.y2) / 2;
    const rx = Math.abs(item.x2 - item.x1) / 2;
    const ry = Math.abs(item.y2 - item.y1) / 2;
    ctx.save();
    ctx.strokeStyle = item.color;
    ctx.lineWidth = item.size;
    ctx.beginPath();
    ctx.ellipse(cx, cy, Math.max(rx, 0.01), Math.max(ry, 0.01), 0, 0, Math.PI * 2);
    ctx.stroke();
    ctx.restore();
    return;
  }

  if (item.type === 'line') {
    ctx.save();
    ctx.strokeStyle = item.color;
    ctx.lineWidth = item.size;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(item.x1, item.y1);
    ctx.lineTo(item.x2, item.y2);
    ctx.stroke();
    ctx.restore();
    return;
  }

  if (item.type === 'text') {
    ctx.save();
    ctx.fillStyle = item.color;
    ctx.textBaseline = 'top';
    ctx.font = `600 ${item.size}px ${FONT_FAMILY}`;
    const lineHeight = item.size * 1.3;
    item.text.split('\n').forEach((line, index) => {
      ctx.fillText(line, item.x, item.y + index * lineHeight);
    });
    ctx.restore();
    return;
  }

  if (item.type !== 'note') return;

  ctx.save();
  ctx.fillStyle = item.color;
  roundedRectPath(ctx, item.x, item.y, item.w, item.h, 8);
  ctx.fill();
  ctx.strokeStyle = 'rgba(15, 23, 42, 0.16)';
  ctx.lineWidth = 1;
  ctx.stroke();

  roundedRectPath(ctx, item.x + 1, item.y + 1, item.w - 2, item.h - 2, 7);
  ctx.clip();

  const isEmpty = item.text.trim().length === 0;
  const hint = showHints && isEmpty ? 'Double-click to edit' : '';
  ctx.fillStyle = isEmpty ? 'rgba(15, 23, 42, 0.45)' : '#0f172a';
  ctx.font = isEmpty ? `italic 500 13px ${FONT_FAMILY}` : `500 15px ${FONT_FAMILY}`;
  ctx.textBaseline = 'top';
  const pad = 12;
  const lineHeight = isEmpty ? 18 : 20;
  const lines = wrapText(ctx, isEmpty ? hint : item.text, item.w - pad * 2);
  const maxLines = Math.max(1, Math.floor((item.h - pad * 2) / lineHeight));
  lines.slice(0, maxLines).forEach((line, index) => {
    ctx.fillText(line, item.x + pad, item.y + pad + index * lineHeight);
  });
  ctx.restore();
}

function drawNoteSelection(ctx: CanvasRenderingContext2D, note: NoteItem) {
  ctx.save();
  ctx.strokeStyle = '#2563eb';
  ctx.lineWidth = 2;
  ctx.setLineDash([6, 4]);
  roundedRectPath(ctx, note.x - 4, note.y - 4, note.w + 8, note.h + 8, 10);
  ctx.stroke();
  ctx.restore();
}

const subscribeMounted = () => () => {};
const getMounted = () => true;
const getNotMounted = () => false;
const useMounted = () => useSyncExternalStore(subscribeMounted, getMounted, getNotMounted);

export default function ConstructionWhiteboard() {
  const [state, dispatch] = useReducer(boardReducer, EMPTY_STATE);
  const { items, past, future } = state;

  const mounted = useMounted();
  const [canvasSize, setCanvasSize] = useState({ w: 0, h: 0 });
  const [tool, setTool] = useState<Tool>('pen');
  const [inkColor, setInkColor] = useState(INK_COLORS[0].value);
  const [noteColor, setNoteColor] = useState(NOTE_COLORS[0].value);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [editingNote, setEditingNote] = useState<{ id: string; value: string } | null>(null);
  const [newText, setNewText] = useState<{ x: number; y: number; value: string } | null>(null);
  const [notice, setNotice] = useState('');

  const canvasRef = useRef<HTMLCanvasElement>(null);
  const wrapRef = useRef<HTMLDivElement>(null);
  const noteEditorRef = useRef<HTMLTextAreaElement>(null);
  const sizeRef = useRef({ w: 0, h: 0, dpr: 1 });
  const itemsRef = useRef<BoardItem[]>(items);
  const selectedIdRef = useRef<string | null>(selectedId);
  const loadedRef = useRef(false);
  const draftRef = useRef<StrokeItem | ShapeItem | null>(null);
  const dragRef = useRef<{
    id: string;
    startX: number;
    startY: number;
    noteX: number;
    noteY: number;
    previous: BoardItem[];
    moved: boolean;
  } | null>(null);
  const rafRef = useRef<number | null>(null);
  const skipNoteBlurRef = useRef(false);
  const skipTextBlurRef = useRef(false);
  const lastFocusedNoteRef = useRef<string | null>(null);
  const actionsRef = useRef<{ undo: () => void; redo: () => void; deleteNote: (id?: string) => void }>({
    undo: () => {},
    redo: () => {},
    deleteNote: () => {},
  });

  const selectedNote = selectedId
    ? (items.find((item) => item.id === selectedId && item.type === 'note') as NoteItem | undefined)
    : undefined;
  const activeNoteColor = selectedNote?.color ?? noteColor;
  const editingNoteItem = editingNote
    ? (items.find((item) => item.id === editingNote.id && item.type === 'note') as NoteItem | undefined)
    : undefined;

  const drawNow = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    const { w, h, dpr } = sizeRef.current;
    if (w <= 0 || h <= 0) return;

    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, w, h);
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, w, h);

    for (const item of itemsRef.current) {
      drawItem(ctx, item, true);
    }
    if (draftRef.current) {
      drawItem(ctx, draftRef.current, true);
    }
    const activeId = selectedIdRef.current;
    if (activeId) {
      const note = itemsRef.current.find(
        (item): item is NoteItem => item.id === activeId && item.type === 'note',
      );
      if (note) drawNoteSelection(ctx, note);
    }
  }, []);

  const requestDraw = useCallback(() => {
    if (rafRef.current !== null) return;
    rafRef.current = window.requestAnimationFrame(() => {
      rafRef.current = null;
      drawNow();
    });
  }, [drawNow]);

  useEffect(() => {
    itemsRef.current = items;
  }, [items]);

  useEffect(() => {
    selectedIdRef.current = selectedId;
  }, [selectedId]);

  useEffect(() => {
    const saved = parseItems(window.localStorage.getItem(STORAGE_KEY));
    loadedRef.current = true;
    dispatch({ type: 'load', items: saved });
  }, []);

  useEffect(() => {
    if (!mounted || !loadedRef.current) return;
    const timer = window.setTimeout(() => {
      try {
        window.localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
      } catch {
        setNotice('Local saving is unavailable in this browser.');
      }
    }, 150);
    return () => window.clearTimeout(timer);
  }, [items, mounted]);

  useEffect(() => {
    if (!mounted) return;
    const wrap = wrapRef.current;
    const canvas = canvasRef.current;
    if (!wrap || !canvas) return;

    const applySize = () => {
      const rect = wrap.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2.5);
      sizeRef.current = { w: rect.width, h: rect.height, dpr };
      canvas.width = Math.max(1, Math.round(rect.width * dpr));
      canvas.height = Math.max(1, Math.round(rect.height * dpr));
      drawNow();
      return rect;
    };

    applySize();
    const observer = new ResizeObserver(() => {
      const rect = applySize();
      setCanvasSize((previous) =>
        previous.w === rect.width && previous.h === rect.height
          ? previous
          : { w: rect.width, h: rect.height },
      );
    });
    observer.observe(wrap);
    return () => observer.disconnect();
  }, [mounted, drawNow]);

  useEffect(() => {
    if (mounted) drawNow();
  }, [items, selectedId, mounted, drawNow]);

  useEffect(() => {
    return () => {
      if (rafRef.current !== null) window.cancelAnimationFrame(rafRef.current);
    };
  }, []);

  useEffect(() => {
    if (!editingNote) {
      lastFocusedNoteRef.current = null;
      return;
    }
    if (lastFocusedNoteRef.current === editingNote.id) return;
    lastFocusedNoteRef.current = editingNote.id;
    const el = noteEditorRef.current;
    if (el) {
      el.focus();
      el.select();
    }
  }, [editingNote]);

  const getPoint = (event: React.PointerEvent<HTMLCanvasElement>): Point => {
    const rect = event.currentTarget.getBoundingClientRect();
    return [
      clamp(event.clientX - rect.left, 0, rect.width),
      clamp(event.clientY - rect.top, 0, rect.height),
    ];
  };

  const findNoteAt = (x: number, y: number): NoteItem | undefined => {
    for (let i = itemsRef.current.length - 1; i >= 0; i -= 1) {
      const item = itemsRef.current[i];
      if (item.type === 'note' && x >= item.x && x <= item.x + item.w && y >= item.y && y <= item.y + item.h) {
        return item;
      }
    }
    return undefined;
  };

  const stopEditing = () => {
    skipNoteBlurRef.current = true;
    setEditingNote(null);
  };

  const commitNoteEdit = () => {
    const editing = editingNote;
    if (!editing) return;
    setEditingNote(null);
    const note = itemsRef.current.find(
      (item): item is NoteItem => item.id === editing.id && item.type === 'note',
    );
    if (!note) return;
    const text = editing.value.replace(/\s+$/, '');
    if (text === note.text) return;
    dispatch({
      type: 'commit',
      items: itemsRef.current.map((item) =>
        item.id === editing.id && item.type === 'note' ? { ...item, text } : item,
      ),
    });
  };

  const handleNoteBlur = () => {
    if (skipNoteBlurRef.current) {
      skipNoteBlurRef.current = false;
      return;
    }
    commitNoteEdit();
  };

  const commitNewText = () => {
    const draft = newText;
    if (!draft) return;
    setNewText(null);
    const text = draft.value.trim();
    if (!text) return;
    const item: TextItem = {
      id: createId(),
      type: 'text',
      x: draft.x,
      y: draft.y,
      text,
      color: inkColor,
      size: TEXT_SIZE,
    };
    dispatch({ type: 'commit', items: [...itemsRef.current, item] });
    setNotice('Text added.');
  };

  const handleNewTextBlur = () => {
    if (skipTextBlurRef.current) {
      skipTextBlurRef.current = false;
      return;
    }
    commitNewText();
  };

  const cancelNewText = () => {
    skipTextBlurRef.current = true;
    setNewText(null);
  };

  const selectTool = (next: Tool) => {
    setTool(next);
    setNotice('');
    if (next !== 'select') {
      setSelectedId(null);
      setNewText(null);
    }
  };

  const addNote = () => {
    const { w, h } = sizeRef.current;
    const noteWidth = 180;
    const noteHeight = 120;
    const noteCount = itemsRef.current.filter((item) => item.type === 'note').length;
    const step = (noteCount % 8) * 18;
    const x = clamp(w / 2 - noteWidth / 2 + step - 63, 12, Math.max(12, w - noteWidth - 12));
    const y = clamp(h / 2 - noteHeight / 2 + step - 63, 12, Math.max(12, h - noteHeight - 12));
    const note: NoteItem = {
      id: createId(),
      type: 'note',
      x,
      y,
      w: noteWidth,
      h: noteHeight,
      text: 'New note',
      color: noteColor,
    };
    dispatch({ type: 'commit', items: [...itemsRef.current, note] });
    setTool('select');
    setSelectedId(note.id);
    setEditingNote({ id: note.id, value: 'New note' });
    setNotice('');
  };

  const startEditingSelected = () => {
    if (!selectedNote) return;
    setEditingNote({ id: selectedNote.id, value: selectedNote.text });
  };

  const deleteNote = (id?: string) => {
    const targetId = id ?? selectedIdRef.current;
    if (!targetId) return;
    const exists = itemsRef.current.some((item) => item.id === targetId && item.type === 'note');
    if (!exists) return;
    dispatch({ type: 'commit', items: itemsRef.current.filter((item) => item.id !== targetId) });
    if (selectedIdRef.current === targetId) setSelectedId(null);
    setEditingNote((current) => (current?.id === targetId ? null : current));
    setNotice('Sticky note deleted.');
  };

  const applyNoteColor = (color: string) => {
    setNoteColor(color);
    if (!selectedNote) return;
    dispatch({
      type: 'commit',
      items: itemsRef.current.map((item) =>
        item.id === selectedNote.id && item.type === 'note' ? { ...item, color } : item,
      ),
    });
    setNotice('Sticky note color updated.');
  };

  const undo = () => {
    setEditingNote(null);
    setSelectedId(null);
    draftRef.current = null;
    dragRef.current = null;
    dispatch({ type: 'undo' });
    requestDraw();
    setNotice('Undid last change.');
  };

  const redo = () => {
    setEditingNote(null);
    setSelectedId(null);
    draftRef.current = null;
    dragRef.current = null;
    dispatch({ type: 'redo' });
    requestDraw();
    setNotice('Redid last change.');
  };

  const clearBoard = () => {
    if (itemsRef.current.length === 0) return;
    const confirmed = window.confirm(
      'Clear the entire whiteboard? This removes all drawings, shapes, text, and sticky notes.',
    );
    if (!confirmed) return;
    dispatch({ type: 'commit', items: [] });
    setSelectedId(null);
    setEditingNote(null);
    setNewText(null);
    draftRef.current = null;
    dragRef.current = null;
    requestDraw();
    setNotice('Whiteboard cleared. Use Undo to restore it.');
  };

  const exportPng = () => {
    const { w, h } = sizeRef.current;
    if (w <= 0 || h <= 0) return;
    const scale = Math.max(1, Math.min(window.devicePixelRatio || 1, 2));
    const exportCanvas = document.createElement('canvas');
    exportCanvas.width = Math.round(w * scale);
    exportCanvas.height = Math.round(h * scale);
    const ctx = exportCanvas.getContext('2d');
    if (!ctx) {
      setNotice('Could not export PNG. Please try again.');
      return;
    }
    ctx.scale(scale, scale);
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, w, h);
    for (const item of itemsRef.current) {
      drawItem(ctx, item, false);
    }
    exportCanvas.toBlob((blob) => {
      if (!blob) {
        setNotice('Could not export PNG. Please try again.');
        return;
      }
      const url = URL.createObjectURL(blob);
      const anchor = document.createElement('a');
      const date = new Date().toISOString().slice(0, 10);
      anchor.href = url;
      anchor.download = `construction-whiteboard-${date}.png`;
      document.body.appendChild(anchor);
      anchor.click();
      anchor.remove();
      window.setTimeout(() => URL.revokeObjectURL(url), 1000);
      setNotice('PNG exported.');
    }, 'image/png');
  };

  useEffect(() => {
    actionsRef.current = { undo, redo, deleteNote };
  });

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA' || target.isContentEditable)
      ) {
        return;
      }
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'z') {
        event.preventDefault();
        if (event.shiftKey) actionsRef.current.redo();
        else actionsRef.current.undo();
      } else if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'y') {
        event.preventDefault();
        actionsRef.current.redo();
      } else if ((event.key === 'Delete' || event.key === 'Backspace') && selectedIdRef.current) {
        event.preventDefault();
        actionsRef.current.deleteNote();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const handlePointerDown = (event: React.PointerEvent<HTMLCanvasElement>) => {
    if (event.pointerType === 'mouse' && event.button !== 0) return;
    if (editingNote || newText) return;
    const [x, y] = getPoint(event);
    setNotice('');

    if (tool === 'text') {
      setSelectedId(null);
      setNewText({ x, y, value: '' });
      return;
    }

    event.currentTarget.setPointerCapture(event.pointerId);

    if (tool === 'select') {
      const hit = findNoteAt(x, y);
      if (hit) {
        setSelectedId(hit.id);
        dragRef.current = {
          id: hit.id,
          startX: x,
          startY: y,
          noteX: hit.x,
          noteY: hit.y,
          previous: itemsRef.current,
          moved: false,
        };
      } else {
        setSelectedId(null);
      }
      return;
    }

    setSelectedId(null);

    if (tool === 'pen' || tool === 'eraser') {
      draftRef.current = {
        id: createId(),
        type: 'stroke',
        points: [[x, y]],
        color: tool === 'eraser' ? '#ffffff' : inkColor,
        size: tool === 'eraser' ? ERASER_SIZE : PEN_SIZE,
      };
    } else {
      draftRef.current = {
        id: createId(),
        type: tool as ShapeType,
        x1: x,
        y1: y,
        x2: x,
        y2: y,
        color: inkColor,
        size: SHAPE_SIZE,
      };
    }
    requestDraw();
  };

  const handlePointerMove = (event: React.PointerEvent<HTMLCanvasElement>) => {
    const [x, y] = getPoint(event);
    const drag = dragRef.current;
    if (drag) {
      const dx = x - drag.startX;
      const dy = y - drag.startY;
      if (!drag.moved && Math.hypot(dx, dy) < 3) return;
      drag.moved = true;
      const note = drag.previous.find(
        (item): item is NoteItem => item.id === drag.id && item.type === 'note',
      );
      if (!note) return;
      const { w, h } = sizeRef.current;
      const nextX = clamp(drag.noteX + dx, 0, Math.max(0, w - note.w));
      const nextY = clamp(drag.noteY + dy, 0, Math.max(0, h - note.h));
      dispatch({
        type: 'live',
        items: itemsRef.current.map((item) =>
          item.id === drag.id && item.type === 'note' ? { ...item, x: nextX, y: nextY } : item,
        ),
      });
      return;
    }

    const draft = draftRef.current;
    if (draft) {
      if (draft.type === 'stroke') {
        const last = draft.points[draft.points.length - 1];
        if (Math.hypot(x - last[0], y - last[1]) >= 1.5) {
          draft.points.push([x, y]);
          requestDraw();
        }
      } else {
        draft.x2 = x;
        draft.y2 = y;
        requestDraw();
      }
      return;
    }

    if (tool === 'select') {
      event.currentTarget.style.cursor = findNoteAt(x, y) ? 'move' : 'default';
    }
  };

  const handlePointerUp = (event: React.PointerEvent<HTMLCanvasElement>) => {
    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId);
    }

    const drag = dragRef.current;
    if (drag) {
      dragRef.current = null;
      const [x, y] = getPoint(event);
      const dx = x - drag.startX;
      const dy = y - drag.startY;
      if (!drag.moved && Math.hypot(dx, dy) < 3) {
        requestDraw();
        return;
      }
      const note = drag.previous.find(
        (item): item is NoteItem => item.id === drag.id && item.type === 'note',
      );
      if (!note) return;
      const { w, h } = sizeRef.current;
      const nextX = clamp(drag.noteX + dx, 0, Math.max(0, w - note.w));
      const nextY = clamp(drag.noteY + dy, 0, Math.max(0, h - note.h));
      const finalItems = drag.previous.map((item) =>
        item.id === drag.id && item.type === 'note' ? { ...item, x: nextX, y: nextY } : item,
      );
      dispatch({ type: 'finish', previous: drag.previous, items: finalItems });
      setNotice('Sticky note moved.');
      return;
    }

    const draft = draftRef.current;
    if (!draft) return;
    draftRef.current = null;

    if (draft.type === 'stroke') {
      dispatch({ type: 'commit', items: [...itemsRef.current, draft] });
    } else {
      const distance = Math.hypot(draft.x2 - draft.x1, draft.y2 - draft.y1);
      if (distance >= 4) {
        dispatch({ type: 'commit', items: [...itemsRef.current, draft] });
      } else {
        requestDraw();
      }
    }
    setNotice('');
  };

  const handlePointerCancel = (event: React.PointerEvent<HTMLCanvasElement>) => {
    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId);
    }
    if (dragRef.current) {
      dispatch({ type: 'live', items: dragRef.current.previous });
      dragRef.current = null;
    }
    draftRef.current = null;
    requestDraw();
  };

  const handleDoubleClick = (event: React.MouseEvent<HTMLCanvasElement>) => {
    if (tool !== 'select') return;
    const rect = event.currentTarget.getBoundingClientRect();
    const x = clamp(event.clientX - rect.left, 0, rect.width);
    const y = clamp(event.clientY - rect.top, 0, rect.height);
    const hit = findNoteAt(x, y);
    if (hit) {
      setSelectedId(hit.id);
      setEditingNote({ id: hit.id, value: hit.text });
    }
  };

  const cursorClass =
    tool === 'select'
      ? 'cw-canvas--select'
      : tool === 'text'
        ? 'cw-canvas--text'
        : 'cw-canvas--draw';

  return (
    <div className="tool-panel cw-panel mx-auto max-w-5xl overflow-hidden border border-slate-200 bg-white">
      <ToolWorkspaceHeading
        label="Construction whiteboard"
        steps={['Sketch and erase', 'Add notes, shapes and text', 'Undo, redo and export PNG']}
      />

      <div className="cw-shell">
        <div className="cw-toolbar" role="toolbar" aria-label="Whiteboard controls">
          <div className="cw-toolbar-row">
            <div className="cw-tool-group">
              {TOOL_BUTTONS.map(({ id, label, ariaLabel, icon: Icon }) => (
                <button
                  key={id}
                  type="button"
                  className="cw-tool-btn"
                  aria-label={ariaLabel}
                  aria-pressed={tool === id}
                  title={label}
                  onClick={() => selectTool(id)}
                >
                  <Icon aria-hidden="true" />
                  <span className="cw-label">{label}</span>
                </button>
              ))}
              <span className="cw-divider" aria-hidden="true" />
              <button
                type="button"
                className="cw-tool-btn cw-keep-label"
                aria-label="Add sticky note"
                title="Add sticky note"
                onClick={addNote}
              >
                <SquarePen aria-hidden="true" />
                <span className="cw-label">Sticky note</span>
              </button>
            </div>

            <div className="cw-tool-group">
              <button
                type="button"
                className="cw-tool-btn"
                aria-label="Undo"
                title="Undo (Ctrl+Z)"
                onClick={undo}
                disabled={past.length === 0}
              >
                <Undo2 aria-hidden="true" />
              </button>
              <button
                type="button"
                className="cw-tool-btn"
                aria-label="Redo"
                title="Redo (Ctrl+Y)"
                onClick={redo}
                disabled={future.length === 0}
              >
                <Redo2 aria-hidden="true" />
              </button>
              <span className="cw-divider" aria-hidden="true" />
              <button
                type="button"
                className="cw-tool-btn"
                aria-label="Clear board"
                title="Clear board"
                onClick={clearBoard}
                disabled={items.length === 0}
              >
                <Trash2 aria-hidden="true" />
                <span className="cw-label">Clear</span>
              </button>
              <button
                type="button"
                className="cw-tool-btn cw-tool-btn--primary cw-keep-label"
                aria-label="Export PNG"
                title="Export PNG"
                onClick={exportPng}
                disabled={items.length === 0}
              >
                <Download aria-hidden="true" />
                <span className="cw-label">Export PNG</span>
              </button>
            </div>
          </div>

          <div className="cw-toolbar-row cw-toolbar-row--secondary">
            <div className="cw-swatches" role="group" aria-label="Ink color">
              <span className="cw-swatch-label">Ink</span>
              {INK_COLORS.map((color) => (
                <button
                  key={color.value}
                  type="button"
                  className="cw-swatch"
                  style={{ backgroundColor: color.value }}
                  aria-label={`${color.name} ink`}
                  aria-pressed={inkColor === color.value}
                  title={`${color.name} ink`}
                  onClick={() => setInkColor(color.value)}
                />
              ))}
            </div>

            <div className="cw-swatches" role="group" aria-label="Sticky note color">
              <span className="cw-swatch-label">Note</span>
              {NOTE_COLORS.map((color) => (
                <button
                  key={color.value}
                  type="button"
                  className="cw-swatch"
                  style={{ backgroundColor: color.value }}
                  aria-label={`${color.name} sticky note color`}
                  aria-pressed={activeNoteColor === color.value}
                  title={`${color.name} note`}
                  onClick={() => applyNoteColor(color.value)}
                />
              ))}
            </div>

            {selectedNote && (
              <div className="cw-note-actions">
                <button
                  type="button"
                  className="cw-chip-btn"
                  onClick={startEditingSelected}
                >
                  Edit note
                </button>
                <button
                  type="button"
                  className="cw-chip-btn cw-chip-btn--danger"
                  onClick={() => deleteNote()}
                >
                  Delete note
                </button>
              </div>
            )}
          </div>
        </div>

        <div className="cw-stage">
          <div ref={wrapRef} className="cw-canvas-wrap">
            {mounted ? (
              <>
                <canvas
                  ref={canvasRef}
                  className={`cw-canvas ${cursorClass}`}
                  aria-label="Construction whiteboard drawing canvas"
                  onPointerDown={handlePointerDown}
                  onPointerMove={handlePointerMove}
                  onPointerUp={handlePointerUp}
                  onPointerCancel={handlePointerCancel}
                  onDoubleClick={handleDoubleClick}
                />

                {editingNote && editingNoteItem && (
                  <textarea
                    ref={noteEditorRef}
                    className="cw-note-editor"
                    aria-label="Edit sticky note text"
                    value={editingNote.value}
                    style={{
                      left: editingNoteItem.x,
                      top: editingNoteItem.y,
                      width: editingNoteItem.w,
                      height: editingNoteItem.h,
                      backgroundColor: editingNoteItem.color,
                    }}
                    onChange={(event) =>
                      setEditingNote({ id: editingNote.id, value: event.target.value })
                    }
                    onBlur={handleNoteBlur}
                    onKeyDown={(event) => {
                      if (event.key === 'Escape') {
                        event.preventDefault();
                        stopEditing();
                      } else if (event.key === 'Enter' && (event.metaKey || event.ctrlKey)) {
                        event.preventDefault();
                        event.currentTarget.blur();
                      }
                    }}
                  />
                )}

                {newText && (
                  <input
                    type="text"
                    autoFocus
                    className="cw-text-input"
                    aria-label="Text to place on the whiteboard"
                    placeholder="Type text…"
                    value={newText.value}
                    style={{
                      left: clamp(newText.x, 4, Math.max(4, canvasSize.w - 214)),
                      top: clamp(newText.y - 6, 4, Math.max(4, canvasSize.h - 48)),
                    }}
                    onChange={(event) => setNewText({ ...newText, value: event.target.value })}
                    onBlur={handleNewTextBlur}
                    onKeyDown={(event) => {
                      if (event.key === 'Enter') {
                        event.preventDefault();
                        event.currentTarget.blur();
                      } else if (event.key === 'Escape') {
                        event.preventDefault();
                        cancelNewText();
                      }
                    }}
                  />
                )}
              </>
            ) : (
              <p className="cw-loading">Loading saved board…</p>
            )}
          </div>
        </div>

        <div className="cw-footer">
          <p className="cw-status" role="status" aria-live="polite">
            {notice || (mounted ? 'Board auto-saved in this browser.' : 'Preparing your whiteboard…')}
          </p>
          <Link href="/construction-site-management" className="cw-promo-link">
            Explore SpaceCapture AI Site Planning Workspace
            <ArrowUpRight aria-hidden="true" />
          </Link>
        </div>
      </div>
    </div>
  );
}
