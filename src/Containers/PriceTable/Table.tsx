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

            <td rowSpan={3}>732</td>
            <td rowSpan={3}>1,464</td>
            <td rowSpan={3}>2,196</td>

            <td>659</td>
            <td>1,165</td>
            <td>1,525</td>
          </tr>

          <tr>
            <td>A-통합-①형</td>

            <td>569</td>
            <td>1,002</td>
            <td>1,303</td>
          </tr>
          <tr>
            <td>A-라-①형</td>

            <td>456</td>
            <td>764</td>
            <td>1,035</td>
          </tr>
          <tr>
            <td rowSpan={3}>둘째아</td>

            <td>A-가-②형</td>

            <td rowSpan={3}>10</td>
            <td rowSpan={3}>15</td>
            <td rowSpan={3}>20</td>

            <td rowSpan={3}>1,464</td>
            <td rowSpan={3}>2,196</td>
            <td rowSpan={3}>2,928</td>

            <td>1,345</td>
            <td>1,794</td>
            <td>2,094</td>
          </tr>
          <tr>
            <td>A-통합-②형</td>

            <td>1,165</td>
            <td>1,525</td>
            <td>1,767</td>
          </tr>
          <tr>
            <td>A-라-②형</td>

            <td>943</td>
            <td>1,193</td>
            <td>1,440</td>
          </tr>
          <tr>
            <td rowSpan={3}>셋째아 이상</td>

            <td>A-가-③형</td>

            <td rowSpan={3}>10</td>
            <td rowSpan={3}>15</td>
            <td rowSpan={3}>20</td>

            <td rowSpan={3}>1,464</td>
            <td rowSpan={3}>2,196</td>
            <td rowSpan={3}>2,928</td>

            <td>1,374</td>
            <td>1,838</td>
            <td>2,154</td>
          </tr>
          <tr>
            <td>A-통합-③형</td>

            <td>1,195</td>
            <td>1,548</td>
            <td>1,797</td>
          </tr>
          <tr>
            <td>A-라-③형</td>

            <td>973</td>
            <td>1,236</td>
            <td>1,499</td>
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

            <td rowSpan={3}>1,832</td>
            <td rowSpan={3}>2,748</td>
            <td rowSpan={3}>3,664</td>

            <td>1,758</td>
            <td>2,357</td>
            <td>2,771</td>
          </tr>

          <tr>
            <td>B-통합-①형</td>

            <td>1,572</td>
            <td>2,050</td>
            <td>2,436</td>
          </tr>

          <tr>
            <td>B-라-①형</td>

            <td>1,274</td>
            <td>1,605</td>
            <td>1,952</td>
          </tr>

          <tr>
            <td rowSpan={3}>인력2명</td>

            <td>B-가-②형</td>

            <td rowSpan={3}>10</td>
            <td rowSpan={3}>15</td>
            <td rowSpan={3}>20</td>

            <td rowSpan={3}>2,848</td>
            <td rowSpan={3}>4,272</td>
            <td rowSpan={3}>5,696</td>

            <td>2,614</td>
            <td>3,478</td>
            <td>4,289</td>
          </tr>

          <tr>
            <td>B-통합-②형</td>

            <td>2,369</td>
            <td>3,165</td>
            <td>3,915</td>
          </tr>

          <tr>
            <td>B-라-②형</td>

            <td>2,004</td>
            <td>2,698</td>
            <td>3,353</td>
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

            <td rowSpan={3}>5,544</td>
            <td rowSpan={3}>9,240</td>
            <td rowSpan={3}>14,784</td>

            <td>5,431</td>
            <td>8,303</td>
            <td>12,088</td>
          </tr>

          <tr>
            <td>C-통합-①형</td>

            <td>4,983</td>
            <td>7,368</td>
            <td>11,039</td>
          </tr>

          <tr>
            <td>C-라-①형</td>

            <td>4,253</td>
            <td>6,337</td>
            <td>9,540</td>
          </tr>

          <tr>
            <td rowSpan={3}>인력3명</td>

            <td>C-가-②형</td>

            <td rowSpan={3}>15</td>
            <td rowSpan={3}>25</td>
            <td rowSpan={3}>40</td>

            <td rowSpan={3}>6,408</td>
            <td rowSpan={3}>10,680</td>
            <td rowSpan={3}>17,088</td>

            <td>6,278</td>
            <td>9,596</td>
            <td>13,968</td>
          </tr>

          <tr>
            <td>C-통합-②형</td>

            <td>5,759</td>
            <td>8,514</td>
            <td>12,755</td>
          </tr>

          <tr>
            <td>C-라-②형</td>

            <td>4,914</td>
            <td>7,321</td>
            <td>11,020</td>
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

            <td rowSpan={3}>5,976</td>
            <td rowSpan={3}>9,960</td>
            <td rowSpan={3}>15,936</td>

            <td>5,854</td>
            <td>8,952</td>
            <td>13,035</td>
          </tr>

          <tr>
            <td>D-통합-①형</td>

            <td>5,372</td>
            <td>7,946</td>
            <td>11,906</td>
          </tr>

          <tr>
            <td>D-라-①형</td>

            <td>4,586</td>
            <td>6,836</td>
            <td>10,293</td>
          </tr>

          <tr>
            <td rowSpan={3}>인력4명</td>

            <td>D-가-②형</td>

            <td rowSpan={3}>15</td>
            <td rowSpan={3}>25</td>
            <td rowSpan={3}>40</td>

            <td rowSpan={3}>8,544</td>
            <td rowSpan={3}>14,240</td>
            <td rowSpan={3}>22,784</td>

            <td>8,369</td>
            <td>12,789</td>
            <td>18,604</td>
          </tr>

          <tr>
            <td>D-통합-②형</td>

            <td>7,674</td>
            <td>11,338</td>
            <td>16,978</td>
          </tr>

          <tr>
            <td>D-라-②형</td>

            <td>6,542</td>
            <td>9,740</td>
            <td>14,655</td>
          </tr>
        </tbody>
      </table>
    </div>
  );
};

export default PriceTable;
