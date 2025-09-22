import Navbar from './components/Navbar'
import MainContent from './Page/MainContent'
import './App.css'

function App() {


  return (
    <div className='bg-background container mx-auto px-4 h-screen flex flex-col text-white'>
      <Navbar/>
      <MainContent/>
    </div>
  )
}

export default App
