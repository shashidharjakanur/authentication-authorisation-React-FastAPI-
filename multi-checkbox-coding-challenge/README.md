# Nested Checkbox Tree

A recursive nested checkbox system built with React and Vite.

## Run locally

```bash
npm install
npm run dev
```

## How the selection logic works

The UI is generated from `src/data/checkboxData.js`. Each item needs a unique
`id`, a `label`, and an optional `children` array. There is no fixed depth.

Selection is stored as a `Set` of node IDs:

1. Clicking a checkbox calls `setSubtreeSelection`, which recursively adds or
   removes that node and all of its descendants.
2. `syncParentSelection` then visits children before parents (post-order DFS).
   A parent is added only when every direct child is selected.
3. A branch with only some selected descendants is shown as indeterminate.

The checkbox inputs are controlled by React. Events are handled on the input
that changed, so the implementation does not depend on bubbling events through
the nested DOM.
