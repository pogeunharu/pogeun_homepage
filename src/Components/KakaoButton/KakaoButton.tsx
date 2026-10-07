import "./KakaoButton.css";

const KakaoButton = () => {
  return (
    <a
      href="https://open.kakao.com/o/sIgrteRi/"
      target="_blank"
      rel="noopener noreferrer"
      className="kakao-button"
    >
      <span className="kakao-icon"></span>
      <span>카톡 문의</span>
    </a>
  );
};

export default KakaoButton;
