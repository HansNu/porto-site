import { useRef } from 'react'
import { useActiveSection } from '../useActiveSection'
import { Dial } from './Dial'

const menuButton =
  'fixed right-5 bottom-5 z-10 size-16 rounded-full border border-accent-2 bg-surface font-mono text-sm transition-colors hover:bg-surface-2'

export function Nav() {
  const active = useActiveSection()
  const menu = useRef<HTMLDialogElement>(null)
  const close = () => menu.current?.close()

  return (
    <>
      {/* Wide screens: always visible, in the margin beside the page. */}
      <div className="fixed inset-y-0 right-0 z-10 hidden w-dial items-center dial:flex">
        <Dial radius="132px" active={active} />
      </div>

      {/* Narrower screens: a button opens the same dial. <dialog> handles focus and Escape. */}
      <button
        type="button"
        aria-haspopup="dialog"
        onClick={() => menu.current?.showModal()}
        className={`${menuButton} dial:hidden`}
      >
        Menu
      </button>
      <dialog
        ref={menu}
        aria-label="Menu"
        onClick={(event) => event.target === event.currentTarget && close()}
        className="fixed inset-0 m-0 h-dvh max-h-none w-full max-w-none items-center overflow-hidden bg-transparent text-text backdrop:bg-bg/75 backdrop:backdrop-blur-md open:flex"
      >
        <Dial radius="min(165px, 100vw - 190px)" active={active} onSelect={close} />
        <button type="button" onClick={close} className={menuButton}>
          Close
        </button>
      </dialog>
    </>
  )
}
