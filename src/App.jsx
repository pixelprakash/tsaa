import { Layout } from './components.jsx'
import { founders, profilePath } from './founders.js'
import About from './pages/About.jsx'
import Artists from './pages/Artists.jsx'
import Exhibitions from './pages/Exhibitions.jsx'
import Founder from './pages/Founder.jsx'
import Home from './pages/Home.jsx'
import Contact from './pages/Contact.jsx'
import Join from './pages/Join.jsx'
import Media from './pages/Media.jsx'
import Museum from './pages/Museum.jsx'
import NotFound from './pages/NotFound.jsx'

const pages = {
  '/': Home,
  '/artists/': Artists,
  '/exhibitions/': Exhibitions,
  '/museum/': Museum,
  '/media/': Media,
  '/about/': About,
  '/contact/': Contact,
  '/join/': Join,
}

export default function App({ path }) {
  const founder = founders.find((f) => profilePath(f.id) === path)
  const Page = pages[path] ?? NotFound
  return <Layout path={path}>{founder ? <Founder founder={founder} /> : <Page />}</Layout>
}
