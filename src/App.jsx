import ControlPanel from "./components/ControlPanel";
import SummaryCard from "./components/SummaryCard";
import DetailCard from "./components/DetailCard";
import { lions } from "./data/lions";

function App() {
  return (
    <main className="page">
      <ControlPanel totalCount={lions.length} />

      <section className="panel section-block">
        <div className="section-head">
          <h2>아기 사자 자기소개 요약 카드</h2>
          <p>현재 보기 옵션에 맞는 카드만 보여줘.</p>
        </div>

        <div className="summary-grid">
          {lions.map((lion) => (
            <SummaryCard key={lion.id} lion={lion} />
          ))}
        </div>
      </section>

      <section className="panel section-block">
        <div className="section-head">
          <h2>상세 자기소개 정보</h2>
          <p>아래 카드들은 요약 카드와 같은 순서로 보여줘.</p>
        </div>

        <div className="detail-list">
          {lions.map((lion) => (
            <DetailCard key={lion.id} lion={lion} />
          ))}
        </div>
      </section>
    </main>
  );
}

export default App;