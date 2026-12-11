import type { DragEvent } from 'react';
import type { FileRejection } from '../../core/runtime/files';
import type { ChatLabels } from '../../react/labels';

/**
 * What a refused file shows: the label for its code, so a product can reword or translate it.
 * `invalid` is the app's own `validate` text, and `disabled` the runtime's.
 */
export function rejectionMessage(rejection: FileRejection, labels: ChatLabels): string {
  const { code, file, limit } = rejection;
  if (code === 'too_many' && limit !== undefined) return labels.filesTooMany(limit);
  if (code === 'wrong_type') return labels.fileWrongType(file.name);
  if (code === 'too_large' && limit !== undefined) return labels.fileTooLarge(file.name, limit);
  if (code === 'total_too_large' && limit !== undefined) return labels.filesTooLarge(limit);
  return rejection.reason;
}

export interface FileDropOptions {
  /** Off, the area ignores a drag and lets the browser handle a drop. */
  enabled: boolean;
  onFiles: (files: File[]) => void;
  /** Whether files are over the area, for its highlight. */
  onDragChange: (dragging: boolean) => void;
}

export interface FileDropHandlers {
  onDragOver: (event: DragEvent) => void;
  onDragLeave: (event: DragEvent) => void;
  onDrop: (event: DragEvent) => void;
}

/** The drag-and-drop handlers for an area that takes files: the composer's card, or the feedback dialog. */
export function fileDropHandlers({ enabled, onFiles, onDragChange }: FileDropOptions): FileDropHandlers {
  return {
    onDragOver: (e) => {
      if (!enabled || !e.dataTransfer.types.includes('Files')) return;
      e.preventDefault();
      onDragChange(true);
    },
    // Moving onto a child fires a leave too; only leaving the area itself ends the highlight.
    onDragLeave: (e) => {
      if (e.relatedTarget instanceof Node && e.currentTarget.contains(e.relatedTarget)) return;
      onDragChange(false);
    },
    onDrop: (e) => {
      onDragChange(false);
      if (!enabled || !e.dataTransfer.files.length) return;
      e.preventDefault();
      onFiles([...e.dataTransfer.files]);
    },
  };
}
