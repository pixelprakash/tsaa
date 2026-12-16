import { Layout } from './components.jsx'
import { founders, profilePath } from './founders.js'
import { plain } from './i18n.js'
import About from './pages/About.jsx'
import Exhibitions from './pages/Exhibitions.jsx'
import Founder from './pages/Founder.jsx'
import Home from './pages/Home.jsx'
import Contact from './pages/Contact.jsx'
import Join from './pages/Join.jsx'
import Media from './pages/Media.jsx'
import Museum from './pages/Museum.jsx'
import NotFound from './pages/NotFound.jsx'

const pages = {
  '/b/': Home,
  '/b/exhibitions/': Exhibitions,
  '/b/museum/': Museum,
  '/b/media/': Media,
  '/b/about/': About,
  '/b/contact/': Contact,
  '/b/join/': Join,
}

export default function App({ path: address }) {
  const path = plain(address)
  const founder = founders.find((f) => profilePath(f.id) === path)
  const Page = pages[path] ?? NotFound
  return <Layout path={path}>{founder ? <Founder founder={founder} /> : <Page />}</Layout>
}
