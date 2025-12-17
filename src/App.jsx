import { useState } from 'react'
// import reactLogo from './assets/react.svg'
// import viteLogo from '/vite.svg'
import './App.css'
import Heropage from './Components/Heropage/Heropage'
import Header from './Components/Header/Header'
import SearchBar from './Components/Navsearch/Navsearch'

function App() {
  const [count, setCount] = useState(0)
  return (
    <>
    <Header />
    <SearchBar />
     <Heropage />
      
    </>
  )
}

export default App
