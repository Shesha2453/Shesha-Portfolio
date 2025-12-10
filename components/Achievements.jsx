import { useState } from 'react'
import { Dialog } from '@headlessui/react'

const PRIMARY = [
  { id: 'vels', title: 'Winner — VELS Hackathon (LoadLink)', subtitle: '1-month hackathon — product-market research & prototype. Winner.' },
  { id: 'alliance', title: 'Top 10 — Alliance University (TurfOn)', subtitle: 'Multi-role marketplace concept; product strategy & GTM planning.' },
  { id: 'vit', title: 'Top 8 — VIT Hackathon (ResumeVault)', subtitle: 'Resume-tailoring & interview-prep prototype; strong pitch.' },
  { id: 'records', title: '2× International Records', subtitle: 'Team records: large-group Tamil poetry and rapid e-certificate completion.' },
  { id: 'marksman', title: 'State-level Marksman · A Grade (NCC B & C)', subtitle: 'Recognized marksman at the state level; awarded A grade in both NCC B & C certificates.' },
  { id: 'abacus', title: 'Abacus & Vedic Maths Excellence', subtitle: 'Abacus (Levels 1–8) and Vedic Maths (Levels 1–4) — district/state competitions.' }
]

const MORE_TEXT = {
  header: 'Additional Achievements & Details',
  paragraphs: [
    '**Sports & Cultural**\n- School cricket team; zonal Shotput & Badminton competitor.\n- Multiple awards for Tamil poetry recitation & public speaking (district/state).',
    '**Academic & Skill Achievements**\n- BA in Hindi; multilingual proficiency (Telugu, Tamil, English, intermediate Hindi).\n- Abacus Levels 1–8; Vedic Maths Levels 1–4.\n- English & Tamil Typewriting certifications.',
    '**Projects & Capstone**\n- Capstone — Happy Steels: mapped financial workflows and proposed automation (Power BI + Excel).\n- Automated Stretcher: CAD design + working prototype.\n- PLA Epoxy Composite Analysis: material testing and failure analysis.',
    '**Certifications**\n- Business Analytics (R & Tableau), Power BI, Advanced Excel, AutoCAD & SolidWorks, Rapid Manufacturing, Digital Marketing.'
  ]
}

export default function Achievements() {
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState(null)

  return (
    <section id="achievements" className="mt-12">
      <h2 className="text-2xl font-semibold">Selected Achievements</h2>
      <p className="text-white/70 mt-2">Key wins, awards, and leadership highlights — click any card to read more.</p>

      <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {PRIMARY.map(item => (
          <button key={item.id} onClick={() => { setActive(item); setOpen(true) }} className="text-left p-4 rounded-xl border border-white/5 bg-gradient-to-b from-[#0f1115] to-transparent hover:scale-105 transition">
            <div className="text-sm text-white/80 font-medium">{item.title}</div>
            <div className="mt-2 text-xs text-white/60">{item.subtitle}</div>
          </button>
        ))}
      </div>

      <div className="mt-6">
        <button onClick={() => setOpen('more')} className="px-4 py-2 rounded-md bg-neon text-black">View more achievements</button>
      </div>

      <Dialog open={!!open} onClose={() => setOpen(false)} className="fixed inset-0 z-50">
        <div className="min-h-screen px-4 text-center">
          <Dialog.Overlay className="fixed inset-0 bg-black/70" />
          <span className="inline-block h-screen align-middle">​</span>
          <div className="inline-block w-full max-w-3xl p-6 my-8 overflow-y-auto text-left align-middle bg-[#0f1115] border border-white/5 rounded-2xl">
            <div className="flex justify-between">
              <div>
                <Dialog.Title className="text-2xl font-semibold text-white">{active ? active.title : MORE_TEXT.header}</Dialog.Title>
                {active && <p className="text-white/70 mt-2">{active.subtitle}</p>}
              </div>
              <button onClick={() => setOpen(false)} className="text-white/60">Close</button>
            </div>

            <div className="mt-6 prose text-white/80">
              {open === 'more'
                ? MORE_TEXT.paragraphs.map((p, i) => <div key={i} className="mb-4 whitespace-pre-line">{p}</div>)
                : active && (
                    <>
                      <h4 className="text-lg font-medium">Details</h4>
                      <p className="mt-2">More context for <strong>{active.title}</strong> can be shown here — team, metrics, artifacts, etc.</p>
                      <ul className="mt-3 list-disc ml-5">
                        <li>Outcome: Winner / Top placement</li>
                        <li>Artifacts: prototype, pitch deck, screenshots</li>
                      </ul>
                    </>
                  )}
            </div>
          </div>
        </div>
      </Dialog>
    </section>
  )
}
