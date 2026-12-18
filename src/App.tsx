import './App.css'

function App() {

  return (
    <div className="flex flex-col min-h-screen">
      <header className="flex justify-between items-center p-6 bg-amber-900">
        <h1 className="text-2xl font-bold text-white font-serif">Boring Day 🥱</h1>
      </header>
      <main className="flex flex-1 flex-col items-center bg-amber-50">
        <p className="text-center text-2xl py-7">Viagem ao centro da terra!</p>
        <div className="w-full max-w-[800px] flex flex-col items-center">
          <img src="https://picsum.photos/1600/838" alt="Viagem ao centro da terra" />
          <a href="#" className="mt-4 px-4 py-2 bg-amber-900 text-white rounded">Quero ir</a>
        </div>
      </main>
      <footer className="flex justify-end items-center p-6 bg-amber-900">
        <p className="text-stone-300">© 2024 Boring Day</p>
      </footer>
    </div>
  )
}

export default App
