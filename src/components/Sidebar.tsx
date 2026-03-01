import { useEffect, useState } from "react";

interface SidebarProps {
  selectedFile: string | null;
  onSelect: (path: string) => void;
}

interface FileTree {
  [folder: string]: string[];
}

function buildTree(files: string[]): FileTree {
  const tree: FileTree = {};
  for (const file of files) {
    const parts = file.split("/");
    if (parts.length === 1) {
      if (!tree[""]) tree[""] = [];
      tree[""].push(file);
    } else {
      const folder = parts.slice(0, -1).join("/");
      if (!tree[folder]) tree[folder] = [];
      tree[folder].push(file);
    }
  }
  return tree;
}

function displayName(filePath: string): string {
  const name = filePath.split("/").pop() ?? filePath;
  return name.replace(/\.md$/, "").replace(/_/g, " ");
}

export function Sidebar({ selectedFile, onSelect }: SidebarProps) {
  const [tree, setTree] = useState<FileTree>({});

  useEffect(() => {
    fetch("/api/pages")
      .then(r => r.json())
      .then((files: string[]) => setTree(buildTree(files)));
  }, []);

  const folders = Object.keys(tree).sort((a, b) => {
    // Root files first
    if (a === "") return -1;
    if (b === "") return 1;
    return a.localeCompare(b);
  });

  return (
    <aside className="sidebar">
      <div className="sidebar-title">Inhoud</div>
      {folders.map(folder => (
        <div key={folder} className="sidebar-section">
          {folder && <div className="sidebar-folder">{folder}</div>}
          {(tree[folder] ?? []).map(file => (
            <button
              key={file}
              className={`sidebar-item${selectedFile === file ? " active" : ""}`}
              onClick={() => onSelect(file)}
            >
              {displayName(file)}
            </button>
          ))}
        </div>
      ))}
    </aside>
  );
}
