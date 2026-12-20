import { useEffect, useMemo, useState, type FormEvent } from 'react'
import {
  allStaffMembers,
  groupForLocation,
  isValidRefSlug,
  readCustomStaff,
  referralUrlFor,
  slugFromName,
  staffRoster,
  writeCustomStaff,
  type StaffLocation,
  type StaffMember,
} from '../data/staffRoster'
import { APPS_SCRIPT_CODE } from '../lib/appsScript'
import { downloadStaffQrCard, qrDataUrl } from '../lib/staffQrCard'
import {
  getTrackerEndpointUrl,
  isTrackerEndpointConfigured,
  setTrackerEndpointOverride,
  TRACKER_ENDPOINT_URL,
} from '../lib/tracker-config'
import { sendTestScanEvent } from '../lib/tracker'

type PrintMode = 'cards' | 'frontdesk' | null

function StaffCard({
  member,
  featured = false,
}: {
  member: StaffMember
  featured?: boolean
}) {
  const url = referralUrlFor(member.slug)
  const [qr, setQr] = useState('')
  const [copied, setCopied] = useState(false)
  const [downloading, setDownloading] = useState(false)

  useEffect(() => {
    let cancelled = false
    qrDataUrl(url, featured ? 320 : 240).then((data) => {
      if (!cancelled) setQr(data)
    })
    return () => {
      cancelled = true
    }
  }, [featured, url])

  const copyUrl = async () => {
    await navigator.clipboard.writeText(url)
    setCopied(true)
    window.setTimeout(() => setCopied(false), 1600)
  }

  const download = async () => {
    setDownloading(true)
    try {
      await downloadStaffQrCard(member)
    } finally {
      setDownloading(false)
    }
  }

  return (
    <article
      className={`staff-card border bg-ivory p-5 ${
        featured ? 'border-brick md:col-span-2' : 'border-blush'
      }`}
    >
      <p className="font-nav text-[11px] uppercase tracking-[0.16em] text-brick">
        {member.location === 'SLS & MOD' ? 'SLS & MOD' : member.location}
      </p>
      <h3 className="mt-2 font-display text-[1.7rem] font-bold leading-tight">{member.name}</h3>
      <p className="mt-1 font-body text-sm text-charcoal/75">{member.role}</p>
      <div className={`mt-4 flex ${featured ? 'flex-col gap-5 md:flex-row md:items-center' : 'flex-col'}`}>
        <div className="mx-auto bg-ivory p-2">
          {qr ? (
            <img src={qr} alt={`QR code for ${member.name}`} className={featured ? 'h-56 w-56' : 'h-44 w-44'} />
          ) : (
            <div className={featured ? 'h-56 w-56 bg-linen' : 'h-44 w-44 bg-linen'} />
          )}
        </div>
        <div className="min-w-0 flex-1">
          <p className="referral-url mt-3 break-all font-body text-sm text-charcoal/80">{url}</p>
          <div className="no-print mt-4 flex flex-wrap gap-3">
            <button type="button" onClick={copyUrl} className="btn-book">
              {copied ? 'Copied' : 'Copy referral URL'}
            </button>
            <button type="button" onClick={download} className="btn-book-teal" disabled={downloading}>
              {downloading ? 'Preparing PNG…' : 'Download Branded QR Card (PNG)'}
            </button>
          </div>
        </div>
      </div>
    </article>
  )
}

export function StaffQrApp() {
  const [customStaff, setCustomStaff] = useState<StaffMember[]>(() => readCustomStaff())
  const [name, setName] = useState('')
  const [location, setLocation] = useState<StaffLocation>('The MOD Medspa')
  const [formError, setFormError] = useState('')
  const [endpointInput, setEndpointInput] = useState(() => getTrackerEndpointUrl())
  const [configured, setConfigured] = useState(() => isTrackerEndpointConfigured())
  const [testResult, setTestResult] = useState('')
  const [copiedScript, setCopiedScript] = useState(false)
  const [printMode, setPrintMode] = useState<PrintMode>(null)

  const members = useMemo(() => {
    const custom = customStaff.filter(
      (member) => !staffRoster.some((builtIn) => builtIn.slug === member.slug),
    )
    return [...staffRoster, ...custom]
  }, [customStaff])

  const frontDesk = members.filter((member) => member.group === 'frontdesk')
  const modStaff = members.filter((member) => member.group === 'mod')
  const bothStaff = members.filter((member) => member.group === 'both')
  const salonStaff = members.filter((member) => member.group === 'style-lounge')

  useEffect(() => {
    const onAfterPrint = () => {
      document.body.classList.remove('print-cards', 'print-frontdesk')
      setPrintMode(null)
    }
    window.addEventListener('afterprint', onAfterPrint)
    return () => window.removeEventListener('afterprint', onAfterPrint)
  }, [])

  const addCustomStaff = (event: FormEvent) => {
    event.preventDefault()
    const trimmed = name.trim()
    const slug = slugFromName(trimmed)
    if (!trimmed || !isValidRefSlug(slug)) {
      setFormError('Enter a staff name using letters or numbers.')
      return
    }
    if (allStaffMembers().some((member) => member.slug === slug)) {
      setFormError('That referral slug is already on this page.')
      return
    }
    const next: StaffMember = {
      slug,
      name: trimmed,
      location,
      role: 'Added from Staff QR Generator',
      group: groupForLocation(location),
    }
    const updated = [...customStaff, next]
    writeCustomStaff(updated)
    setCustomStaff(updated)
    setName('')
    setFormError('')
  }

  const saveEndpoint = () => {
    setTrackerEndpointOverride(endpointInput)
    setConfigured(isTrackerEndpointConfigured())
    setTestResult('Saved this browser’s tracker URL.')
  }

  const sendTest = () => {
    if (endpointInput.trim()) {
      setTrackerEndpointOverride(endpointInput)
      setConfigured(true)
    }
    const { payload, sent } = sendTestScanEvent(endpointInput.trim() || getTrackerEndpointUrl())
    setTestResult(
      sent
        ? `Sent test scan for Front Desk. session_id ${payload.session_id}`
        : 'Add a Google Apps Script Web App URL first, then send the test event.',
    )
  }

  const copyScript = async () => {
    await navigator.clipboard.writeText(APPS_SCRIPT_CODE)
    setCopiedScript(true)
    window.setTimeout(() => setCopiedScript(false), 1600)
  }

  const printCards = () => {
    document.body.classList.add('print-cards')
    setPrintMode('cards')
    window.setTimeout(() => window.print(), 50)
  }

  const printFrontDesk = () => {
    document.body.classList.add('print-frontdesk')
    setPrintMode('frontdesk')
    window.setTimeout(() => window.print(), 50)
  }

  const frontDeskMember = staffRoster[0]

  return (
    <div className="min-h-svh bg-plaster text-charcoal">
      <header className="no-print border-b-4 border-brick bg-espresso text-ivory">
        <div className="mx-auto max-w-[1180px] px-5 py-8 md:px-8">
          <p className="font-nav text-[11px] uppercase tracking-[0.2em] text-camel">
            Hidden staff page · 417 North Main Street
          </p>
          <h1 className="mt-3 font-display text-[2.15rem] font-bold leading-tight md:text-[2.8rem]">
            Staff QR Generator
          </h1>
          <p className="mt-3 max-w-3xl font-body text-base leading-relaxed text-ivory/85">
            Print mirror cards, download branded PNGs, and test the anonymous referral tracker for
            Empowering Beauty. This page is not linked from the client concierge.
          </p>
        </div>
      </header>

      <main className="mx-auto max-w-[1180px] px-5 py-10 md:px-8">
        <section className="no-print mb-10 flex flex-wrap gap-3">
          <button type="button" onClick={printCards} className="btn-book">
            Print Mirror Cards
          </button>
          <button type="button" onClick={printFrontDesk} className="btn-book-teal">
            Print Front Desk iPad / Counter Sign
          </button>
        </section>

        <section className="print-section">
          <p className="eyebrow">Weekly team goal</p>
          <h2 className="mt-2 font-display text-[1.85rem] font-bold">
            Front Desk (Lobby / Checkout iPad)
          </h2>
          <p className="mt-2 max-w-2xl font-body text-sm leading-relaxed text-charcoal/80">
            Shared card for the lobby and checkout iPad. Every scan uses <code>?ref=frontdesk</code>.
          </p>
          <div className="mt-5 grid gap-5">
            {frontDesk.map((member) => (
              <StaffCard key={member.slug} member={member} featured />
            ))}
          </div>
        </section>

        <section className="print-section mt-12">
          <p className="eyebrow">The MOD Medspa</p>
          <h2 className="mt-2 font-display text-[1.85rem] font-bold">MOD Medspa providers</h2>
          <div className="mt-5 grid gap-5 md:grid-cols-2">
            {modStaff.map((member) => (
              <StaffCard key={member.slug} member={member} />
            ))}
          </div>
        </section>

        <section className="print-section mt-12">
          <p className="eyebrow">Both Locations</p>
          <h2 className="mt-2 font-display text-[1.85rem] font-bold">SLS & MOD</h2>
          <p className="no-print mt-2 max-w-2xl font-body text-sm leading-relaxed text-charcoal/80">
            One shared QR for Lindsey across The Style Lounge Salon and The MOD Medspa.
          </p>
          <div className="mt-5 grid gap-5">
            {bothStaff.map((member) => (
              <StaffCard key={member.slug} member={member} featured />
            ))}
          </div>
        </section>

        <section className="print-section mt-12">
          <p className="eyebrow">The Style Lounge Salon</p>
          <h2 className="mt-2 font-display text-[1.85rem] font-bold">Style Lounge providers</h2>
          <div className="mt-5 grid gap-5 md:grid-cols-2">
            {salonStaff.map((member) => (
              <StaffCard key={member.slug} member={member} />
            ))}
          </div>
        </section>

        <section className="no-print mt-12 border border-blush bg-ivory px-5 py-6">
          <p className="eyebrow">New hire</p>
          <h2 className="mt-2 font-display text-[1.7rem] font-bold">Add Custom Staff QR</h2>
          <form onSubmit={addCustomStaff} className="mt-5 grid gap-4 md:grid-cols-[1fr_1fr_auto] md:items-end">
            <label className="block">
              <span className="font-nav text-[11px] uppercase tracking-[0.14em]">Name</span>
              <input
                value={name}
                onChange={(event) => setName(event.target.value)}
                className="mt-2 min-h-12 w-full border border-blush bg-plaster px-3 font-body"
                placeholder="First name"
              />
            </label>
            <label className="block">
              <span className="font-nav text-[11px] uppercase tracking-[0.14em]">Location</span>
              <select
                value={location}
                onChange={(event) => setLocation(event.target.value as StaffLocation)}
                className="mt-2 min-h-12 w-full border border-blush bg-plaster px-3 font-body"
              >
                <option>The MOD Medspa</option>
                <option>The Style Lounge Salon</option>
                <option>SLS & MOD</option>
                <option>Shared</option>
              </select>
            </label>
            <button type="submit" className="btn-book">
              Generate QR
            </button>
          </form>
          {formError && <p className="mt-3 font-body text-sm text-brick">{formError}</p>}
        </section>

        <section className="no-print mt-12 border border-blush bg-linen px-5 py-6">
          <p className="eyebrow">Google Sheet</p>
          <h2 className="mt-2 font-display text-[1.7rem] font-bold">Google Sheet Tracker Setup & Test</h2>
          <p className="mt-3 font-body text-sm leading-relaxed text-charcoal/80">
            Status:{' '}
            <strong>{configured ? 'Tracker endpoint is configured' : 'TRACKER_ENDPOINT_URL is empty'}</strong>
            {TRACKER_ENDPOINT_URL ? ` · file default is set` : ' · paste the Web App URL below or into src/lib/tracker-config.ts'}
          </p>
          <label className="mt-5 block">
            <span className="font-nav text-[11px] uppercase tracking-[0.14em]">
              Google Apps Script Web App URL
            </span>
            <input
              value={endpointInput}
              onChange={(event) => setEndpointInput(event.target.value)}
              className="mt-2 min-h-12 w-full border border-blush bg-ivory px-3 font-body"
              placeholder="https://script.google.com/macros/s/.../exec"
            />
          </label>
          <div className="mt-4 flex flex-wrap gap-3">
            <button type="button" onClick={saveEndpoint} className="btn-book-teal">
              Save test URL
            </button>
            <button type="button" onClick={sendTest} className="btn-book">
              Send Test Event
            </button>
            <button type="button" onClick={copyScript} className="text-link">
              {copiedScript ? 'Copied Apps Script' : 'Copy Apps Script Code'}
            </button>
          </div>
          {testResult && <p className="mt-3 font-body text-sm text-charcoal/80">{testResult}</p>}
          <pre className="mt-5 max-h-72 overflow-auto bg-espresso p-4 font-mono text-xs leading-relaxed text-ivory">
            {APPS_SCRIPT_CODE}
          </pre>
        </section>
      </main>

      <div className={`print-frontdesk-sign ${printMode === 'frontdesk' ? 'is-printing' : ''}`}>
        <p className="print-kicker">Empowering Beauty · 417 North Main Street</p>
        <h1>Scan to Explore Services & Book</h1>
        <p className="print-name">Front Desk</p>
        <FrontDeskPrintQr member={frontDeskMember} />
        <p className="print-url">{referralUrlFor('frontdesk')}</p>
        <p className="print-note">Mention Front Desk in your Phorest booking notes.</p>
      </div>
    </div>
  )
}

function FrontDeskPrintQr({ member }: { member: StaffMember }) {
  const [qr, setQr] = useState('')
  useEffect(() => {
    qrDataUrl(referralUrlFor(member.slug), 640).then(setQr)
  }, [member.slug])
  return qr ? <img src={qr} alt="Front Desk QR code" className="print-qr" /> : null
}
