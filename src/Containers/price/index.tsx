import priceImage from "/images/가격표4.png";

const PriceScreen = () => {
  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        marginTop: 30,
        overflowX: "auto",
        borderRadius: 20,
        background: "red",
      }}
    >
      <div style={{ width: "100%" }}>
        <img src={priceImage} width={"auto"} height={700} />
      </div>
    </div>
  );
};

export default PriceScreen;
