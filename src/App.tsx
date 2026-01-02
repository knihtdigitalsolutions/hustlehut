import HustleHutLogo from '/hustle-hut-logo-white-bg.png'
import './App.css'

function App() {

  return (
    <>
      <div className='flex justify-center pt-8 pb-4'>
        <a href="https://hustle-hut.vercel.app" target="_blank">
          <img src={HustleHutLogo} className="h-30 w-30 rounded-md" alt="Hustle Hut logo" />
        </a>
      </div>
      <h1>Welcome to The Hustle Hut</h1>
    </>
  )
}

export default App
