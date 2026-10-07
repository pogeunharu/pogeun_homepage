import { useNavigate } from "react-router-dom";
import "./aboutPogeun.css";

const values = [
  {
    number: "01",
    title: "산모를 먼저 생각합니다",
    description:
      "출산 후 몸과 마음이 회복될 수 있도록 산모의 상태를 세심하게 살피고 편안한 휴식을 돕습니다.",
  },
  {
    number: "02",
    title: "아기를 안전하게 돌봅니다",
    description:
      "신생아의 생활 패턴과 상태를 세심하게 살피며 안정적인 일상을 보낼 수 있도록 돕습니다.",
  },
  {
    number: "03",
    title: "가정의 방식을 존중합니다",
    description:
      "모든 가정의 생활 방식과 육아 방식은 다릅니다. 각 가정의 상황과 의견을 존중합니다.",
  },
  {
    number: "04",
    title: "믿을 수 있는 서비스를 제공합니다",
    description:
      "상담부터 서비스 종료까지 산모가 안심할 수 있도록 책임감 있게 관리합니다.",
  },
];

const careItems = [
  {
    title: "산모 케어",
    items: [
      "산후 회복 지원",
      "산모 식사 및 영양관리",
      "수유 지원",
      "산모 위생관리",
    ],
  },
  {
    title: "신생아 케어",
    items: [
      "수유 및 기저귀 관리",
      "신생아 목욕",
      "수면 관리",
      "신생아 생활 관찰",
    ],
  },
];

const process = [
  {
    number: "01",
    title: "상담",
    description: "산모님의 상황과 필요한 서비스를 확인합니다.",
    imageUrl: "/images/ic_phone1.png",
  },
  {
    number: "02",
    title: "맞춤 매칭",
    description: "서비스 내용과 가정의 상황을 고려하여 매칭합니다.",
    imageUrl: "/images/ic_checklist1.png",
  },
  {
    number: "03",
    title: "서비스",
    description: "산모와 아기의 편안한 일상을 세심하게 돌봅니다.",
    imageUrl: "/images/ic_service1.png",
  },
  {
    number: "04",
    title: "소통",
    description: "서비스 중 필요한 사항을 확인하고 함께 해결합니다.",
    imageUrl: "/images/ic_communication1.png",
  },
];

export default function AboutPogeunScreen() {
  const navigate = useNavigate();
  return (
    <main className="pogeun-about">
      {/* HERO */}
      <section className="about-hero">
        <div className="about-hero-overlay" />

        <div className="about-hero-content">
          <p className="about-eyebrow">POGEUN · ABOUT US</p>

          <h1>
            엄마와 아기가
            <br />
            편안한 시간
          </h1>

          <p className="about-hero-description">
            그 시간을 만드는 것,
            <br />
            포근이 가장 중요하게 생각합니다.
          </p>
        </div>

        <div className="hero-scroll">
          <span>SCROLL</span>
          <div className="scroll-line" />
        </div>
      </section>

      {/* INTRO */}
      <section className="about-intro section">
        <div className="section-inner intro-grid">
          <div className="intro-image">
            <div className="image-placeholder">
              <span>POGEUN</span>
            </div>
          </div>

          <div className="intro-content">
            <p className="section-label">ABOUT POGEUN</p>

            <h2>
              포근은
              <br />
              산모와 아기의 일상을
              <br />
              <strong>돌봅니다.</strong>
            </h2>

            <div className="intro-line" />

            <p>
              출산은 기쁜 일이지만 산모에게는 몸과 마음이 회복되어야 하는
              시간이기도 합니다.
            </p>

            <p>
              포근은 산모와 신생아가 익숙한 공간에서 편안하게 회복하고 생활할 수
              있도록 산모·신생아 건강관리 서비스를 제공합니다.
            </p>

            <p>
              정해진 업무만을 수행하는 것이 아니라 산모와 아기의 상황을 세심하게
              살피고, 각 가정에 필요한 도움을 드리는 것을 중요하게 생각합니다.
            </p>
          </div>
        </div>
      </section>

      {/* VALUES */}
      <section className="about-values section">
        <div className="section-inner">
          <div className="section-heading">
            <p className="section-label">OUR VALUES</p>

            <h2>
              포근이 중요하게
              <br />
              생각하는 것
            </h2>
          </div>

          <div className="values-grid">
            {values.map((value) => (
              <article className="value-card" key={value.number}>
                <span className="value-number">{value.number}</span>

                <h3>{value.title}</h3>

                <p>{value.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* CARE */}
      <section className="about-care section">
        <div className="section-inner">
          <div className="care-heading">
            <div>
              <p className="section-label">POGEUN CARE</p>

              <h2>
                엄마와 아기에게
                <br />
                필요한 <strong>세심한 돌봄</strong>
              </h2>
            </div>

            <p className="care-heading-description">
              산모의 회복과 신생아의 건강한 일상을 위해
              <br />
              필요한 서비스를 세심하게 제공합니다.
            </p>
          </div>

          <div className="care-grid">
            {careItems.map((care) => (
              <article className="care-card" key={care.title}>
                <div className="care-card-top">
                  <span className="care-dot" />
                  <h3>{care.title}</h3>
                </div>

                <ul>
                  {care.items.map((item) => (
                    <li key={item}>
                      <span>✓</span>
                      {item}
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* PROCESS */}
      <section className="about-process section">
        <div className="section-inner">
          <div className="section-heading centered">
            <p className="section-label">POGEUN PROCESS</p>

            <h2>
              처음부터 끝까지
              <br />
              <strong>포근하게</strong>
            </h2>

            <p>
              포근은 단순히 관리사를 연결하는 것에서 끝나지 않습니다.
              <br />
              상담부터 서비스까지 함께합니다.
            </p>
          </div>

          <div className="process-list">
            {process.map((item, index) => (
              <div className="process-item" key={item.number}>
                <div className="process-number-about">
                  <img src={item.imageUrl} width={"100%"} />
                </div>

                <div className="process-text">
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </div>

                {index !== process.length - 1 && (
                  <div className="process-arrow">→</div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* MANAGER */}
      <section className="about-manager section">
        <div className="section-inner manager-grid">
          <div className="manager-content">
            <p className="section-label">POGEUN PEOPLE</p>

            <h2>
              좋은 서비스는
              <br />
              <strong>좋은 사람</strong>에서
              <br />
              시작됩니다.
            </h2>

            <div className="manager-line" />

            <p>
              산모와 신생아를 직접 만나는 관리사는 서비스의 가장 중요한
              부분이라고 생각합니다.
            </p>

            <p>
              포근은 관리사의 전문성과 책임감을 중요하게 생각하며, 산모와 아기가
              안심하고 서비스를 이용할 수 있도록 서비스 전반을 세심하게
              관리합니다.
            </p>

            <div className="manager-points">
              <div>
                <strong>전문성</strong>
                <span>필요한 전문성을 갖춘 서비스</span>
              </div>

              <div>
                <strong>책임감</strong>
                <span>산모와 아기의 안전을 최우선으로</span>
              </div>

              <div>
                <strong>소통</strong>
                <span>불편함과 요청사항을 세심하게 확인</span>
              </div>
            </div>
          </div>

          <div className="manager-image">
            <div className="image-placeholder">
              <span>POGEUN CARE</span>
            </div>
          </div>
        </div>
      </section>

      {/* BRAND MESSAGE */}
      <section className="about-message">
        <div className="message-overlay" />

        <div className="message-content">
          <p>OUR PROMISE</p>

          <h2>
            출산 후의 시간이
            <br />
            힘든 기억보다
            <br />
            <strong>따뜻한 기억으로</strong>
            <br />
            남을 수 있도록.
          </h2>

          <span className="message-divider" />

          <p className="message-description">
            엄마가 조금 더 편하게 쉬고,
            <br />
            아기가 조금 더 편안하게 하루를 보내며,
            <br />
            가족이 새로운 일상에 천천히 적응할 수 있도록.
          </p>
        </div>
      </section>

      {/* CTA */}
      <section className="about-contact section">
        <div className="section-inner contact-inner">
          <p className="section-label">CONTACT POGEUN</p>

          <h2>
            포근이
            <br />
            궁금하신가요?
          </h2>

          <p>
            산모님의 상황에 맞는 서비스와
            <br />
            정부지원금 및 이용방법을 상담해드립니다.
          </p>

          {/* <a href="tel:01050743223" className="contact-button">
            <span>전화 상담하기</span>
            <strong>010-5074-3223</strong>
          </a> */}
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
    </main>
  );
}
