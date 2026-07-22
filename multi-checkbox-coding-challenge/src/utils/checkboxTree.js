/**
 * Adds or removes a node and every node below it.
 * This is a pre-order depth-first traversal.
 */
export function setSubtreeSelection(node, isChecked, selectedIds) {
  if (isChecked) {
    selectedIds.add(node.id);
  } else {
    selectedIds.delete(node.id);
  }

  node.children?.forEach((child) => {
    setSubtreeSelection(child, isChecked, selectedIds);
  });
}

/**
 * Recomputes every parent's state after its children have been visited.
 * This post-order traversal makes a parent checked only when all of its
 * immediate children are checked.
 */
export function syncParentSelection(nodes, selectedIds) {
  nodes.forEach((node) => {
    if (!node.children?.length) return;

    syncParentSelection(node.children, selectedIds);

    const areAllChildrenChecked = node.children.every((child) =>
      selectedIds.has(child.id),
    );

    if (areAllChildrenChecked) {
      selectedIds.add(node.id);
    } else {
      selectedIds.delete(node.id);
    }
  });
}

/** Returns true when at least one node below this node is selected. */
export function hasSelectedDescendant(node, selectedIds) {
  return Boolean(
    node.children?.some(
      (child) =>
        selectedIds.has(child.id) ||
        hasSelectedDescendant(child, selectedIds),
    ),
  );
}
