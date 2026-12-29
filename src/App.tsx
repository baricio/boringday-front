import './App.css'
import { ExperienceCard } from './components/experience/ExperienceCard.tsx'
import { Layout } from './components/layout/Layout.tsx'

function App() {
  return (
    <Layout>
      <ExperienceCard
        title="Viagem ao centro da terra!"
        imageUrl="https://picsum.photos/1600/838"
        imageAlt="Viagem ao centro da terra"
        href="#"
      />
    </Layout>
  )
}

export default App
