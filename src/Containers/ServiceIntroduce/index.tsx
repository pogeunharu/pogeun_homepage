import { useNavigate } from "react-router-dom";
import "./Service.css";

const Service = () => {
  const navigate = useNavigate();
  return (
    <div className="service-page">
      {/* =========================
          HERO
      ========================= */}
      <section className="service-hero">
        <div className="service-hero-overlay">
          <div className="service-hero-content">
            <p className="service-hero-subtitle">산모·신생아 건강관리 서비스</p>

            <h1>
              출산 후의 소중한 시간,
              <br />
              <strong>포근하게 함께합니다.</strong>
            </h1>

            <p className="service-hero-description">
              산모님의 편안한 회복과
              <br />
              아기의 건강한 시작을 위한 맞춤형 돌봄
            </p>
          </div>
        </div>
      </section>

      {/* =========================
          INTRO
      ========================= */}
      <section className="service-section service-intro">
        <div className="service-container">
          <div className="section-title">
            <span>POGEUN SERVICE</span>

            <h2>
              산모와 아기의 일상에
              <br />
              <strong>따뜻한 돌봄을 더합니다.</strong>
            </h2>

            <p>
              포근은 산모·신생아 건강관리 서비스를 통해
              <br />
              출산 후 산모님의 회복과 아기의 건강한 성장을 돕습니다.
            </p>
          </div>

          <div className="service-card-grid">
            <div className="service-card">
              <div className="service-card-number">01</div>
              <div className="service-card-icon">♡</div>

              <h3>산모 건강관리</h3>

              <p>
                산후 회복을 위한 건강관리와
                <br />
                편안한 일상을 도와드립니다.
              </p>
            </div>

            <div className="service-card">
              <div className="service-card-number">02</div>
              <div className="service-card-icon">○</div>

              <h3>신생아 건강관리</h3>

              <p>
                수유와 목욕 등 신생아의
                <br />
                건강한 생활을 세심하게 돌봅니다.
              </p>
            </div>

            <div className="service-card">
              <div className="service-card-number">03</div>
              <div className="service-card-icon">⌂</div>

              <h3>생활지원</h3>

              <p>
                산모와 아기가 편안하게 지낼 수 있도록
                <br />
                기본적인 생활환경을 관리합니다.
              </p>
            </div>

            <div className="service-card">
              <div className="service-card-number">04</div>
              <div className="service-card-icon">✦</div>

              <h3>맞춤형 돌봄</h3>

              <p>
                출산 유형과 가정의 상황에 맞춰
                <br />
                필요한 서비스를 안내해드립니다.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* =========================
          PROCESS
      ========================= */}
      <section className="service-section process-section">
        <div className="service-container">
          <div className="section-title">
            <span>HOW TO USE</span>

            <h2>
              포근 서비스는
              <br />
              <strong>이렇게 시작됩니다.</strong>
            </h2>

            <p>
              상담부터 서비스 시작까지
              <br />
              필요한 과정을 차근차근 안내해드립니다.
            </p>
          </div>

          <div className="service-process-list">
            {/* 01 */}
            <div className="process-item">
              <div className="process-number">01</div>

              <div className="process-content">
                <h3>상담 신청</h3>

                <p>
                  산모님의 출산 예정일과
                  <br />
                  희망 서비스 내용을 확인합니다.
                </p>
              </div>
            </div>

            <div className="process-line" />

            {/* 02 */}
            <div className="process-item">
              <div className="process-number">02</div>

              <div className="process-content">
                <h3>정부지원 확인</h3>

                <p>
                  정부지원 대상 여부와
                  <br />
                  지원 내용을 확인합니다.
                </p>
              </div>
            </div>

            <div className="process-line" />

            {/* 03 */}
            <div className="process-item">
              <div className="process-number">03</div>

              <div className="process-content">
                <h3>서비스 선택</h3>

                <p>
                  출산 유형과 이용기간에 따라
                  <br />
                  적합한 서비스를 선택합니다.
                </p>
              </div>
            </div>

            <div className="process-line" />

            {/* 04 */}
            <div className="process-item">
              <div className="process-number">04</div>

              <div className="process-content">
                <h3>일정 조율</h3>

                <p>
                  출산 예정일과 산모님의
                  <br />
                  희망 일정에 맞춰 조율합니다.
                </p>
              </div>
            </div>

            <div className="process-line" />

            {/* 05 */}
            <div className="process-item">
              <div className="process-number">05</div>

              <div className="process-content">
                <h3>서비스 시작</h3>

                <p>
                  산모님과 아기의 편안한 일상을 위해
                  <br />
                  포근한 돌봄을 시작합니다.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =========================
          GOVERNMENT SUPPORT
      ========================= */}
      <section className="service-section support-section">
        <div className="service-container">
          <div className="section-title">
            <span>GOVERNMENT SUPPORT</span>

            <h2>
              정부지원 바우처로
              <br />
              <strong>산후관리 비용 부담을 덜어보세요.</strong>
            </h2>

            <p>
              산모·신생아 건강관리 서비스는 정부지원 바우처를 통해
              <br />
              서비스 이용에 필요한 비용을 지원받을 수 있습니다.
            </p>
          </div>

          <div className="support-info-grid">
            <div className="support-info-card">
              <span>01</span>

              <h3>정부지원</h3>

              <p>
                출산 유형과 소득구간,
                <br />
                이용기간 등에 따라
                <br />
                정부지원금이 달라집니다.
              </p>
            </div>

            <div className="support-info-card">
              <span>02</span>

              <h3>서비스 기간</h3>

              <p>
                단축·표준·연장 서비스 중
                <br />
                필요한 기간을 선택하여
                <br />
                이용할 수 있습니다.
              </p>
            </div>

            <div className="support-info-card">
              <span>03</span>

              <h3>본인부담금</h3>

              <p>
                서비스 가격에서
                <br />
                정부지원금을 제외한 금액을
                <br />
                본인이 부담합니다.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* =========================
          SERVICE TYPES
      ========================= */}
      <section className="service-section type-section">
        <div className="service-container">
          <div className="section-title">
            <span>SERVICE TYPE</span>

            <h2>
              출산 유형에 따라
              <br />
              <strong>맞춤형 서비스를 제공합니다.</strong>
            </h2>
          </div>

          <div className="type-grid">
            <div className="type-card">
              <span className="type-number">01</span>

              <h3>단태아</h3>

              <p>
                첫째아부터 셋째아 이상까지
                <br />
                출산 순위에 따른 서비스
              </p>
            </div>

            <div className="type-card">
              <span className="type-number">02</span>

              <h3>쌍태아</h3>

              <p>
                쌍둥이 가정을 위한
                <br />
                맞춤형 건강관리 서비스
              </p>
            </div>

            <div className="type-card">
              <span className="type-number">03</span>

              <h3>삼태아</h3>

              <p>
                세 쌍둥이 가정을 위한
                <br />
                맞춤형 건강관리 서비스
              </p>
            </div>

            <div className="type-card">
              <span className="type-number">04</span>

              <h3>사태아 이상</h3>

              <p>
                다태아 가정의 상황에 맞춘
                <br />
                전문적인 건강관리 서비스
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* =========================
          BASIC SERVICE
      ========================= */}
      <section className="service-section basic-section">
        <div className="service-container">
          <div className="section-title">
            <span>BASIC SERVICE</span>

            <h2>
              포근이 함께하는
              <br />
              <strong>일상의 돌봄</strong>
            </h2>
          </div>

          <div className="basic-grid">
            <div className="basic-box">
              <div className="basic-image">
                <img src="/images/service-mother.png" alt="산모 건강관리" />
              </div>

              <div className="basic-content">
                <span>01</span>

                <h3>산모 건강관리</h3>

                <ul>
                  <li>산모 식사 준비</li>
                  <li>산후 회복 지원</li>
                  <li>산모 생활 지원</li>
                </ul>
              </div>
            </div>

            <div className="basic-box">
              <div className="basic-image">
                <img src="/images/service-baby.png" alt="신생아 건강관리" />
              </div>

              <div className="basic-content">
                <span>02</span>

                <h3>신생아 건강관리</h3>

                <ul>
                  <li>신생아 목욕</li>
                  <li>수유 및 수유 보조</li>
                  <li>신생아 생활관리</li>
                </ul>
              </div>
            </div>

            <div className="basic-box">
              <div className="basic-image">
                <img src="/images/service-home.png" alt="생활지원" />
              </div>

              <div className="basic-content">
                <span>03</span>

                <h3>생활지원</h3>

                <ul>
                  <li>산모·신생아 세탁물 관리</li>
                  <li>기본적인 생활공간 정리</li>
                  <li>쾌적한 돌봄환경 관리</li>
                </ul>
              </div>
            </div>
          </div>

          <p className="basic-notice">
            ※ 산모·신생아 외 다른 가족에 대한 돌봄이나 일반적인 가사활동은 기본
            서비스에 포함되지 않을 수 있으며, 필요한 경우 별도 상담을 통해
            안내드립니다.
          </p>
        </div>
      </section>

      {/* =========================
          CTA
      ========================= */}
      <section className="service-cta">
        <div className="service-cta-inner">
          <span>POGEUN</span>

          <h2>
            산후관리,
            <br />
            포근과 함께하세요.
          </h2>

          <p>
            서비스 이용방법과 비용이 궁금하시다면
            <br />
            편하게 상담해주세요.
          </p>

          <button
            type="button"
            onClick={() => {
              navigate("/#contact");
            }}
          >
            상담 신청하기
          </button>
        </div>
      </section>
    </div>
  );
};

export default Service;
