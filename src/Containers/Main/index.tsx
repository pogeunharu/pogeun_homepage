import { useEffect, useRef, useState } from "react";
import PriceScreen from "../price";
import ServiceScreen from "../Service";
import "./Home.css";
import PriceTable from "../PriceTable/Table";
import { REGION_DATA } from "./data";
import { supabase } from "../../lib/supabase";

type Option = {
  value: string;
  label: string;
};
export default function MainScreen() {
  const [isColumn, setIsColumn] = useState(window.innerWidth <= 750);
  const [phone, setPhone] = useState("");
  const [name, setName] = useState("");
  const [contents, setContents] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [isChecked, setIsChecked] = useState(false);
  const [nameError, setNameError] = useState(false);
  const [phoneError, setPhoneError] = useState(false);
  const [regionError, setRegionError] = useState(false);
  const [cityError, setCityError] = useState(false);
  const [selectedRegion, setSelectedRegion] = useState("");
  const [selectedCity, setSelectedCity] = useState("");

  const cities = selectedRegion ? REGION_DATA[selectedRegion] : [];

  const handleRegionChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    if (e.target.value) {
      setRegionError(false);
    }
    setSelectedRegion(e.target.value);
    setSelectedCity("");
  };

  const nameRef = useRef<HTMLInputElement>(null);
  const phoneRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const handleResize = () => {
      setIsColumn(window.innerWidth <= 750);
      console.log(window.innerWidth);
    };

    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  const formatPhoneNumber = (value: string) => {
    const numbers = value.replace(/[^0-9]/g, "");

    if (numbers.length <= 3) {
      return numbers;
    }

    if (numbers.length <= 7) {
      return `${numbers.slice(0, 3)}-${numbers.slice(3)}`;
    }

    return `${numbers.slice(0, 3)}-${numbers.slice(
      3,
      7,
    )}-${numbers.slice(7, 11)}`;
  };

  const onChangeName = (v) => {
    setName(v);
  };

  const onClickSend = async () => {
    if (isLoading) return;

    setIsLoading(true);

    if (!name.trim()) {
      setNameError(true);
      alert("이름을 입력해주세요.");
      setIsLoading(false);
      nameRef.current?.focus();
      return;
    }

    if (!phone.trim()) {
      setPhoneError(true);
      alert("연락처를 입력해주세요.");
      setIsLoading(false);
      phoneRef.current?.focus();
      return;
    }

    if (!selectedCity || !selectedRegion) {
      alert("서비스 지역을 선택해주세요.");
      setIsLoading(false);
      setCityError(true);
      if (!selectedRegion) setRegionError(true);
      return;
    }

    if (!isChecked) {
      alert("개인정보 수집에 동의해주세요.");
      setIsLoading(false);
      return;
    }

    const { error } = await supabase.functions.invoke("send-consultation-sms", {
      body: {
        name,
        phone,
        region: selectedRegion,
        city: selectedCity,
        contents,
      },
    });

    if (error) {
      alert("상담 신청에 실패했습니다. 잠시 후 다시 시도해주세요.");
      setIsLoading(false);
      return;
    }
    alert("상담 신청이 접수되었습니다. 빠른 시일 내 연락드리겠습니다.");
    setIsLoading(false);
    setName("");
    setPhone("");
    setSelectedRegion("");
    setSelectedCity("");
    setContents("");
    setIsChecked(false);
  };

  return (
    <main className="pogeun-home">
      {/* =====================================================
          HERO
      ===================================================== */}

      <section className="home-hero">
        <div className="home-hero-bg" />

        <div className="home-hero-overlay" />

        <div className="home-container hero-inner">
          <div className="hero-text">
            <span className="eyebrow">POGEUN</span>

            <div className="hero-line" />

            <span className="hero-sub">산모 · 신생아 건강관리 서비스</span>

            <h1>
              엄마와 아기가
              <br />
              편안한 시간
            </h1>

            <p>
              그 시간을 만드는 것,
              <br />
              포근이 가장 중요하게 생각합니다.
            </p>
          </div>
        </div>

        <div className="hero-scroll">
          <span>SCROLL</span>
          <i />
        </div>
      </section>

      {/* =====================================================
          POGEUN INTRO
      ===================================================== */}

      <section className="home-intro">
        <div className="home-container">
          <div className="intro-heading">
            <span className="section-label">ABOUT POGEUN</span>

            <h2>
              <strong>'포근'</strong>은 산모님의 회복이 가장 중요한 때,
              <br />
              아기의 소중한 시작의 순간을
              <br />
              따뜻한 마음과 전문적인 돌봄으로 함께합니다.
            </h2>
          </div>

          <div className="intro-cards">
            <article className="intro-card">
              <img src="/images/intro_card_image1.png" alt="신생아" />

              <div className="intro-card-text">
                <span>01</span>
                <h3>세상에 걸음을 내딛은 아기와</h3>
              </div>
            </article>

            <article className="intro-card">
              <img src="/images/intro_card_image3.png" alt="산모" />

              <div className="intro-card-text">
                <span>02</span>
                <h3>산모님의 하루가</h3>
              </div>
            </article>

            <article className="intro-card">
              <img src="/images/intro_card_image4.png" />

              <div className="intro-card-text">
                <span>03</span>
                <h3>포근하길 바랍니다.</h3>
              </div>
            </article>

            <article className="intro-card certification">
              <div className="certification-inner">
                {/* <span className="certification-mark">P</span>
                <strong>
                  정부공식인증
                  <br />
                  바우처 제공기관
                </strong> */}
                <img src="/images/전자바우처_text.png" alt="산모와 아기" />
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* =====================================================
          GOVERNMENT SUPPORT
      ===================================================== */}

      <section className="support-section">
        <div className="home-container">
          <div className="support-heading">
            <div>
              <span className="section-label">GOVERNMENT SUPPORT</span>

              <h2>
                2027년 산모·신생아 건강관리 서비스
                <br />
                <strong>비용 및 정부지원금 안내</strong>
              </h2>
            </div>
          </div>

          {/* TABLE */}
          <ServiceScreen isColumn={isColumn} setIsColumn={setIsColumn} />
          {/* <PriceScreen /> */}
          <PriceTable />
        </div>
      </section>

      {/* =====================================================
          CONTACT
      ===================================================== */}

      <section className="contact-section" id="contact">
        <div className="home-container">
          <div className="contact-heading">
            <span className="section-label">CONTACT POGEUN</span>

            <h2>상담신청</h2>

            <p>
              서비스 이용에 궁금한 점이 있으신가요?
              <br />
              포근이 자세하게 안내해드립니다.
            </p>
          </div>

          <form
            className="contact-form"
            onSubmit={(e) => {
              e?.preventDefault();
              onClickSend();
            }}
          >
            <div className="form-row">
              <div className="form-field">
                <label style={{ alignSelf: "flex-start" }}>
                  이름 <em>*</em>
                </label>

                <input
                  style={{ borderColor: nameError ? "red" : "" }}
                  ref={nameRef}
                  value={name}
                  onChange={(e) => {
                    if (e.target.value.trim()) {
                      setNameError(false);
                    }
                    onChangeName(e.target.value);
                  }}
                  type="text"
                  placeholder="이름을 입력해주세요"
                />
              </div>

              <div className="form-field">
                <label style={{ alignSelf: "flex-start" }}>
                  연락처 <em>*</em>
                </label>

                <input
                  style={{ borderColor: phoneError ? "red" : "" }}
                  ref={phoneRef}
                  type="tel"
                  value={phone}
                  onChange={(e) => {
                    if (e.target.value.trim()) {
                      setPhoneError(false);
                    }
                    setPhone(formatPhoneNumber(e.target.value));
                  }}
                  placeholder="010-0000-0000"
                />
              </div>
            </div>

            <div className="form-row">
              <div className="form-field">
                <label style={{ alignSelf: "flex-start" }}>서비스 지역</label>

                <div className="location-select">
                  {/* 시/도 */}
                  <select
                    value={selectedRegion}
                    onChange={handleRegionChange}
                    style={{ borderColor: regionError ? "red" : "" }}
                  >
                    <option value="">시/도 선택</option>

                    {Object.keys(REGION_DATA).map((region) => (
                      <option key={region} value={region}>
                        {region}
                      </option>
                    ))}
                  </select>

                  {/* 시/군/구 */}
                  <select
                    value={selectedCity}
                    onChange={(e) => {
                      if (e.target.value) {
                        setCityError(false);
                      }
                      setSelectedCity(e.target.value);
                    }}
                    disabled={!selectedRegion}
                    style={{ borderColor: cityError ? "red" : "" }}
                  >
                    <option value="">
                      {selectedRegion ? "시/군/구 선택" : "먼저 시/도 선택"}
                    </option>

                    {cities.map((city) => (
                      <option key={city} value={city}>
                        {city}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
            </div>

            <div className="form-field">
              <label style={{ alignSelf: "flex-start" }}>
                상담내용 & 문의내용
              </label>

              <textarea
                placeholder="궁금하신 내용을 남겨주세요."
                onChange={(e) => {
                  setContents(e?.target.value);
                }}
              />
            </div>

            <div className="form-bottom">
              <label className="agree">
                <input
                  type="checkbox"
                  checked={isChecked}
                  onChange={(e) => {
                    setIsChecked(e?.target?.checked);
                  }}
                />

                <span>개인정보 수집 및 이용에 동의합니다.</span>
              </label>

              <button type="submit">상담 신청하기</button>
            </div>
          </form>

          <div className="contact-info">
            <p>주식회사 포근은 아래와 같이 개인정보를 수집하고 있습니다.</p>

            <ol>
              <li>수집 개인정보 항목 : 이름, 연락처, 서비스지역, 상담내용</li>

              <li>
                개인정보의 수집 및 이용목적 : 문의내용에 대한 확인 및 신속한
                답변과 상담
              </li>

              <li>
                개인정보의 이용기간 : 수집 정보는 서비스 이용기간 동안 보유하며,
                이용이 종료되면 지체 없이 파기합니다.
              </li>

              <li>그 밖의 사항은 개인정보처리방침을 준수합니다.</li>
            </ol>
          </div>
        </div>
      </section>
    </main>
  );
}
