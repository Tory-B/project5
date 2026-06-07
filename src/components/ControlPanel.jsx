function ControlPanel({ totalCount }) {
  return (
    <header className="hero panel">
      <div className="hero-head">
        <div>
          <p className="eyebrow">4주차 미션</p>
          <h1>아기 사자 인터랙티브 대시보드</h1>
          <p className="subtitle">
          </p>
        </div>

        <div className="count-card">
          <span>총 인원</span>
          <strong id="countText">총 {totalCount}명</strong>
        </div>
      </div>

      <div className="toolbar">
        <div className="toolbar-row">
          <button type="button" className="btn btn-primary">아기 사자 추가</button>
          <button type="button" className="btn btn-ghost">마지막 아기 사자 삭제</button>
        </div>

        <div className="toolbar-row fetch-row">
          <button type="button" className="btn btn-secondary">랜덤 1명 추가</button>
          <button type="button" className="btn btn-secondary">랜덤 5명 추가</button>
          <button type="button" className="btn btn-secondary">전체 새로고침</button>

          <div className="status-box" aria-live="polite">
            <span id="statusText" className="status status-ready">준비 완료</span>
            <button type="button" id="retryBtn" className="btn btn-retry hidden">재시도</button>
          </div>
        </div>

        <div className="options-grid">
          <label className="field compact">
            <span>파트</span>
            <select defaultValue="all">
              <option value="all">전체</option>
              <option value="Frontend">Frontend</option>
              <option value="Backend">Backend</option>
              <option value="Design">Design</option>
            </select>
          </label>

          <label className="field compact">
            <span>정렬</span>
            <select defaultValue="latest">
              <option value="latest">최신추가순</option>
              <option value="name">이름순</option>
            </select>
          </label>

          <label className="field compact search-field">
            <span>검색</span>
            <input type="text" placeholder="이름으로 검색" />
          </label>
        </div>
      </div>

      <section className="panel form-panel hidden">
        <form>
          <div className="form-grid">
            <label className="field">
              <span>이름</span>
              <input type="text" placeholder="예: 홍아기사자" />
            </label>

            <label className="field">
              <span>파트</span>
              <select defaultValue="">
                <option value="">파트 선택</option>
                <option value="Frontend">Frontend</option>
                <option value="Backend">Backend</option>
                <option value="Design">Design</option>
              </select>
            </label>

            <label className="field full">
              <span>관심 기술 (쉼표로 구분)</span>
              <input type="text" placeholder="예: JavaScript, React, HTML/CSS" />
            </label>

            <label className="field full">
              <span>한 줄 소개 (요약 카드)</span>
              <input type="text" placeholder="예: 3주차 DOM 조작 연습 중!" />
            </label>

            <label className="field full">
              <span>자기소개 (상세 카드)</span>
              <textarea
                rows="5"
                placeholder="예: HTML/CSS로 구조를 만들고, JS로 화면을 바꾸는 흐름을 연습하고 있습니다."
              />
            </label>

            <label className="field">
              <span>Email</span>
              <input type="text" placeholder="예: lion@example.com" />
            </label>

            <label className="field">
              <span>Phone</span>
              <input type="text" placeholder="예: 010-1234-5678" />
            </label>

            <label className="field full">
              <span>Website</span>
              <input type="text" placeholder="예: https://example.com" />
            </label>

            <label className="field full">
              <span>한 마디</span>
              <input type="text" placeholder="예: 데이터 바꾸면 화면도 바뀐다!" />
            </label>
          </div>

          <div className="form-actions">
            <button type="button" className="btn btn-secondary">랜덤 값 채우기</button>
            <button type="button" className="btn btn-primary">추가하기</button>
            <button type="button" className="btn btn-ghost">취소</button>
          </div>
        </form>
      </section>
    </header>
  );
}

export default ControlPanel;