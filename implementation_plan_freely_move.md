# Freely Move Products Implementation Plan

This document outlines the plan to allow users to drag and freely reposition products *after* they have been placed on the canvas. 

## Goal Description
Currently, when a product is added to the canvas, it is snapped to a hardcoded layout position (e.g., the chair is always exactly at the bottom center). We will enhance this by allowing the user to click and drag the items freely around the canvas to design their custom layout.

## Proposed Architecture
We will leverage **Framer Motion's** built-in `drag` capabilities for smooth and performant dragging within the canvas area. To ensure the items stay exactly where the user left them (even if they add other items or close the browser tab later), we will save their `X` and `Y` coordinates in the Zustand store.

### Proposed Changes

#### 1. [MODIFY] `src/types/workspace.ts`
- Create a new type `PlacedProduct` that extends `Product` with a `position: { x: number, y: number }` property.
- Update the `WorkspaceState` to use `PlacedProduct` for the selected items instead of the raw `Product` type.

#### 2. [MODIFY] `src/store/useWorkspaceStore.ts`
- Add a new action: `updateItemPosition: (id: string, position: { x: number, y: number }) => void`.
- Update the `setDesk`, `setChair`, and `addAccessory` functions to assign a default initial position to items when they are first added to the canvas.

#### 3. [MODIFY] `src/components/WorkspaceCanvas.tsx`
- Refactor the hardcoded `bottom` and `left` CSS properties. Instead, all items will be positioned relative to the top-left (or center) of the canvas, and their exact coordinates will be driven by their `position` object in the store.
- Add `drag` and `dragMomentum={false}` props to the `motion.div` of each placed item to enable free dragging.
- Add an `onDragEnd` event handler to the `motion.div` to save the final `x` and `y` coordinates back to the Zustand store using the new `updateItemPosition` action.

## User Review Required

> [!IMPORTANT]  
> Are you okay with items snapping to a default "starting" position when first dropped onto the canvas, and then the user can freely drag them from there? If you approve, I will begin execution!
