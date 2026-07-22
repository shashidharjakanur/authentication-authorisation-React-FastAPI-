import { useState } from "react";
import CheckboxNode from "./CheckboxNode.jsx";
import {
  setSubtreeSelection,
  syncParentSelection,
} from "../utils/checkboxTree.js";

export default function CheckboxTree({ nodes }) {
  const [selectedIds, setSelectedIds] = useState(() => new Set());

  function handleToggle(node, isChecked) {
    setSelectedIds((currentIds) => {
      // React state must not be mutated directly. A fresh Set also gives React
      // a new reference, which causes the UI to render with the new values.
      const nextIds = new Set(currentIds);

      setSubtreeSelection(node, isChecked, nextIds);
      syncParentSelection(nodes, nextIds);

      return nextIds;
    });
  }

  return (
    <section className="tree-card" aria-labelledby="tree-heading">
      <div className="tree-card__heading">
        <div>
          <p className="eyebrow">SKILL SELECTOR</p>
          <h2 id="tree-heading">Choose your interests</h2>
        </div>
        <output className="selection-count" aria-live="polite">
          {selectedIds.size} selected
        </output>
      </div>

      <ul className="checkbox-tree">
        {nodes.map((node) => (
          <CheckboxNode
            key={node.id}
            node={node}
            selectedIds={selectedIds}
            onToggle={handleToggle}
          />
        ))}
      </ul>
    </section>
  );
}
