import {
  createContext,
  useContext,
  useMemo,
  useReducer,
  type ReactNode,
} from 'react'
import type { AppDefinition, AppId, AppSettings, Point, Size, WindowState, WindowTab, WindowView } from '../types'
import { APPS } from '../apps/registry'

/**
 * Central window manager for the desktop. Modelled as a reducer so that every
 * window interaction (open / close / focus / move / minimize) is an explicit,
 * traceable action — the same pattern a real OS shell uses.
 */

interface State {
  windows: WindowState[]
  settings: Record<AppId, AppSettings>
  /** Monotonically increasing counter used to assign z-index on focus. */
  topZ: number
}

type Action =
  | { type: 'OPEN'; app: AppDefinition; position?: Point; size?: Size }
  | { type: 'CLOSE'; id: AppId }
  | { type: 'FOCUS'; id: AppId }
  | { type: 'MINIMIZE'; id: AppId }
  | { type: 'MOVE'; id: AppId; position: Point }
  | { type: 'RESIZE'; id: AppId; size: Size }
  | { type: 'TOGGLE_MAXIMIZE'; id: AppId; bounds: { position: Point; size: Size } }
  | { type: 'OPEN_SETTINGS'; id: AppId }
  | { type: 'CLOSE_SETTINGS'; id: AppId }
  | { type: 'SET_PAGE'; id: AppId; page: string }
  | { type: 'OPEN_TAB'; id: AppId; tab: WindowTab }
  | { type: 'CLOSE_TAB'; id: AppId; tabId: string }
  | { type: 'OPEN_VIEW'; id: AppId; view: WindowView }
  | { type: 'CLOSE_VIEW'; id: AppId }
  | { type: 'UPDATE_SETTINGS'; id: AppId; settings: Partial<AppSettings> }

const DEFAULT_SETTINGS: AppSettings = { theme: 'light', textSize: 16 }
/**
 * Built when the provider first renders (not when this file loads): the app
 * registry imports windows that themselves use this context, so reading APPS
 * at load time would run before the registry has finished loading.
 */
const createInitialState = (): State => ({
  windows: [],
  topZ: 1,
  settings: Object.fromEntries(
    APPS.map((app) => {
      try {
        const saved = localStorage.getItem(`app-settings-${app.id}`)
        return [app.id, saved ? { ...DEFAULT_SETTINGS, ...JSON.parse(saved) } : { ...DEFAULT_SETTINGS }]
      } catch {
        return [app.id, { ...DEFAULT_SETTINGS }]
      }
    }),
  ) as Record<AppId, AppSettings>,
})

/** The desktop area below the menu bar — what the green button fills. */
function screenBounds(): { position: Point; size: Size } {
  const menuBar =
    parseInt(getComputedStyle(document.documentElement).getPropertyValue('--menubar-h'), 10) || 45
  return {
    position: { x: 0, y: menuBar },
    size: { width: window.innerWidth, height: window.innerHeight - menuBar },
  }
}

/** Cascade newly opened windows so they don't stack exactly on top of one another. */
function nextPosition(count: number): Point {
  const OFFSET = 28
  return { x: 80 + count * OFFSET, y: 80 + count * OFFSET }
}

function reducer(state: State, action: Action): State {
  switch (action.type) {
    case 'OPEN': {
      const existing = state.windows.find((w) => w.id === action.app.id)
      const z = state.topZ + 1
      // Re-opening an already-open app just focuses & un-minimizes it.
      if (existing) {
        return {
          ...state,
          topZ: z,
          windows: state.windows.map((w) =>
            w.id === action.app.id ? { ...w, z, minimized: false } : w,
          ),
        }
      }
      return {
        ...state,
        topZ: z,
        windows: [
          ...state.windows,
          {
            id: action.app.id,
            position: action.position ?? nextPosition(state.windows.length),
            size: action.size ?? action.app.defaultSize,
            z,
            minimized: false,
            activePage: 'content',
            settingsOpen: false,
            tabs: [],
          },
        ],
      }
    }

    case 'CLOSE':
      return { ...state, windows: state.windows.filter((w) => w.id !== action.id) }

    case 'FOCUS': {
      const z = state.topZ + 1
      return {
        ...state,
        topZ: z,
        windows: state.windows.map((w) => (w.id === action.id ? { ...w, z } : w)),
      }
    }

    case 'MINIMIZE':
      return {
        ...state,
        windows: state.windows.map((w) =>
          w.id === action.id ? { ...w, minimized: true } : w,
        ),
      }

    case 'MOVE':
      return {
        ...state,
        windows: state.windows.map((w) =>
          w.id === action.id ? { ...w, position: action.position } : w,
        ),
      }

    case 'RESIZE':
      return {
        ...state,
        windows: state.windows.map((w) =>
          w.id === action.id ? { ...w, size: action.size } : w,
        ),
      }

    case 'TOGGLE_MAXIMIZE': {
      const { bounds } = action
      const z = state.topZ + 1
      return {
        ...state,
        topZ: z,
        windows: state.windows.map((w) => {
          if (w.id !== action.id) return w
          const fillsScreen =
            w.position.x === bounds.position.x && w.position.y === bounds.position.y &&
            w.size.width === bounds.size.width && w.size.height === bounds.size.height
          // Already filling the screen → go back to where it was.
          if (fillsScreen && w.restore) {
            return { ...w, z, position: w.restore.position, size: w.restore.size, restore: undefined }
          }
          // Otherwise remember the current spot and fill the screen.
          return { ...w, z, restore: { position: w.position, size: w.size }, ...bounds }
        }),
      }
    }

    case 'OPEN_SETTINGS':
      return {
        ...state,
        windows: state.windows.map((w) =>
          w.id === action.id ? { ...w, settingsOpen: true, activePage: 'settings' } : w,
        ),
      }

    case 'CLOSE_SETTINGS':
      return {
        ...state,
        windows: state.windows.map((w) =>
          w.id === action.id
            ? { ...w, settingsOpen: false, activePage: w.activePage === 'settings' ? 'content' : w.activePage }
            : w,
        ),
      }

    case 'SET_PAGE':
      return {
        ...state,
        windows: state.windows.map((w) =>
          w.id === action.id ? { ...w, activePage: action.page } : w,
        ),
      }

    case 'OPEN_TAB':
      return {
        ...state,
        windows: state.windows.map((w) => {
          if (w.id !== action.id) return w
          const has = w.tabs.some((t) => t.id === action.tab.id)
          return { ...w, tabs: has ? w.tabs : [...w.tabs, action.tab], activePage: action.tab.id }
        }),
      }

    case 'CLOSE_TAB':
      return {
        ...state,
        windows: state.windows.map((w) =>
          w.id === action.id
            ? {
                ...w,
                tabs: w.tabs.filter((t) => t.id !== action.tabId),
                activePage: w.activePage === action.tabId ? 'content' : w.activePage,
              }
            : w,
        ),
      }

    case 'OPEN_VIEW':
      return {
        ...state,
        windows: state.windows.map((w) =>
          w.id === action.id ? { ...w, view: action.view, activePage: 'content' } : w,
        ),
      }

    case 'CLOSE_VIEW':
      return {
        ...state,
        windows: state.windows.map((w) =>
          w.id === action.id ? { ...w, view: undefined, activePage: 'content' } : w,
        ),
      }

    case 'UPDATE_SETTINGS': {
      const next = { ...state.settings[action.id], ...action.settings }
      try {
        localStorage.setItem(`app-settings-${action.id}`, JSON.stringify(next))
      } catch {
        // Settings still work for this session when storage is unavailable.
      }
      return { ...state, settings: { ...state.settings, [action.id]: next } }
    }

    default:
      return state
  }
}

interface WindowManagerValue {
  windows: WindowState[]
  open: (id: AppId) => void
  /** Open a window centered in the desktop area (shrunk to fit if needed). */
  openCentered: (id: AppId) => void
  close: (id: AppId) => void
  focus: (id: AppId) => void
  minimize: (id: AppId) => void
  move: (id: AppId, position: Point) => void
  resize: (id: AppId, size: Size) => void
  /** Green traffic light: fill the screen below the menu bar, or restore. */
  toggleMaximize: (id: AppId) => void
  isOpen: (id: AppId) => boolean
  activeAppId: AppId | null
  settings: Record<AppId, AppSettings>
  openSettings: (id: AppId) => void
  closeSettings: (id: AppId) => void
  /** Switch tabs: 'content', 'settings', or an extra tab's id. */
  setPage: (id: AppId, page: string) => void
  /** Open (or switch to) an extra tab in an app's window, opening the window if needed. */
  openTab: (id: AppId, tab: WindowTab) => void
  closeTab: (id: AppId, tabId: string) => void
  /** Show a page (e.g. one project) in place of the app's main content. */
  openView: (id: AppId, view: WindowView) => void
  /** Go back from that page to the app's main content. */
  closeView: (id: AppId) => void
  updateSettings: (id: AppId, settings: Partial<AppSettings>) => void
}

const WindowManagerContext = createContext<WindowManagerValue | null>(null)

export function WindowManagerProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(reducer, undefined, createInitialState)

  const value = useMemo<WindowManagerValue>(() => {
    const findApp = (id: AppId) => APPS.find((a) => a.id === id)!
    return {
      windows: state.windows,
      settings: state.settings,
      activeAppId:
        state.windows
          .filter((w) => !w.minimized)
          .reduce<WindowState | null>((top, w) => (!top || w.z > top.z ? w : top), null)?.id ?? null,
      open: (id) => dispatch({ type: 'OPEN', app: findApp(id) }),
      openCentered: (id) => {
        const app = findApp(id)
        const { position: area, size: screen } = screenBounds()
        const size = {
          width: Math.min(app.defaultSize.width, screen.width),
          height: Math.min(app.defaultSize.height, screen.height),
        }
        const position = {
          x: Math.round((screen.width - size.width) / 2),
          y: Math.round(area.y + (screen.height - size.height) / 2),
        }
        dispatch({ type: 'OPEN', app, position, size })
      },
      close: (id) => dispatch({ type: 'CLOSE', id }),
      focus: (id) => dispatch({ type: 'FOCUS', id }),
      minimize: (id) => dispatch({ type: 'MINIMIZE', id }),
      move: (id, position) => dispatch({ type: 'MOVE', id, position }),
      resize: (id, size) => dispatch({ type: 'RESIZE', id, size }),
      toggleMaximize: (id) => dispatch({ type: 'TOGGLE_MAXIMIZE', id, bounds: screenBounds() }),
      isOpen: (id) => state.windows.some((w) => w.id === id && !w.minimized),
      openSettings: (id) => dispatch({ type: 'OPEN_SETTINGS', id }),
      closeSettings: (id) => dispatch({ type: 'CLOSE_SETTINGS', id }),
      setPage: (id, page) => dispatch({ type: 'SET_PAGE', id, page }),
      openTab: (id, tab) => {
        dispatch({ type: 'OPEN', app: findApp(id) })
        dispatch({ type: 'OPEN_TAB', id, tab })
      },
      closeTab: (id, tabId) => dispatch({ type: 'CLOSE_TAB', id, tabId }),
      openView: (id, view) => {
        dispatch({ type: 'OPEN', app: findApp(id) })
        dispatch({ type: 'OPEN_VIEW', id, view })
      },
      closeView: (id) => dispatch({ type: 'CLOSE_VIEW', id }),
      updateSettings: (id, settings) => dispatch({ type: 'UPDATE_SETTINGS', id, settings }),
    }
  }, [state])

  return (
    <WindowManagerContext.Provider value={value}>
      {children}
    </WindowManagerContext.Provider>
  )
}

/** Typed hook that guarantees the provider is present. */
export function useWindowManager(): WindowManagerValue {
  const ctx = useContext(WindowManagerContext)
  if (!ctx) {
    throw new Error('useWindowManager must be used within a WindowManagerProvider')
  }
  return ctx
}
