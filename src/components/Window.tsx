import { useDraggable } from '../hooks/useDraggable'
import { RESIZE_HANDLES, useResizable } from '../hooks/useResizable'
import { useWindowManager } from '../context/WindowManager'
import type { AppDefinition, WindowState } from '../types'
import SettingsPanel from './SettingsPanel'
import { useLayoutEffect, useRef, type CSSProperties } from 'react'

interface Props {
  app: AppDefinition
  state: WindowState
}

/**
 * A draggable, focusable application window with macOS "traffic light"
 * controls. The body renders the app's own React component.
 */
export default function Window({ app, state }: Props) {
  const {
    close, closeSettings, closeTab, focus, goBack, goForward, openSettings, minimize, move, resize, setPage, settings, toggleMaximize, updateSettings,
  } = useWindowManager()
  const hasTabs = state.settingsOpen || state.tabs.length > 0
  // A page the app opened (e.g. one project) renames the window's tab.
  const title = state.view?.title ?? app.title
  const { onPointerDown, dragging } = useDraggable({
    position: state.position,
    onMove: (p) => move(app.id, p),
    onStart: () => focus(app.id),
  })
  const { startResize, resizing } = useResizable({
    position: state.position,
    size: state.size,
    onResize: ({ position, size }) => {
      move(app.id, position)
      resize(app.id, size)
    },
    onStart: () => focus(app.id),
  })
  // When a second tab opens, slide the first tab from the centered title spot
  // to its place on the left (and back when it closes). We remember where the
  // title's text sat last time and animate from there to the new spot.
  const titlebarRef = useRef<HTMLElement>(null)
  const firstLabelRef = useRef<HTMLSpanElement>(null)
  const lastLabelLeft = useRef<number | null>(null)
  const lastTabsOpen = useRef(hasTabs)
  useLayoutEffect(() => {
    const bar = titlebarRef.current
    const label = firstLabelRef.current
    if (!bar || !label) return
    const left = label.getBoundingClientRect().left - bar.getBoundingClientRect().left
    const from = lastLabelLeft.current
    const tabsChanged = lastTabsOpen.current !== hasTabs
    lastLabelLeft.current = left
    lastTabsOpen.current = hasTabs
    if (!tabsChanged || from === null || from === left) return
    const moving = (label.closest('.window-tab') as HTMLElement | null) ?? label
    moving.animate(
      [{ transform: `translateX(${from - left}px)` }, { transform: 'none' }],
      { duration: 280, easing: 'cubic-bezier(0.2, 0.8, 0.2, 1)' },
    )
  }, [hasTabs, state.size.width, state.minimized])

  // Each page keeps its own scroll position (the body is shared, so remember
  // where the main content was and put it back after going back from a page
  // or closing Settings). A newly opened page starts at the top.
  const bodyRef = useRef<HTMLDivElement>(null)
  const scrollByPage = useRef<Record<string, number>>({})
  const pageKey = state.activePage === 'content' && state.view ? `view:${state.view.id}` : state.activePage
  useLayoutEffect(() => {
    if (!bodyRef.current) return
    bodyRef.current.scrollTop = pageKey.startsWith('view:') ? 0 : scrollByPage.current[pageKey] ?? 0
  }, [pageKey])

  if (state.minimized) return null

  const Body = app.Component

  return (
    <section
      className={`window${dragging ? ' dragging' : ''}${resizing ? ' resizing' : ''}`}
      style={{
        left: state.position.x,
        top: state.position.y,
        width: state.size.width,
        height: state.size.height,
        zIndex: state.z,
      }}
      onMouseDown={() => focus(app.id)}
      role="dialog"
      aria-label={app.title}
    >
      <header className="window-titlebar" ref={titlebarRef} onPointerDown={onPointerDown}>
        <div className="traffic-lights" data-no-drag>
          <button
            type="button"
            className="light close"
            aria-label="Close window"
            onClick={() => close(app.id)}
          />
          <button
            type="button"
            className="light minimize"
            aria-label="Minimize window"
            onClick={() => minimize(app.id)}
          />
          <button
            type="button"
            className="light maximize"
            aria-label={state.restore ? 'Restore window size' : 'Fit window to screen'}
            onClick={() => toggleMaximize(app.id)}
          />
        </div>
        {/* Back / forward through this window's pages, like a browser. */}
        <div className="window-nav" data-no-drag>
          <button
            type="button"
            className="window-nav-button"
            aria-label="Back"
            title="Back"
            disabled={state.history.back.length === 0}
            onClick={() => goBack(app.id)}
          >
            ‹
          </button>
          <button
            type="button"
            className="window-nav-button"
            aria-label="Forward"
            title="Forward"
            disabled={state.history.forward.length === 0}
            onClick={() => goForward(app.id)}
          >
            ›
          </button>
        </div>
        {hasTabs ? (
          // Several tabs: pills on the left, each with its own ×.
          <div className="window-tabs">
            <button
              type="button"
              data-no-drag
              className={`window-tab${state.activePage === 'content' ? ' active' : ''}`}
              onClick={() => setPage(app.id, 'content')}
            >
              <span className="tab-label" ref={firstLabelRef}>{title}</span>
              <span className="tab-close" role="button" aria-label={`Close ${title}`} onClick={(e) => { e.stopPropagation(); close(app.id) }}>×</span>
            </button>
            {state.tabs.map((tab) => (
              <button
                key={tab.id}
                type="button"
                data-no-drag
                className={`window-tab${state.activePage === tab.id ? ' active' : ''}`}
                onClick={() => setPage(app.id, tab.id)}
              >
                <span className="tab-label">{tab.title}</span>
                <span className="tab-close" role="button" aria-label={`Close ${tab.title}`} onClick={(e) => { e.stopPropagation(); closeTab(app.id, tab.id) }}>×</span>
              </button>
            ))}
            {state.settingsOpen && (
              <button
                type="button"
                data-no-drag
                className={`window-tab${state.activePage === 'settings' ? ' active' : ''}`}
                onClick={() => setPage(app.id, 'settings')}
              >
                <span className="tab-label">Settings</span>
                <span className="tab-close" role="button" aria-label="Close Settings" onClick={(e) => { e.stopPropagation(); closeSettings(app.id) }}>×</span>
              </button>
            )}
          </div>
        ) : (
          // One tab: just a centered title (no highlight, no ×). Part of the
          // draggable title bar.
          <div className="window-title-single">
            <span ref={firstLabelRef}>{title}</span>
          </div>
        )}
        {/* Same as Personal Website → Window Settings in the menu bar. */}
        <button
          type="button"
          data-no-drag
          className={`window-settings-button${state.activePage === 'settings' ? ' active' : ''}`}
          aria-label="Window settings"
          title="Window settings"
          onClick={() => openSettings(app.id)}
        >
          <svg width="17" height="17" viewBox="0 0 24 24" aria-hidden>
            <path
              fill="currentColor"
              fillRule="evenodd"
              d="M10.3 2h3.4l.5 2.6a7.9 7.9 0 0 1 1.9 1.1l2.5-.9 1.7 2.9-2 1.7a8 8 0 0 1 0 2.2l2 1.7-1.7 2.9-2.5-.9a7.9 7.9 0 0 1-1.9 1.1l-.5 2.6h-3.4l-.5-2.6a7.9 7.9 0 0 1-1.9-1.1l-2.5.9-1.7-2.9 2-1.7a8 8 0 0 1 0-2.2l-2-1.7 1.7-2.9 2.5.9a7.9 7.9 0 0 1 1.9-1.1zM12 8.6a3.4 3.4 0 1 0 0 6.8 3.4 3.4 0 0 0 0-6.8z"
            />
          </svg>
        </button>
      </header>

      <div
        ref={bodyRef}
        onScroll={(e) => { scrollByPage.current[pageKey] = e.currentTarget.scrollTop }}
        className={`window-body theme-${settings[app.id].theme}`}
        style={{
          '--app-text-size': `${settings[app.id].textSize}px`,
          '--app-scale': settings[app.id].textSize / 16,
        } as CSSProperties}
      >
        {state.activePage === 'settings' ? (
          <SettingsPanel appId={app.id} settings={settings[app.id]} onChange={(next) => updateSettings(app.id, next)} />
        ) : state.activePage !== 'content' && app.TabComponent ? (
          <app.TabComponent key={state.activePage} tabId={state.activePage} />
        ) : state.view && app.ViewComponent ? (
          <app.ViewComponent key={state.view.id} viewId={state.view.id} />
        ) : (
          <Body />
        )}
      </div>
      {RESIZE_HANDLES.map((corner) => (
        <div
          key={corner}
          className={`window-resize-handle ${corner}`}
          onPointerDown={startResize(corner)}
          aria-hidden="true"
          title="Drag to resize"
        />
      ))}
    </section>
  )
}
