import { useEffect } from 'react'
import { BEHOLD_SCRIPT_SRC } from '../data/behold'

function loadBeholdScript() {
  if (document.querySelector(`script[src="${BEHOLD_SCRIPT_SRC}"]`)) return
  const script = document.createElement('script')
  script.type = 'module'
  script.src = BEHOLD_SCRIPT_SRC
  document.head.appendChild(script)
}

export function BeholdFeed({ feedId }: { feedId: string }) {
  useEffect(() => {
    loadBeholdScript()
  }, [])

  return (
    <div className="behold-frame mt-6 min-h-[280px] w-full overflow-hidden">
      <behold-widget feed-id={feedId}></behold-widget>
    </div>
  )
}
