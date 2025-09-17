"use client"

import { useState } from "react"
import cat1 from "../assets/cat1.jpg"

function Portfolio1() {
  const [isImageClicked, setIsImageClicked] = useState(false)

  const handleImageClick = () => {
    setIsImageClicked(true)
  }

  const handleCloseModal = () => {
    setIsImageClicked(false)
  }

  return (
    <div className="page-container">
      <h1 className="page-header">Portfolio 1</h1>
      <div className="page-content">
        <p>첫 번째 포트폴리오 프로젝트입니다.</p>
      </div>
      <div className="portfolio-image-container">
        <img
          src={cat1 || "/placeholder.svg"}
          alt="스핑크스 고양이"
          className="portfolio-image"
          onClick={handleImageClick}
          style={{ cursor: "pointer" }}
        />
      </div>

      {isImageClicked && (
        <div className="image-modal" onClick={handleCloseModal}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <span className="close-button" onClick={handleCloseModal}>
              &times;
            </span>
            <img src={cat1 || "/placeholder.svg"} alt="스핑크스 고양이 확대" className="modal-image" />
            <p className="modal-text">이것은 스핑크스 고양이 입니다.</p>
          </div>
        </div>
      )}
    </div>
  )
}

export default Portfolio1
