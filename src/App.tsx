import { useState } from "react";
import { Sidebar } from "./components/Sidebar";
import { Editor } from "./components/Editor";
import "./index.css";

export function App() {
  const [selectedFile, setSelectedFile] = useState<string | null>(null);

  return (
    <div className="app-layout">
      <Sidebar selectedFile={selectedFile} onSelect={setSelectedFile} />
      <main className="editor-main">
        <Editor filePath={selectedFile} />
      </main>
    </div>
  );
}

export default App;
