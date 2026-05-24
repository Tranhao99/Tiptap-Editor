import { useEditor, EditorContent } from '@tiptap/react'
import { useEditorExtension } from '../hooks/useEditorExtension'
import { Toolbar } from '../components/Toolbar'
import '../styles/Editor.css'

const INITIAL_CONTENT = `
<h1>Welcome to the Editor</h1>
<p>This is a <strong>rich text editor</strong> powered by <em>Tiptap</em>. Start editing to explore all the features available.</p>
<h2>Features</h2>
<ul>
  <li>Bold, italic, underline, and strikethrough formatting</li>
  <li>Multiple heading levels (H1, H2, H3)</li>
  <li>Bullet lists and ordered lists</li>
  <li>Task lists with checkboxes</li>
  <li>Blockquotes and code blocks</li>
  <li>Text alignment options</li>
  <li>Image embedding</li>
</ul>
<blockquote><p>Try selecting some text and using the toolbar above to format it!</p></blockquote>
<h3>Code Example</h3>
<pre><code>function greet(name: string) {
  return \`Hello, \${name}!\`
}</code></pre>
`

export function EditorPage() {
  const extensions = useEditorExtension()

  const editor = useEditor({
    extensions,
    content: INITIAL_CONTENT,
  })

  const wordCount = editor
    ? editor.storage.characterCount?.words?.() ??
      editor.state.doc.textContent.split(/\s+/).filter(Boolean).length
    : 0

  const charCount = editor
    ? editor.storage.characterCount?.characters?.() ??
      editor.state.doc.textContent.length
    : 0

  return (
    <div className="editor-page">
      <header className="editor-header">
        <div className="editor-header-left">
          <h1 className="editor-title">
            <span className="editor-title-icon">📝</span>
            Document Editor
          </h1>
        </div>
        <div className="editor-header-right">
          <div className="editor-stats">
            <span className="stat">
              <span className="stat-value">{wordCount}</span> words
            </span>
            <span className="stat-divider">·</span>
            <span className="stat">
              <span className="stat-value">{charCount}</span> chars
            </span>
          </div>
        </div>
      </header>

      <div className="editor-container">
        <Toolbar editor={editor} />
        <div className="editor-content-wrapper">
          <EditorContent editor={editor} className="editor-content" />
        </div>
      </div>
    </div>
  )
}
