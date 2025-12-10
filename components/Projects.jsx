import { useState } from 'react'
import ProjectModal from './ProjectModal'

const PROJECTS = [
  {
    id: 'loadlink',
    title: 'LoadLink',
    subtitle: 'Winner — VELS Hackathon (1-month)',
    image: '/assets/project-placeholder-1.jpg',
    overview: 'Research-led logistics matching platform.',
    highlights: ['Field interviews with drivers', 'AI route optimization', 'e-POD & tracking'],
    skills: ['Product strategy','Field research','Figma prototype'],
    artifactsText: 'LoadLink PDF and screenshots (uploaded)'
  },
  {
    id: 'turfon',
    title: 'TurfOn',
    subtitle: 'Top-10 Innovators — Alliance University',
    image: '/assets/turfon-cover.jpg',
    overview: 'Turf booking marketplace with owner dashboard and multi-role experience (User, Venue Manager, Super Admin).',
    highlights: ['Revenue model development', 'GTM & user acquisition plan', 'Wireframes and multi-page UI', 'Venue & admin dashboards'],
    skills: ['Marketing strategy','Revenue modeling','Product thinking','Visily/Figma prototyping'],
    artifactsText: 'Interactive prototype available (Visily).',
    externalLink: 'https://app.visily.ai/projects/d5937510-b713-4da5-b2b1-5a51ad0f4cf9/boards/2005094',
    gallery: ['/assets/turfon-cover.jpg','/assets/turfon-dashboard.jpg','/assets/turfon-screen-3.jpg','/assets/turfon-screen-4.jpg']
  },
  {
    id: 'resumevault',
    title: 'ResumeVault',
    subtitle: 'Top 8 — VIT Hackathon',
    image: '/assets/project-placeholder-1.jpg',
    overview: 'Resume tailoring & interview preparation platform.',
    highlights: ['JD matching','Interview modules','Prototype'],
    skills: ['Product features','Figma flows','Pitching'],
    artifactsText: 'Figma prototype link (https://www.figma.com/make/nxgnArqXb1I2RjqLh0Djhs/DGSOM-Resume-Vault-Platform?node-id=0-1&p=f&t=BQroRdMiZo1w1NK7-0)'
  },
  {
    id: 'nubcutz',
    title: 'nub.cutz',
    subtitle: 'Digital Branding & Content Growth',
    image: '/assets/nubcutz-thumb.jpg',
    overview: "Creator project: 7K+ follower Instagram page focused on high-engagement edits using film/media clips.",
    highlights: ['Grew to 7K followers','Content optimization','Visual branding'],
    skills: ['Digital branding','Content strategy','Audience analytics'],
    artifactsText: 'Instagram link and thumbnails.',
    externalLink: 'https://instagram.com/nub.cutz'
  }
]

export default function Projects(){
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState(null)

  function openModal(project){
    setActive(project)
    setOpen(true)
  }

  return (
    <section id="projects" className="mt-12">
      <h2 className="text-2xl font-semibold">Featured Projects</h2>
      <p className="text-white/70 mt-2">Click any project to explore details</p>

      <div className="mt-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {PROJECTS.map(p => (
          <div key={p.id} onClick={() => openModal(p)} className="cursor-pointer p-4 rounded-xl border border-white/5 bg-gradient-to-b from-[#0f1115] to-transparent hover:scale-105 transition-transform">
            <img src={p.image} alt={p.title} className="w-full h-36 object-cover rounded-md" />
            <h3 className="mt-3 font-medium">{p.title}</h3>
            <p className="text-sm text-white/70">{p.subtitle}</p>
          </div>
        ))}
      </div>

      <ProjectModal isOpen={open} project={active} closeModal={()=>setOpen(false)} />
    </section>
  )
}