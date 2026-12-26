# Migrate from lucide-react to reicon-react

Migrate this repository completely from `lucide-react` to `reicon-react`, removing `lucide-react` when done.

## Steps

1. Install `reicon-react` using the repository's package manager (e.g., `npm install reicon-react`).
2. Update the icon wrapper (`components/ui/icon.tsx` or `src/components/ui/icon.tsx`, if present) to use `IconComponent`, `IconProps`, and `IconWeight` from `reicon-react` instead of `LucideIcon`/`LucideProps`.
   - Keep defaults at `size = 20`, `strokeWidth = 1.5`, and add `weight?: "Outline" | "Filled"` defaulting to `"Outline"`.
3. Replace every `lucide-react` import across `.ts`/`.tsx` files with `reicon-react`:
   - Map types: `LucideIcon` → `IconComponent`, `LucideProps` → `IconProps`.
   - Use `as` aliases whenever the Reicon name differs from the Lucide name so JSX usage stays intact (e.g., `import { Loader as Loader2 } from "reicon-react"`).
   - Verified non-exact mappings against `reicon-react`:

| Lucide | Reicon |
| :--- | :--- |
| `AlignCenter` | `TextalignCenter` |
| `AlignJustify` | `TextalignJustifycenter` |
| `AppWindow` | `Window` |
| `ArrowLeftRight` | `ArrowSwapHorizontal` |
| `Baby` | `SmileCircle` |
| `BookPlus` | `MemoPlus` |
| `Bot` | `Microchip` |
| `CheckCircle2` | `CheckCircle` |
| `ChevronsUpDown` | `ChevronExpandY` |
| `Circle` | `Record` |
| `CircleUser` | `UserCircle` |
| `CopyPlus` | `Copy` |
| `Edit3` | `Edit2` |
| `ExternalLink` | `ArrowUpRight` |
| `Flower2` | `Leaf` |
| `FolderKanban` | `Kanban` |
| `Gavel` | `Judge` |
| `GitBranch` | `Hierarchy` |
| `GitPullRequest` | `BranchUp` |
| `Grid3X3` | `Grid3` |
| `GripVertical` | `Reorder` |
| `Hash` | `Hashtag` |
| `Info` | `InfoCircle` |
| `KeyRound` | `Key` |
| `LayoutGrid` | `Grid` |
| `ListFilter` | `Filter` |
| `Loader2` | `Loader` |
| `LogOut` | `Logout` |
| `Mail` | `Envelope` |
| `Minimize2` | `Minimize` |
| `MoreHorizontal` | `MoreH` |
| `MoreVertical` | `More` |
| `MoveHorizontal` | `ArrowSwapHorizontal` |
| `MoveRight` | `ArrowRight` |
| `PanelBottom` | `SidebarBottom` |
| `PanelLeft` | `SidebarLeft` |
| `PanelTop` | `SidebarTop` |
| `PanelsTopLeft` | `Layout` |
| `Redo2` | `Redo` |
| `RefreshCw` | `Refresh` |
| `RotateCcw` | `RotateLeft` |
| `Share2` | `Share` |
| `SlidersHorizontal` | `Sliders` |
| `Smartphone` | `Mobile` |
| `Split` | `Layout` |
| `Square` | `Stop` |
| `Strikethrough` | `TextX` |
| `Terminal` | `BrowserTerminal` |
| `TextCursorInput` | `TextInput` |
| `ToggleLeft` | `ToggleOff` |
| `Type` | `Text` |
| `Undo2` | `Undo` |
| `Volume2` | `VolumeHigh` |
| `Zap` | `Bolt` |
| `ZoomIn` | `SearchZoomIn` |
| `ZoomOut` | `SearchZoomOut` |

   - For any other icon missing in `node_modules/reicon-react/icons/`, search that directory for the closest semantic match.
   - Verify every mapped icon exists in `node_modules/reicon-react/icons/<Name>.js` before finishing.
4. Search for icons using `fill="currentColor"` / `fill={... ? "currentColor" : "none"}` (e.g., active tabs or stars) and switch them to Reicon's native `weight={active ? "Filled" : "Outline"}`.
5. Update `components.json` (`"iconLibrary": "reicon"`) and any docs, registry scripts, or UI copy mentioning Lucide.
6. Uninstall `lucide-react`, grep the repo to confirm zero leftover `lucide` references (excluding `node_modules`, `dist`, `.next`, and lockfiles), and run `npm run build` to verify TypeScript and bundling pass.
7. In your final summary, list any non-exact icon mappings you picked so I can spot-check them visually.
