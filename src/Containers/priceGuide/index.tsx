import "./PriceGuide.css";
import PriceTable from "../PriceTable/Table";

const PriceGuide = () => {
  return (
    <main className="price-guide">
      {/* =========================
          PAGE HEADER
      ========================= */}
      <section className="price-header">
        <div className="price-header-inner">
          <span>PRICE GUIDE</span>

          <h1>
            포근 서비스
            <br />
            <strong>요금 안내</strong>
          </h1>

          <p>
            포근의 서비스 이용요금과
            <br />
            추가요금에 대해 안내해드립니다.
          </p>
        </div>
      </section>

      {/* =========================
          관리사 일과
      ========================= */}
      <section className="routine-section">
        <div className="price-container">
          <div className="price-section-title">
            <span>DAILY ROUTINE</span>

            <h2>관리사 일과</h2>

            <p>
              산모와 신생아의 건강한 하루를 위해
              <br />
              세심하게 함께합니다.
            </p>
          </div>

          <div className="routine-image-wrap">
            <img
              src="/images/routine.png"
              alt="산모·신생아 건강관리사 일과표"
            />
          </div>
        </div>
      </section>
      {/* =========================
          PRICE TABLE
      ========================= */}
      <section className="service-section price-section">
        <div className="service-container">
          <div className="section-title">
            <span>SERVICE PRICE</span>

            <h2>
              서비스 기간 및
              <br />
              <strong>정부지원금 안내</strong>
            </h2>

            <p>
              출산 유형과 서비스 유형에 따른
              <br />
              서비스 기간 및 정부지원금을 확인해보세요.
            </p>
          </div>

          <div className="price-table-box">
            <PriceTable />
          </div>
        </div>
      </section>
      {/* =========================
          추가요금 안내
      ========================= */}
      <section className="extra-fee-section">
        <div className="price-container">
          <div className="price-section-title">
            <span>ADDITIONAL FEE</span>

            <h2>추가요금 안내</h2>

            <p>기본 서비스 외 추가로 발생할 수 있는 요금입니다.</p>
          </div>

          <div className="fee-table-wrap">
            <table className="fee-table">
              <thead>
                <tr>
                  <th>구분</th>
                  <th>
                    일반서비스
                    <br />
                    (출퇴근)
                  </th>
                  <th>
                    스페셜
                    <br />
                    출퇴근형
                  </th>
                  <th>
                    스페셜
                    <br />
                    입주형
                  </th>
                  <th>
                    프리미엄
                    <br />
                    출퇴근형
                  </th>
                  <th>
                    프리미엄
                    <br />
                    입주형
                  </th>
                </tr>
              </thead>

              <tbody>
                <tr>
                  <td>24개월 미만</td>
                  <td>10,000원</td>
                  <td>10,000원</td>
                  <td>15,000원</td>
                  <td>10,000원</td>
                  <td>15,000원</td>
                </tr>

                <tr>
                  <td>큰아이(미취학)</td>
                  <td>10,000원</td>
                  <td>10,000원</td>
                  <td>15,000원</td>
                  <td>5,000원</td>
                  <td>10,000원</td>
                </tr>

                <tr>
                  <td>큰아이(어린이집·유치원)</td>
                  <td>5,000원</td>
                  <td>5,000원</td>
                  <td>10,000원</td>
                  <td>5,000원</td>
                  <td>10,000원</td>
                </tr>

                <tr>
                  <td>큰아이(초등학교 이상)</td>
                  <td>5,000원</td>
                  <td>5,000원</td>
                  <td>10,000원</td>
                  <td>5,000원</td>
                  <td>10,000원</td>
                </tr>

                <tr>
                  <td>
                    가족추가
                    <span>(남편·상주 포함)</span>
                    /1인 기준
                  </td>

                  <td>5,000원</td>
                  <td>5,000원</td>
                  <td>10,000원</td>
                  <td>5,000원</td>
                  <td>10,000원</td>
                </tr>

                <tr>
                  <td>시간추가(평일, 1시간 기준)</td>
                  <td>20,000원</td>
                  <td>20,000원</td>
                  <td>해당사항 없음</td>
                  <td>22,000원</td>
                  <td>해당사항 없음</td>
                </tr>

                <tr>
                  <td>공휴일/일요일/1일추가(1회당)</td>
                  <td>187,500원</td>
                  <td>202,500원</td>
                  <td>330,000원</td>
                  <td>217,500원</td>
                  <td>360,000원</td>
                </tr>

                <tr>
                  <td>신생아(쌍둥이)추가</td>
                  <td>1일 40,000원</td>
                  <td>1일 40,000원</td>
                  <td>1일 50,000원</td>
                  <td>1일 40,000원</td>
                  <td>1일 50,000원</td>
                </tr>
              </tbody>
            </table>
          </div>

          <div className="fee-notice">
            <span>※</span>
            <p>
              추가요금은 서비스 유형 및 이용 조건에 따라 달라질 수 있으며, 상담
              시 정확한 금액을 안내해드립니다.
            </p>
          </div>
        </div>
      </section>
    </main>
  );
};

export default PriceGuide;
