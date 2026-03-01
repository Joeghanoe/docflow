import { useEditor, EditorContent } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import { Markdown } from "tiptap-markdown";
import { Table } from "@tiptap/extension-table";
import TableRow from "@tiptap/extension-table-row";
import TableCell from "@tiptap/extension-table-cell";
import TableHeader from "@tiptap/extension-table-header";
import { useEffect, useRef, useState } from "react";

interface EditorProps {
  filePath: string | null;
}

type SaveStatus = "saved" | "unsaved" | "saving" | "idle";

export function Editor({ filePath }: EditorProps) {
  const [saveStatus, setSaveStatus] = useState<SaveStatus>("idle");
  const debounceRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const isLoadingRef = useRef(false);

  const editor = useEditor({
    extensions: [
      StarterKit,
      Table.configure({ resizable: false }),
      TableRow,
      TableCell,
      TableHeader,
      Markdown.configure({
        html: false,
        transformPastedText: true,
      }),
    ],
    content: "",
    onUpdate() {
      if (isLoadingRef.current) return;
      setSaveStatus("unsaved");

      if (debounceRef.current) clearTimeout(debounceRef.current);
      debounceRef.current = setTimeout(() => {
        handleSave();
      }, 1500);
    },
    editorProps: {
      attributes: {
        class: "tiptap-editor",
      },
    },
  });

  useEffect(() => {
    if (!filePath || !editor) return;

    isLoadingRef.current = true;
    setSaveStatus("idle");

    fetch(`/api/pages/${filePath}`)
      .then(r => {
        if (!r.ok) throw new Error(`HTTP ${r.status}`);
        return r.text();
      })
      .then(md => {
        editor.commands.setContent(md);
        setSaveStatus("saved");
      })
      .catch(err => {
        console.error("Failed to load file:", err);
        setSaveStatus("idle");
      })
      .finally(() => {
        isLoadingRef.current = false;
      });
  }, [filePath, editor]);

  async function handleSave() {
    if (!filePath || !editor) return;
    setSaveStatus("saving");
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const md = (editor as any).storage.markdown.getMarkdown() as string;
    await fetch(`/api/pages/${filePath}`, {
      method: "PUT",
      body: md,
      headers: { "Content-Type": "text/plain" },
    });
    setSaveStatus("saved");
  }

  if (!filePath) {
    return (
      <div className="editor-placeholder">
        <p>Selecteer een bestand om te lezen.</p>
      </div>
    );
  }

  const statusLabel =
    saveStatus === "saving" ? "Opslaan…" :
    saveStatus === "saved" ? "Opgeslagen" :
    saveStatus === "unsaved" ? "Niet opgeslagen" :
    "";

  return (
    <div className="editor-wrapper">
      <div className="editor-toolbar">
        <span className={`save-status save-status--${saveStatus}`}>{statusLabel}</span>
        <button
          className="save-btn"
          onClick={handleSave}
          disabled={saveStatus === "saving" || saveStatus === "saved" || saveStatus === "idle"}
        >
          Opslaan
        </button>
      </div>
      <div className="editor-content">
        <EditorContent editor={editor} />
      </div>
    </div>
  );
}
