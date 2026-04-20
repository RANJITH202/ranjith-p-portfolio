import Navbar     from './components/Navbar'
import Hero       from './components/Hero'
import About      from './components/About'
import Projects   from './components/Projects'
import Experience from './components/Experience'
import Contact    from './components/Contact'

export default function App() {
  return (
    <>
      <Navbar />
      <Hero />
      <div className="divider"><About /></div>
      <div className="divider"><Projects /></div>
      <div className="divider"><Experience /></div>
      <div className="divider"><Contact /></div>
      <footer style={{textAlign:'center',padding:'28px 5%',borderTop:'1px solid var(--border)',color:'var(--muted)',fontSize:'12px'}}>
        Built with care · Ranjith P · Flutter Developer · Tamil Nadu, India
      </footer>
    </>
  )
}