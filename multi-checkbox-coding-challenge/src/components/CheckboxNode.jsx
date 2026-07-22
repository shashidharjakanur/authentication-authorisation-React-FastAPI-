import { useEffect, useRef } from "react";
import { hasSelectedDescendant } from "../utils/checkboxTree.js";

export default function CheckboxNode({ node, selectedIds, onToggle }) {
  const checkboxRef = useRef(null);
  const isChecked = selectedIds.has(node.id);
  const isIndeterminate =
    !isChecked && hasSelectedDescendant(node, selectedIds);

  // `indeterminate` is a DOM property, not an HTML attribute, so React cannot
  // set it through JSX. The ref keeps that one property in sync.
  useEffect(() => {
    if (checkboxRef.current) {
      checkboxRef.current.indeterminate = isIndeterminate;
    }
  }, [isIndeterminate]);

  return (
    <li className="checkbox-node">
      <label className="checkbox-label">
        <input
          ref={checkboxRef}
          type="checkbox"
          checked={isChecked}
          onChange={(event) => onToggle(node, event.target.checked)}
        />
        <span>{node.label}</span>
      </label>

      {node.children?.length > 0 && (
        <ul className="checkbox-children">
          {node.children.map((child) => (
            <CheckboxNode
              key={child.id}
              node={child}
              selectedIds={selectedIds}
              onToggle={onToggle}
            />
          ))}
        </ul>
      )}
    </li>
  );
}
