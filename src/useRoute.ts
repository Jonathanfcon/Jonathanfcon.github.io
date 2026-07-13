import { useEffect, useState } from 'react'

/*
  A dependency-free hash router. The site stays dependency-free (only react,
  react-dom, tailwind), and hash routing survives a hard refresh on GitHub
  Pages with no 404. The case study lives at `#writing-desk` (the anchor the
  Featured Work CTA already points to); everything else is the home.
*/
export function useRoute() {
  const [hash, setHash] = useState(() => window.location.hash)

  useEffect(() => {
    const onChange = () => setHash(window.location.hash)
    window.addEventListener('hashchange', onChange)
    return () => window.removeEventListener('hashchange', onChange)
  }, [])

  return hash
}

export function goHome() {
  history.pushState(null, '', window.location.pathname + window.location.search)
  window.dispatchEvent(new HashChangeEvent('hashchange'))
}
