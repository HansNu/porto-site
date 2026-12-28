import { useEffect, useState } from 'react'
import { nav } from './content'

// Index of the nav item whose section is currently being read.
export function useActiveSection() {
  const [active, setActive] = useState(0)

  useEffect(() => {
    const topOf = (href: string) =>
      document.getElementById(href.slice(1))?.getBoundingClientRect().top ?? Infinity

    function findActive() {
      const { scrollHeight, clientHeight } = document.documentElement
      if (window.scrollY <= 0) return 0

      // At the end of the page, short sections can't scroll to the top. Trust the link
      // that was clicked if its section is in view, otherwise it's the last section.
      if (window.scrollY + clientHeight >= scrollHeight - 2) {
        const clicked = nav.findIndex((item) => item.href === window.location.hash)
        const clickedItem = nav[clicked]
        return clickedItem && topOf(clickedItem.href) > -2 ? clicked : nav.length - 1
      }

      // Otherwise it's the last section to have passed the reading line.
      const readingLine = clientHeight * 0.45
      return Math.max(nav.findLastIndex((item) => topOf(item.href) <= readingLine), 0)
    }

    const update = () => setActive(findActive())

    update()
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    window.addEventListener('hashchange', update)
    return () => {
      window.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
      window.removeEventListener('hashchange', update)
    }
  }, [])

  return active
}
