import "./Home.css";

const PriceTable = () => {
  return (
    <div className="support-table-wrap" style={{ marginTop: 30 }}>
      <table className="support-table">
        <thead>
          <tr>
            <th rowSpan={2} colSpan={2}>
              구분
            </th>

            <th rowSpan={2}>서비스 유형</th>

            <th colSpan={3}>서비스 기간(일)</th>

            <th colSpan={3}>서비스 가격(천원)</th>

            <th colSpan={3}>정부지원금(천원)</th>
          </tr>

          <tr>
            <th>단축</th>
            <th>표준</th>
            <th>연장</th>

            <th>단축</th>
            <th>표준</th>
            <th>연장</th>

            <th>단축</th>
            <th>표준</th>
            <th>연장</th>
          </tr>
        </thead>

        <tbody>
          <tr>
            <td rowSpan={9}>단태아</td>
            <td rowSpan={3}>첫째아</td>

            <td>A-가-①형</td>

            <td rowSpan={3}>5</td>
            <td rowSpan={3}>10</td>
            <td rowSpan={3}>15</td>

            <td rowSpan={3}>756</td>
            <td rowSpan={3}>1,512</td>
            <td rowSpan={3}>2,268</td>

            <td>680</td>
            <td>1,203</td>
            <td>1,575</td>
          </tr>

          <tr>
            <td>A-통합-①형</td>

            <td>588</td>
            <td>1,035</td>
            <td>1,345</td>
          </tr>
          <tr>
            <td>A-라-①형</td>

            <td>471</td>
            <td>789</td>
            <td>1,069</td>
          </tr>
          <tr>
            <td rowSpan={3}>둘째아</td>

            <td>A-가-②형</td>

            <td rowSpan={3}>10</td>
            <td rowSpan={3}>15</td>
            <td rowSpan={3}>20</td>

            <td rowSpan={3}>1,512</td>
            <td rowSpan={3}>2,268</td>
            <td rowSpan={3}>3,024</td>

            <td>1,389</td>
            <td>1,852</td>
            <td>2,163</td>
          </tr>
          <tr>
            <td>A-통합-②형</td>

            <td>1,203</td>
            <td>1,575</td>
            <td>1,825</td>
          </tr>
          <tr>
            <td>A-라-②형</td>

            <td>973</td>
            <td>1,232</td>
            <td>1,487</td>
          </tr>
          <tr>
            <td rowSpan={3}>셋째아 이상</td>

            <td>A-가-③형</td>

            <td rowSpan={3}>10</td>
            <td rowSpan={3}>15</td>
            <td rowSpan={3}>20</td>

            <td rowSpan={3}>1,512</td>
            <td rowSpan={3}>2,268</td>
            <td rowSpan={3}>3,024</td>

            <td>1,419</td>
            <td>1,898</td>
            <td>2,224</td>
          </tr>
          <tr>
            <td>A-통합-③형</td>

            <td>1,235</td>
            <td>1,599</td>
            <td>1,856</td>
          </tr>
          <tr>
            <td>A-라-③형</td>

            <td>1,005</td>
            <td>1,276</td>
            <td>1,549</td>
          </tr>
          {/* =========================
                    쌍태아
                ========================= */}

          <tr>
            <td rowSpan={6}>쌍태아</td>
            <td rowSpan={3}>인력1명</td>

            <td>B-가-①형</td>

            <td rowSpan={3}>10</td>
            <td rowSpan={3}>15</td>
            <td rowSpan={3}>20</td>

            <td rowSpan={3}>1,888</td>
            <td rowSpan={3}>2,832</td>
            <td rowSpan={3}>3,776</td>

            <td>1,812</td>
            <td>2,429</td>
            <td>2,855</td>
          </tr>

          <tr>
            <td>B-통합-①형</td>

            <td>1,620</td>
            <td>2,113</td>
            <td>2,511</td>
          </tr>

          <tr>
            <td>B-라-①형</td>

            <td>1,313</td>
            <td>1,654</td>
            <td>2,012</td>
          </tr>

          <tr>
            <td rowSpan={3}>인력2명</td>

            <td>B-가-②형</td>

            <td rowSpan={3}>10</td>
            <td rowSpan={3}>15</td>
            <td rowSpan={3}>20</td>

            <td rowSpan={3}>2,928</td>
            <td rowSpan={3}>4,392</td>
            <td rowSpan={3}>5,856</td>

            <td>2,687</td>
            <td>3,576</td>
            <td>4,409</td>
          </tr>

          <tr>
            <td>B-통합-②형</td>

            <td>2,436</td>
            <td>3,254</td>
            <td>4,025</td>
          </tr>

          <tr>
            <td>B-라-②형</td>

            <td>2,060</td>
            <td>2,774</td>
            <td>3,448</td>
          </tr>

          {/* =========================
                    삼태아
                ========================= */}

          <tr>
            <td rowSpan={6}>삼태아</td>
            <td rowSpan={3}>인력2명</td>

            <td>C-가-①형</td>

            <td rowSpan={3}>15</td>
            <td rowSpan={3}>25</td>
            <td rowSpan={3}>40</td>

            <td rowSpan={3}>5,688</td>
            <td rowSpan={3}>9,480</td>
            <td rowSpan={3}>15,168</td>

            <td>5,572</td>
            <td>8,519</td>
            <td>12,402</td>
          </tr>

          <tr>
            <td>C-통합-①형</td>

            <td>5,113</td>
            <td>7,559</td>
            <td>11,325</td>
          </tr>

          <tr>
            <td>C-라-①형</td>

            <td>4,363</td>
            <td>6,501</td>
            <td>9,788</td>
          </tr>

          <tr>
            <td rowSpan={3}>인력3명</td>

            <td>C-가-②형</td>

            <td rowSpan={3}>15</td>
            <td rowSpan={3}>25</td>
            <td rowSpan={3}>40</td>

            <td rowSpan={3}>6,588</td>
            <td rowSpan={3}>10,980</td>
            <td rowSpan={3}>17,568</td>

            <td>6,454</td>
            <td>9,866</td>
            <td>14,361</td>
          </tr>

          <tr>
            <td>C-통합-②형</td>

            <td>5,921</td>
            <td>8,753</td>
            <td>13,113</td>
          </tr>

          <tr>
            <td>C-라-②형</td>

            <td>5,052</td>
            <td>7,527</td>
            <td>11,330</td>
          </tr>

          {/* =========================
                    사태아 이상
                ========================= */}

          <tr>
            <td rowSpan={6}>사태아 이상</td>

            <td rowSpan={3}>인력2명</td>

            <td>D-가-①형</td>

            <td rowSpan={3}>15</td>
            <td rowSpan={3}>25</td>
            <td rowSpan={3}>40</td>

            <td rowSpan={3}>6,114</td>
            <td rowSpan={3}>10,240</td>
            <td rowSpan={3}>16,384</td>

            <td>6,019</td>
            <td>9,204</td>
            <td>13,401</td>
          </tr>

          <tr>
            <td>D-통합-①형</td>

            <td>5,523</td>
            <td>8,170</td>
            <td>12,241</td>
          </tr>

          <tr>
            <td>D-라-①형</td>

            <td>4,715</td>
            <td>7,029</td>
            <td>10,583</td>
          </tr>

          <tr>
            <td rowSpan={3}>인력4명</td>

            <td>D-가-②형</td>

            <td rowSpan={3}>15</td>
            <td rowSpan={3}>25</td>
            <td rowSpan={3}>40</td>

            <td rowSpan={3}>8,784</td>
            <td rowSpan={3}>14,640</td>
            <td rowSpan={3}>23,424</td>

            <td>8,604</td>
            <td>13,149</td>
            <td>19,127</td>
          </tr>

          <tr>
            <td>D-통합-②형</td>

            <td>7,889</td>
            <td>11,656</td>
            <td>17,455</td>
          </tr>

          <tr>
            <td>D-라-②형</td>

            <td>6,725</td>
            <td>10,014</td>
            <td>15,067</td>
          </tr>
        </tbody>
      </table>
    </div>
  );
};

export default PriceTable;
