import Head from 'next/head'
import Header from '../components/Header'
import Hero from '../components/Hero'
import Skills from '../components/Skills'
import Projects from '../components/Projects'
import Experience from '../components/Experience'
import Leadership from '../components/Leadership'
import Footer from '../components/Footer'

export default function Home() {
  return (
    <>
      <Head>
        <title>Sheshathiri D — Portfolio</title>
        <meta name="description" content="Portfolio of Sheshathiri D — MBA Candidate" />
      </Head>
      <div className="min-h-screen bg-bg text-white">
        <Header />
        <main className="max-w-5xl mx-auto px-6 py-12">
          <Hero />
          <Skills />
          <Projects />
          <Experience />
          <Leadership />
        </main>
        <Footer />
      </div>
    </>
  )
}