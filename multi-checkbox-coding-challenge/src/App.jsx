import CheckboxTree from "./components/CheckboxTree.jsx";
import { checkboxData } from "./data/checkboxData.js";

export default function App() {
  return (
    <main className="app-shell">
      <div className="intro">
        <p className="intro__tag">RECURSIVE REACT UI</p>
        <h1>Nested checkboxes,<br />naturally in sync.</h1>
        <p>
          Select a group to include everything inside it, or choose individual
          items and watch their parents update automatically.
        </p>
      </div>

      <CheckboxTree nodes={checkboxData} />
    </main>
  );
}
