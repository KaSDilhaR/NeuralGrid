import { useState } from 'react'
import Navbar from './components/Navbar'
import Landing from './pages/Landing'
import Marketplace from './pages/Marketplace'
import Provider from './pages/Provider'
import Consumer from './pages/Consumer'
import LiveData from './pages/LiveData'
import Footer from './components/Footer'
import { ToastContainer } from './components/UIUtils'

function App() {
  const [currentPage, setCurrentPage] = useState('landing')

  const navigate = (page) => {
    setCurrentPage(page)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const renderPage = () => {
    switch (currentPage) {
      case 'landing':     return <Landing navigate={navigate} />
      case 'marketplace': return <Marketplace navigate={navigate} />
      case 'provider':    return <Provider navigate={navigate} />
      case 'consumer':    return <Consumer navigate={navigate} />
      case 'live':        return <LiveData navigate={navigate} />
      default:            return <Landing navigate={navigate} />
    }
  }

  return (
    <div className="page">
      <Navbar currentPage={currentPage} navigate={navigate} />
      <main className="page-content">
        <div key={currentPage} className="page-transition-enter">
          {renderPage()}
        </div>
      </main>
      <Footer navigate={navigate} />
      <ToastContainer />
    </div>
  )
}

export default App
