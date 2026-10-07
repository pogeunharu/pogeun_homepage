import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
// import main from "../../assets/Image/main_wood.png";
// import mainSmallTest from "../../assets/Image/main_wood_small_test.png";

const Header = () => {
  const [isColumn, setIsColumn] = useState(window.innerWidth <= 750);
  const [opacity, setOpacity] = useState(0);

  const navigate = useNavigate();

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

  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY;

      // 0 ~ 200px 구간에서 0 → 1로 변화
      const newOpacity = Math.min(scrollY / 800, 0.5);
      setOpacity(newOpacity);
    };

    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    <>
      <div
        style={{
          display: "flex",
          flexDirection: "row",
          justifyContent: "flex-end",
          alignItems: "center",
          position: "fixed",
          left: 0,
          right: 0,
          padding: isColumn ? "10px 0px" : "20px 0px",
          backgroundColor: `rgba(167, 118, 46, ${opacity})`,
          zIndex: 10000,
        }}
      >
        <div
          style={{
            flex: 1,
            paddingLeft: 30,
            paddingRight: 10,
            display: "flex",
            alignItems: "center",
          }}
        >
          <div
            style={{
              fontSize: "clamp(5px, 3vw, 20px)",
              color: "black",
              cursor: "pointer",
            }}
            onClick={() => {
              navigate("/");
            }}
          >
            POGEUN
          </div>
        </div>
        <div
          style={{
            display: "flex",
            flexDirection: "row",
            paddingLeft: 20,
            paddingRight: 20,
          }}
        >
          <div
            style={{
              paddingLeft: 10,
              paddingRight: 10,
              display: "flex",
              alignItems: "center",
              padding: "10px 10px",
            }}
          >
            <div
              style={{
                fontSize: "clamp(5px, 3vw, 20px)",
                color: "black",
                cursor: "pointer",
              }}
              onClick={() => {
                // infoRef.current?.scrollIntoView({
                //   behavior: "smooth",
                // });
                navigate("/aboutPogeun");
              }}
            >
              포근소개
            </div>
          </div>
          <div
            style={{
              marginLeft: 10,
              paddingLeft: 10,
              paddingRight: 10,
              display: "flex",
              alignItems: "center",
              padding: "10px 10px",
            }}
          >
            <div
              style={{
                fontSize: "clamp(5px, 3vw, 20px)",
                color: "black",
                cursor: "pointer",
              }}
              onClick={() => {
                // infoRef.current?.scrollIntoView({
                //   behavior: "smooth",
                // });
                navigate("/serviceintroduce");
              }}
            >
              서비스안내
            </div>
          </div>
          <div
            style={{
              marginLeft: 10,
              paddingLeft: 10,
              paddingRight: 10,
              display: "flex",
              alignItems: "center",
              padding: "10px 10px",
            }}
          >
            <div
              style={{
                fontSize: "clamp(5px, 3vw, 20px)",
                color: "black",
                cursor: "pointer",
              }}
              onClick={() => {
                navigate("/priceGuide");
              }}
            >
              요금안내
            </div>
          </div>
        </div>
      </div>
      {/* <div
        style={{
          display: "flex",
          position: "absolute",
          justifyContent: "center",
          width: "100%",
        }}
      >
        <img
          src={isColumn ? mainSmallTest : main}
          style={{ width: "100%", height: "100%" }}
        />
      </div> */}
    </>
  );
};

export default Header;
