import { useEffect, useState } from 'react'
import { nav } from './content'

// Index of the nav item whose section is currently being read.
export function useActiveSection() {
  const [active, setActive] = useState(0)

  useEffect(() => {
    function update() {
      const { scrollHeight, clientHeight } = document.documentElement
      // The last section can be too short to reach the reading line, so the page end counts too.
      if (window.scrollY > 0 && window.scrollY + clientHeight >= scrollHeight - 2) {
        setActive(nav.length - 1)
        return
      }
      const readingLine = clientHeight * 0.45
      const current = nav.findLastIndex((item) => {
        const section = document.getElementById(item.href.slice(1))
        return section !== null && section.getBoundingClientRect().top <= readingLine
      })
      setActive(Math.max(current, 0))
    }

    update()
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    return () => {
      window.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
    }
  }, [])

  return active
}
