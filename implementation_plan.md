# Drag-and-Drop Implementation Plan

This document outlines the plan to add drag-and-drop functionality to the Workspace Designer, allowing users to drag products from the sidebar and drop them onto the canvas.

## Goal Description
Enhance the user experience by implementing drag-and-drop. Instead of just clicking to add items, users will visually drag items from the sidebar into the workspace preview. 

## Proposed Architecture
We will use **@dnd-kit/core**, a modern, lightweight, and highly accessible drag-and-drop toolkit for React. It works perfectly with our existing Tailwind CSS and Framer Motion setup, and provides excellent TypeScript support.

### Proposed Changes

#### 1. Dependencies
- Install `@dnd-kit/core` and `@dnd-kit/utilities`.

#### 2. [MODIFY] `src/app/page.tsx`
- Wrap the main layout with a `<DndContext>` from `@dnd-kit/core`.
- Implement an `onDragEnd` handler to detect when a product is dropped over the canvas area.
- Add a `<DragOverlay>` so users get a visual preview of the item they are dragging.

#### 3. [MODIFY] `src/components/ProductSidebar.tsx`
- Refactor the product buttons to use the `useDraggable` hook from `@dnd-kit/core`.
- Pass the product data through the draggable attributes so the context knows what is being dragged.

#### 4. [MODIFY] `src/components/WorkspaceCanvas.tsx`
- Add the `useDroppable` hook to the main canvas container so it can accept dropped items.
- Optionally add subtle visual feedback (like a slight highlight) when an item is being dragged over the canvas.

#### 5. Image Optimizations (Bonus)
- While editing the components, I will also add the missing `sizes` and `priority` props to the `next/image` components to fix the warnings reported by Next.js and improve performance.

## User Review Required

> [!IMPORTANT]  
> Please review this plan. If you agree with using `@dnd-kit` for the drag-and-drop implementation, let me know and I will proceed with the code execution!
