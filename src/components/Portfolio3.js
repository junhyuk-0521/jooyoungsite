function Portfolio3() {
  return (
    <div className="page-container">
      <h1 className="page-header">Portfolio 3</h1>
      <div className="page-content">
        <p>세 번째 포트폴리오 프로젝트입니다.</p>
      </div>
      <div className="portfolio-image-container">
        <div className="portfolio-placeholder">
          <p>여기에 이미지를 추가하세요</p>
          <p style={{ fontSize: "0.9rem", marginTop: "10px" }}>
            이미지 파일을 src/assets 폴더에 넣고 import하여 사용할 수 있습니다.
          </p>
        </div>
      </div>
    </div>
  )
}

export default Portfolio3
