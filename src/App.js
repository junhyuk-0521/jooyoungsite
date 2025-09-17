"use client"

import { useState } from "react"
import "./App.css"
import Home from "./components/Home"
import About from "./components/About"
import Contact from "./components/Contact"
import Portfolio1 from "./components/Portfolio1"
import Portfolio2 from "./components/Portfolio2"
import Portfolio3 from "./components/Portfolio3"
import Portfolio4 from "./components/Portfolio4"

function App() {
  const [currentPage, setCurrentPage] = useState("Home")
  const [showPortfolioMenu, setShowPortfolioMenu] = useState(false)
  const [portfolioTimer, setPortfolioTimer] = useState(null)

  const handlePortfolioEnter = () => {
    if (portfolioTimer) {
      clearTimeout(portfolioTimer)
      setPortfolioTimer(null)
    }
    setShowPortfolioMenu(true)
  }

  const handlePortfolioLeave = () => {
    const timer = setTimeout(() => {
      setShowPortfolioMenu(false)
    }, 300) // 300ms 지연
    setPortfolioTimer(timer)
  }

  const renderPage = () => {
    switch (currentPage) {
      case "Home":
        return <Home />
      case "About":
        return <About />
      case "Contact":
        return <Contact />
      case "Portfolio1":
        return <Portfolio1 />
      case "Portfolio2":
        return <Portfolio2 />
      case "Portfolio3":
        return <Portfolio3 />
      case "Portfolio4":
        return <Portfolio4 />
      default:
        return <Home />
    }
  }

  return (
    <div className="App">
      <nav className="navigation">
        <ul className="nav-list">
          <li>
            <button
              className={currentPage === "Home" ? "nav-button active" : "nav-button"}
              onClick={() => setCurrentPage("Home")}
            >
              Home
            </button>
          </li>
          <li>
            <button
              className={currentPage === "About" ? "nav-button active" : "nav-button"}
              onClick={() => setCurrentPage("About")}
            >
              About
            </button>
          </li>
          <li>
            <button
              className={currentPage === "Contact" ? "nav-button active" : "nav-button"}
              onClick={() => setCurrentPage("Contact")}
            >
              Contact
            </button>
          </li>
          <li className="portfolio-container" onMouseEnter={handlePortfolioEnter} onMouseLeave={handlePortfolioLeave}>
            <button className={currentPage.includes("Portfolio") ? "nav-button active" : "nav-button"}>
              Portfolio
            </button>
            {showPortfolioMenu && (
              <ul className="portfolio-submenu" onMouseEnter={handlePortfolioEnter} onMouseLeave={handlePortfolioLeave}>
                <li>
                  <button
                    className={currentPage === "Portfolio1" ? "nav-button active" : "nav-button"}
                    onClick={() => setCurrentPage("Portfolio1")}
                  >
                    Portfolio1
                  </button>
                </li>
                <li>
                  <button
                    className={currentPage === "Portfolio2" ? "nav-button active" : "nav-button"}
                    onClick={() => setCurrentPage("Portfolio2")}
                  >
                    Portfolio2
                  </button>
                </li>
                <li>
                  <button
                    className={currentPage === "Portfolio3" ? "nav-button active" : "nav-button"}
                    onClick={() => setCurrentPage("Portfolio3")}
                  >
                    Portfolio3
                  </button>
                </li>
                <li>
                  <button
                    className={currentPage === "Portfolio4" ? "nav-button active" : "nav-button"}
                    onClick={() => setCurrentPage("Portfolio4")}
                  >
                    Portfolio4
                  </button>
                </li>
              </ul>
            )}
          </li>
        </ul>
      </nav>

      <main className="main-content">{renderPage()}</main>
    </div>
  )
}

export default App
