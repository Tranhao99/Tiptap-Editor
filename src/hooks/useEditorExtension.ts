import type { AnyExtension } from '@tiptap/core'
import StarterKit from '@tiptap/starter-kit'
import Image from '@tiptap/extension-image'
import Underline from '@tiptap/extension-underline'
import TextAlign from '@tiptap/extension-text-align'
import Placeholder from '@tiptap/extension-placeholder'
import TaskList from '@tiptap/extension-task-list'
import TaskItem from '@tiptap/extension-task-item'

/**
 * Custom hook that returns a configured array of Tiptap extensions.
 *
 * StarterKit includes:
 *  - Nodes: Document, Text, Paragraph, Heading, BulletList, OrderedList, ListItem,
 *           Blockquote, CodeBlock, HorizontalRule, HardBreak
 *  - Marks: Bold, Italic, Strike, Code
 *  - Plugins: History (Undo/Redo), Dropcursor, Gapcursor
 *
 * Additional extensions: Image, Underline, TextAlign, Placeholder, TaskList, TaskItem
 */
export function useEditorExtension(): AnyExtension[] {
  return [
    StarterKit.configure({
      heading: {
        levels: [1, 2, 3],
      },
      bulletList: {
        keepMarks: true,
      },
      orderedList: {
        keepMarks: true,
      },
    }),
    Image.configure({
      inline: false,
      allowBase64: true,
    }),
    Underline,
    TextAlign.configure({
      types: ['heading', 'paragraph'],
    }),
    Placeholder.configure({
      placeholder: 'Start writing your content here…',
    }),
    TaskList,
    TaskItem.configure({
      nested: true,
    }),
  ]
}
