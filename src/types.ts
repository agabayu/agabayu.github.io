import type { ComponentType } from 'react'

/** The unique id of every launchable desktop application. */
export type AppId = 'about' | 'skills' | 'projects' | 'contact' | 'welcome' | 'site-info'

/** A screen coordinate / size pair. */
export interface Point {
  x: number
  y: number
}

export interface Size {
  width: number
  height: number
}

/**
 * Static metadata describing an app that can be opened from the desktop.
 * The desktop icons and the window chrome are both generated from this.
 */
export interface AppDefinition {
  id: AppId
  title: string
  /** Path (under /public) of the desktop icon image. */
  icon: string
  /** The React component rendered inside the window body. */
  Component: ComponentType
  /** Default size of the window when first opened. */
  defaultSize: Size
  /** Whether the app should appear as a folder on the desktop. */
  showOnDesktop?: boolean
  /** Renders a page the app opened in place of its main content (see WindowManager `openView`). */
  ViewComponent?: ComponentType<{ viewId: string }>
  /** Renders an extra tab the app opened (see WindowManager `openTab`), e.g. Resume.pdf. */
  TabComponent?: ComponentType<{ tabId: string }>
}

/**
 * One spot a window can show: which tab is active, and which page (if any)
 * the app opened in place of its main content. `tab` is kept so going back
 * to a tab that was since closed can open it again.
 */
export interface WindowLocation {
  page: string
  view?: WindowView
  tab?: WindowTab
}

/** An extra tab in a window's title bar, between the app's own tab and Settings. */
export interface WindowTab {
  id: string
  title: string
}

/** A page an app opened in place of its main content, e.g. one project. */
export interface WindowView {
  id: string
  title: string
}

/** The live, mutable state of a single open window instance. */
export interface WindowState {
  id: AppId
  position: Point
  size: Size
  /** Stacking order — the highest value is the focused window. */
  z: number
  minimized: boolean
  /** 'content', 'settings', or the id of one of `tabs`. */
  activePage: string
  settingsOpen: boolean
  /** A page shown instead of the app's main content; its title replaces the window's. */
  view?: WindowView
  /** Extra tabs the app opened (e.g. Resume.pdf in About Me). */
  tabs: WindowTab[]
  /** Where the window has been, for its ‹ › buttons (like a browser's). */
  history: { back: WindowLocation[]; forward: WindowLocation[] }
  /** Size/position to go back to after the green button filled the screen. */
  restore?: { position: Point; size: Size }
}

export interface AppSettings {
  theme: 'light' | 'dark'
  textSize: number
}
