import { Dialog } from '@headlessui/react'
export default function ProjectModal({ isOpen, closeModal, project }) {
  if (!project) return null
  return (
    <Dialog open={isOpen} onClose={closeModal} className="fixed inset-0 z-50 overflow-y-auto">
      <div className="min-h-screen px-4 text-center">
        <Dialog.Overlay className="fixed inset-0 bg-black/70" />
        <span className="inline-block h-screen align-middle" aria-hidden="true">&#8203;</span>
        <div className="inline-block w-full max-w-4xl p-6 my-8 overflow-hidden text-left align-middle transition-all transform bg-[#0f1115] border border-white/5 rounded-2xl">
          <div className="flex items-start justify-between gap-4">
            <div>
              <h3 className="text-2xl font-semibold">{project.title}</h3>
              <p className="mt-2 text-sm text-white/80">{project.subtitle}</p>
            </div>
            <button onClick={closeModal} className="text-white/60 hover:text-white">Close</button>
          </div>

          <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <img src={project.image} alt="project" className="w-full rounded-lg shadow-sm object-cover h-56" />
              <div className="mt-4 prose text-white/80">
                <h4>Overview</h4>
                <p>{project.overview}</p>
                <h4>Highlights</h4>
                <ul>
                  {project.highlights.map((h,idx) => <li key={idx}>{h}</li>)}
                </ul>
              </div>
            </div>
            <div>
              <h4 className="text-lg font-medium">Skills Demonstrated</h4>
              <ul className="list-disc ml-5 mt-2 text-white/80">
                {project.skills.map((s,i) => <li key={i}>{s}</li>)}
              </ul>

              <div className="mt-6">
                <h4 className="text-lg font-medium">Artifacts</h4>
                <p className="text-white/80 mt-2">{project.artifactsText}</p>
                {project.externalLink && (
                  <a href={project.externalLink} target="_blank" rel="noreferrer" className="inline-block mt-4 px-4 py-2 rounded-md border border-white/10">Open Prototype</a>
                )}
              </div>
            </div>
          </div>

          {project.gallery && project.gallery.length > 0 && (
            <div className="mt-6">
              <h4 className="text-lg font-medium">Screenshots</h4>
              <div className="mt-3 flex gap-3 overflow-x-auto py-2">
                {project.gallery.map((g, i) => (
                  <img key={i} src={g} className="h-40 rounded-md object-cover" alt={`screenshot-${i}`} />
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </Dialog>
  )
}