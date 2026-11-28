import { BrowserRouter, Route, Routes } from 'react-router'

// 화면 4개(공고 목록·상세, 로그인, 내 알림 조건)는 CY-11에서 백엔드 API가 확정된 뒤 추가한다.
function Placeholder() {
  return (
    <section className="placeholder">
      <h1>청약 알림</h1>
      <p>서비스 준비 중입니다.</p>
    </section>
  )
}

function SourceFooter() {
  return (
    <footer className="source-footer">
      <p>
        출처:{' '}
        <a href="https://www.applyhome.co.kr" target="_blank" rel="noopener noreferrer">
          한국부동산원 청약홈
        </a>
        ,{' '}
        <a href="https://www.data.go.kr" target="_blank" rel="noopener noreferrer">
          공공데이터포털
        </a>
      </p>
      <p>정확한 일정은 청약홈에서 확인하세요.</p>
    </footer>
  )
}

export default function App() {
  return (
    <BrowserRouter>
      <div className="layout">
        <main className="content">
          <Routes>
            <Route path="*" element={<Placeholder />} />
          </Routes>
        </main>
        <SourceFooter />
      </div>
    </BrowserRouter>
  )
}
