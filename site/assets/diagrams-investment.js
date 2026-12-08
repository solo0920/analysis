/* 投資學教學圖表：掛載鍵為 chapterId#sectionIndex，與總體經濟學模型圖共用渲染管線。 */
window.INVESTMENT_DIAGRAMS = {
  "investment-04#0": {
    sectionTitle: "學習重點 1：分散投資與投資組合報酬",
    title: "兩資產投資組合的風險報酬曲線",
    caption: "橫軸為組合標準差 σ_p，縱軸為組合預期報酬 E(R_p)。相同兩資產、只改變相關係數：ρ=1 時組合落在直線上；ρ<1 時曲線向左彎，代表相同報酬下風險較低；ρ=−1 時可組合出零風險部位。",
    svg: `
<svg viewBox="0 0 640 340" role="img" aria-labelledby="dg-inv-port-title" xmlns="http://www.w3.org/2000/svg">
  <title id="dg-inv-port-title">兩資產投資組合的風險報酬曲線</title>
  <line class="dg-axis" x1="70" y1="300" x2="610" y2="300"></line>
  <line class="dg-axis" x1="70" y1="300" x2="70" y2="40"></line>
  <text class="dg-label-sm" x="610" y="322" text-anchor="end">組合標準差 σ</text>
  <text class="dg-label-sm" x="62" y="34" text-anchor="end">E(R)</text>
  <line class="dg-curve-alt" x1="130" y1="245" x2="520" y2="75"></line>
  <path class="dg-curve" d="M130 245 C 200 205 330 115 520 75"></path>
  <path class="dg-curve-soft" d="M130 245 L70 222 L520 75"></path>
  <circle class="dg-point" cx="130" cy="245" r="5"></circle>
  <circle class="dg-point" cx="520" cy="75" r="5"></circle>
  <circle class="dg-point" cx="226" cy="189" r="4"></circle>
  <text class="dg-label-sm" x="130" y="268" text-anchor="middle">資產 A（低風險）</text>
  <text class="dg-label-sm" x="520" y="62" text-anchor="middle">資產 B（高風險）</text>
  <line class="dg-guide" x1="210" y1="170" x2="226" y2="189"></line>
  <text class="dg-label-sm" x="100" y="166">最小變異數組合</text>
  <line class="dg-curve-alt" x1="82" y1="82" x2="112" y2="82"></line>
  <text class="dg-label-sm" x="120" y="86">ρ = 1（直線）</text>
  <line class="dg-curve" x1="82" y1="104" x2="112" y2="104"></line>
  <text class="dg-label-sm" x="120" y="108">ρ = 0.2（向左彎）</text>
  <line class="dg-curve-soft" x1="82" y1="126" x2="112" y2="126"></line>
  <text class="dg-label-sm" x="120" y="130">ρ = −1（可零風險）</text>
</svg>`,
    variables: [
      ["E(R_p)", "組合預期報酬", "各資產預期報酬的加權平均。"],
      ["σ_p", "組合標準差", "衡量組合報酬的波動，受權重、個別風險與相關係數影響。"],
      ["w_1, w_2", "資產權重", "w_1 + w_2 = 1。"],
      ["ρ_12", "相關係數", "兩資產報酬同向變動的程度，介於 −1 與 1。"]
    ],
    parameters: [
      ["E(R_1), E(R_2)", "兩資產預期報酬", "曲線端點的高低由兩資產預期報酬決定。"],
      ["σ_1, σ_2", "兩資產標準差", "曲線端點的水平位置由個別風險決定。"],
      ["ρ = 1, 0.2, −1", "示意相關係數", "三條曲線分別對應完全正相關、低度正相關與完全負相關。"]
    ],
    note: "本圖為示意，未按實際數值繪製；實務上資產間多為正相關，分散效果有限。ρ=−1 的零風險組合需兩資產完全負相關，現實中幾乎不存在。"
  },
  "investment-04#1": {
    sectionTitle: "學習重點 2：效率前緣與最適投資組合",
    title: "效率前緣、最小變異數組合與資本配置線",
    caption: "效率前緣是可行組合中「相同風險下報酬最高」的上半段；最低點為最小變異數組合（GMV）。加入無風險資產後，資本配置線（CAL）從 R_f 出發，與效率前緣相切於 T。T 左側代表貸出，右側代表借入。",
    svg: `
<svg viewBox="0 0 640 360" role="img" aria-labelledby="dg-inv-eff-title" xmlns="http://www.w3.org/2000/svg">
  <title id="dg-inv-eff-title">效率前緣、最小變異數組合與資本配置線</title>
  <line class="dg-axis" x1="70" y1="310" x2="610" y2="310"></line>
  <line class="dg-axis" x1="70" y1="310" x2="70" y2="40"></line>
  <text class="dg-label-sm" x="610" y="332" text-anchor="end">組合標準差 σ</text>
  <text class="dg-label-sm" x="62" y="34" text-anchor="end">E(R)</text>
  <line class="dg-guide" x1="300" y1="310" x2="300" y2="160"></line>
  <line class="dg-guide" x1="70" y1="160" x2="300" y2="160"></line>
  <text class="dg-label-sm" x="64" y="164" text-anchor="end">E(R(T))</text>
  <text class="dg-label-sm" x="300" y="326" text-anchor="middle">σ(T)</text>
  <path class="dg-curve-soft" d="M215 225 C 290 257 400 285 540 296"></path>
  <path class="dg-curve" d="M215 225 C 215 215 262 181.8 300 160 C 342 137 460 85 575 52"></path>
  <line class="dg-curve-alt" x1="70" y1="285" x2="550" y2="24"></line>
  <circle class="dg-point" cx="70" cy="285" r="5"></circle>
  <circle class="dg-point" cx="215" cy="225" r="5"></circle>
  <circle class="dg-point" cx="300" cy="160" r="5"></circle>
  <circle class="dg-point" cx="165" cy="233" r="4"></circle>
  <circle class="dg-point" cx="430" cy="89" r="4"></circle>
  <text class="dg-label-sm" x="58" y="289" text-anchor="end">R<tspan class="dg-sub" dy="3">f</tspan></text>
  <text class="dg-label-sm" x="205" y="248" text-anchor="end">GMV（最小變異數）</text>
  <text class="dg-label-sm" x="315" y="182">T（市場投資組合）</text>
  <line class="dg-guide" x1="312" y1="176" x2="303" y2="162"></line>
  <text class="dg-label-sm" x="360" y="142">效率前緣</text>
  <line class="dg-guide" x1="402" y1="136" x2="420" y2="108"></line>
  <text class="dg-label-sm" x="505" y="36">CAL</text>
  <text class="dg-label-sm" x="140" y="222">貸出</text>
  <text class="dg-label-sm" x="440" y="104">借入</text>
</svg>`,
    variables: [
      ["E(R_p)", "組合預期報酬", "CAL 與效率前緣的縱軸。"],
      ["σ_p", "組合標準差", "總風險；CAL 的橫軸。"],
      ["R_f", "無風險利率", "CAL 的起點，代表完全不承擔風險。"],
      ["T", "切點投資組合", "CAL 與效率前緣的切點，即市場投資組合。"]
    ],
    parameters: [
      ["A", "風險趨避係數", "決定投資人選 CAL 上的哪一點。"],
      ["E(R_m), σ_m", "市場組合報酬與風險", "決定 CAL 的斜率與切點位置。"],
      ["w", "風險性資產比重", "w<1 為貸出，w>1 為借入。"]
    ],
    note: "效率前緣下半段雖然可行，但被上半段支配，因此不是效率組合。CAL 只有在存在無風險資產、且可自由借貸時才成立；切點 T 是理論上的市場投資組合。"
  },
  "investment-04#2": {
    sectionTitle: "學習重點 3：系統風險與分散極限",
    title: "分散化：非系統風險與系統風險",
    caption: "隨著持股數增加，個別公司的非系統風險會因分散而下降；但市場共同的系統風險不會消失，組合風險最終趨近系統風險水準。",
    svg: `
<svg viewBox="0 0 640 340" role="img" aria-labelledby="dg-inv-div-title" xmlns="http://www.w3.org/2000/svg">
  <title id="dg-inv-div-title">分散化：非系統風險與系統風險</title>
  <line class="dg-axis" x1="70" y1="310" x2="610" y2="310"></line>
  <line class="dg-axis" x1="70" y1="310" x2="70" y2="70"></line>
  <text class="dg-label-sm" x="610" y="334" text-anchor="end">持股數 N</text>
  <text class="dg-label-sm" x="80" y="60" text-anchor="start">組合風險 σ</text>
  <line class="dg-guide" x1="70" y1="232" x2="610" y2="232"></line>
  <path class="dg-curve" d="M80 90 C 140 150 220 195 320 215 C 420 230 500 232 590 232"></path>
  <line class="dg-guide" x1="175" y1="232" x2="185" y2="232"></line>
  <line class="dg-guide" x1="175" y1="158" x2="185" y2="158"></line>
  <line class="dg-guide" x1="180" y1="158" x2="180" y2="232"></line>
  <text class="dg-label-sm" x="185" y="208">非系統風險</text>
  <text class="dg-label-sm" x="185" y="226">（可分散）</text>
  <text class="dg-label-sm" x="430" y="254">系統風險（不可分散）</text>
  <text class="dg-label-sm" x="96" y="116">分散化效果</text>
  <text class="dg-label-sm" x="80" y="330" text-anchor="middle">1</text>
  <text class="dg-label-sm" x="174" y="330" text-anchor="middle">10</text>
  <text class="dg-label-sm" x="278" y="330" text-anchor="middle">20</text>
  <text class="dg-label-sm" x="382" y="330" text-anchor="middle">30</text>
</svg>`,
    variables: [
      ["N", "持股數", "投資組合中的證券數量。"],
      ["σ_p", "組合標準差", "總風險，隨 N 增加而下降並趨近系統風險。"],
      ["σ_sys", "系統風險", "市場共同風險，無法靠分散消除。"],
      ["σ_unsys", "非系統風險", "個別公司風險，可透過分散降低。"]
    ],
    parameters: [
      ["ρ_avg", "平均相關係數", "相關性越低，分散效果越好。"],
      ["N*", "有效分散門檻", "實務上約 20–30 檔可分散大部分非系統風險。"]
    ],
    note: "本圖為示意，曲線位置取決於資產間平均相關係數；分散只能降低非系統風險，不能把總風險降到零。"
  },
  "investment-05#1": {
    sectionTitle: "學習重點 2：證券市場線與必要報酬率",
    title: "證券市場線（SML）：β 與必要報酬",
    caption: "SML 描述系統風險 β 與必要報酬的線性關係，斜率為市場風險溢酬 E(R_m)−R_f。位於 SML 上方的資產，預期報酬高於必要報酬（α>0，可能被低估）；下方則相反。",
    svg: `
<svg viewBox="0 0 640 340" role="img" aria-labelledby="dg-inv-sml-title" xmlns="http://www.w3.org/2000/svg">
  <title id="dg-inv-sml-title">證券市場線：β 與必要報酬</title>
  <line class="dg-axis" x1="70" y1="300" x2="610" y2="300"></line>
  <line class="dg-axis" x1="70" y1="300" x2="70" y2="50"></line>
  <text class="dg-label-sm" x="610" y="338" text-anchor="end">系統風險 β</text>
  <text class="dg-label-sm" x="62" y="44" text-anchor="end">E(R<tspan dy="3.5" font-size="9.5">i</tspan><tspan dy="-3.5">)</tspan></text>
  <line class="dg-curve" x1="70" y1="250" x2="540" y2="70"></line>
  <line class="dg-guide" x1="410" y1="80" x2="410" y2="200"></line>
  <circle class="dg-point" cx="70" cy="250" r="5"></circle>
  <circle class="dg-point" cx="305" cy="160" r="5"></circle>
  <circle class="dg-point" cx="410" cy="80" r="5"></circle>
  <circle class="dg-point" cx="410" cy="200" r="5"></circle>
  <text class="dg-label-sm" x="58" y="254" text-anchor="end">R<tspan dy="3.5" font-size="9.5">f</tspan></text>
  <text class="dg-label-sm" x="318" y="138">M（β=1）</text>
  <text class="dg-label-sm" x="505" y="58">SML</text>
  <text class="dg-label-sm" x="422" y="76">α &gt; 0（低估）</text>
  <text class="dg-label-sm" x="422" y="216">α &lt; 0（高估）</text>
  <text class="dg-label-sm" x="305" y="320" text-anchor="middle">1</text>
  <text class="dg-label-sm" x="540" y="320" text-anchor="middle">2</text>
  <text class="dg-label-sm" x="64" y="164" text-anchor="end">E(R<tspan dy="3.5" font-size="9.5">m</tspan><tspan dy="-3.5">)</tspan></text>
</svg>`,
    variables: [
      ["β_i", "系統風險", "資產報酬對市場報酬的敏感度。"],
      ["E(R_i)", "必要報酬", "CAPM 依 β 決定的均衡預期報酬。"],
      ["R_f", "無風險利率", "β=0 時的報酬。"],
      ["E(R_m)", "市場預期報酬", "β=1 時的報酬。"],
      ["α", "超額報酬", "實際預期報酬減去 CAPM 必要報酬。"]
    ],
    parameters: [
      ["MRP", "市場風險溢酬", "E(R_m) − R_f，SML 的斜率。"],
      ["β_m", "市場 β", "市場投資組合的 β 固定為 1。"]
    ],
    note: "SML 的橫軸是 β（系統風險），不是標準差 σ；後者用於 CML。CAPM 的實證限制包括市場投資組合難以觀察與 β 不穩定。"
  },
  "investment-07#2": {
    sectionTitle: "學習重點 3：存續期間與利率風險",
    title: "債券價格與殖利率：凸性、切線近似與可買回債券的負凸性",
    caption: "左：普通債券價格與殖利率呈反向且凸向原點；虛線是 y₀ 的存續期間切線，利率變動越大，實際價格越高於切線。右：可買回債券等於普通債券減去買回權價值；利率下降至買回價附近時，發行人行使買回權的誘因增加，價格上漲被截斷，低利率區間可能出現負凸性（曲線由凸轉凹）。",
    svg: `
<svg viewBox="0 0 760 440" role="img" aria-labelledby="dg-inv-bond-title dg-inv-bond-desc" xmlns="http://www.w3.org/2000/svg">
  <title id="dg-inv-bond-title">債券價格與殖利率：凸性、切線近似與可買回債券的負凸性</title>
  <desc id="dg-inv-bond-desc">左圖為普通債券的價格殖利率曲線，實線為實際價格，虛線為存續期間切線；右圖比較普通債券與可買回債券，可買回債券在低利率區間價格上漲被買回價限制，呈現負凸性。</desc>
  <defs>
    <marker id="dg-inv-call-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path class="dg-arrow-head-soft" d="M0,0 L10,5 L0,10 z"></path>
    </marker>
  </defs>

  <rect class="dg-panel" x="16" y="16" width="356" height="408" rx="12"></rect>
  <rect class="dg-panel" x="388" y="16" width="356" height="408" rx="12"></rect>

  <text class="dg-label dg-label-strong" x="194" y="44" text-anchor="middle">普通債券（Option-free）</text>
  <text class="dg-label-sm" x="194" y="64" text-anchor="middle">凸性為正：利率下降時漲幅大於切線</text>

  <line class="dg-axis" x1="66" y1="348" x2="344" y2="348"></line>
  <line class="dg-axis" x1="66" y1="348" x2="66" y2="88"></line>
  <line class="dg-grid" x1="66" y1="322" x2="344" y2="322"></line>
  <line class="dg-grid" x1="66" y1="270" x2="344" y2="270"></line>
  <line class="dg-grid" x1="66" y1="218" x2="344" y2="218"></line>
  <line class="dg-grid" x1="66" y1="166" x2="344" y2="166"></line>
  <line class="dg-grid" x1="66" y1="114" x2="344" y2="114"></line>
  <line class="dg-grid" x1="66" y1="88" x2="66" y2="348"></line>
  <line class="dg-grid" x1="121.6" y1="88" x2="121.6" y2="348"></line>
  <line class="dg-grid" x1="177.2" y1="88" x2="177.2" y2="348"></line>
  <line class="dg-grid" x1="232.8" y1="88" x2="232.8" y2="348"></line>
  <line class="dg-grid" x1="288.4" y1="88" x2="288.4" y2="348"></line>

  <text class="dg-label-xs" x="58" y="326" text-anchor="end">80</text>
  <text class="dg-label-xs" x="58" y="274" text-anchor="end">90</text>
  <text class="dg-label-xs" x="58" y="222" text-anchor="end">100</text>
  <text class="dg-label-xs" x="58" y="170" text-anchor="end">110</text>
  <text class="dg-label-xs" x="58" y="118" text-anchor="end">120</text>
  <text class="dg-label-xs" x="58" y="80" text-anchor="end">價格 P</text>
  <text class="dg-label-xs" x="66" y="366" text-anchor="middle">2%</text>
  <text class="dg-label-xs" x="121.6" y="366" text-anchor="middle">4%</text>
  <text class="dg-label-xs" x="177.2" y="366" text-anchor="middle">6%</text>
  <text class="dg-label-xs" x="232.8" y="366" text-anchor="middle">8%</text>
  <text class="dg-label-xs" x="288.4" y="366" text-anchor="middle">10%</text>
  <text class="dg-label-xs" x="344" y="366" text-anchor="middle">12%</text>
  <text class="dg-label-xs" x="344" y="382" text-anchor="end">殖利率 y</text>

  <line class="dg-curve-soft" x1="66" y1="130.4" x2="288.4" y2="305.6"></line>
  <path class="dg-curve" d="M66.0 120.0 L 73.0 126.8 L 79.9 133.4 L 86.8 140.0 L 93.8 146.6 L 100.8 153.0 L 107.7 159.3 L 114.7 165.5 L 121.6 171.7 L 128.6 177.8 L 135.5 183.8 L 142.4 189.7 L 149.4 195.5 L 156.4 201.2 L 163.3 206.9 L 170.3 212.5 L 177.2 218.0 L 184.1 223.4 L 191.1 228.8 L 198.0 234.1 L 205.0 239.3 L 211.9 244.5 L 218.9 249.6 L 225.8 254.6 L 232.8 259.5 L 239.8 264.4 L 246.7 269.2 L 253.7 274.0 L 260.6 278.7 L 267.5 283.3 L 274.5 287.9 L 281.5 292.4 L 288.4 296.8 L 295.4 301.2 L 302.3 305.6 L 309.3 309.9 L 316.2 314.1 L 323.2 318.3 L 330.1 322.4 L 337.1 326.5 L 344.0 330.5"></path>
  <line class="dg-guide" x1="177.2" y1="218" x2="177.2" y2="348"></line>
  <circle class="dg-point" cx="177.2" cy="218" r="5"></circle>
  <text class="dg-label-sm" x="185" y="211">P = 100</text>
  <text class="dg-label-sm" x="72" y="116">切線：存續期間近似</text>
  <text class="dg-label-sm" x="232" y="246">實際價格（凸性）</text>
  <text class="dg-label-xs" x="194" y="404" text-anchor="middle">凸性為正：實際價格高於切線，漲多跌少</text>

  <text class="dg-label dg-label-strong" x="566" y="44" text-anchor="middle">可買回債券（Callable）</text>
  <text class="dg-label-sm" x="566" y="64" text-anchor="middle">低利率區可能出現負凸性</text>
  <line class="dg-curve-soft" x1="500" y1="80" x2="520" y2="80"></line>
  <text class="dg-label-xs" x="526" y="84">普通債券</text>
  <line class="dg-curve" x1="610" y1="80" x2="630" y2="80"></line>
  <text class="dg-label-xs" x="636" y="84">可買回</text>

  <line class="dg-axis" x1="436" y1="348" x2="714" y2="348"></line>
  <line class="dg-axis" x1="436" y1="348" x2="436" y2="88"></line>
  <line class="dg-grid" x1="436" y1="322" x2="714" y2="322"></line>
  <line class="dg-grid" x1="436" y1="270" x2="714" y2="270"></line>
  <line class="dg-grid" x1="436" y1="218" x2="714" y2="218"></line>
  <line class="dg-grid" x1="436" y1="166" x2="714" y2="166"></line>
  <line class="dg-grid" x1="436" y1="114" x2="714" y2="114"></line>
  <line class="dg-grid" x1="436" y1="88" x2="436" y2="348"></line>
  <line class="dg-grid" x1="491.6" y1="88" x2="491.6" y2="348"></line>
  <line class="dg-grid" x1="547.2" y1="88" x2="547.2" y2="348"></line>
  <line class="dg-grid" x1="602.8" y1="88" x2="602.8" y2="348"></line>
  <line class="dg-grid" x1="658.4" y1="88" x2="658.4" y2="348"></line>

  <text class="dg-label-xs" x="428" y="326" text-anchor="end">80</text>
  <text class="dg-label-xs" x="428" y="274" text-anchor="end">90</text>
  <text class="dg-label-xs" x="428" y="222" text-anchor="end">100</text>
  <text class="dg-label-xs" x="428" y="170" text-anchor="end">110</text>
  <text class="dg-label-xs" x="428" y="118" text-anchor="end">120</text>
  <text class="dg-label-xs" x="428" y="80" text-anchor="end">價格 P</text>
  <text class="dg-label-xs" x="436" y="366" text-anchor="middle">2%</text>
  <text class="dg-label-xs" x="491.6" y="366" text-anchor="middle">4%</text>
  <text class="dg-label-xs" x="547.2" y="366" text-anchor="middle">6%</text>
  <text class="dg-label-xs" x="602.8" y="366" text-anchor="middle">8%</text>
  <text class="dg-label-xs" x="658.4" y="366" text-anchor="middle">10%</text>
  <text class="dg-label-xs" x="714" y="366" text-anchor="middle">12%</text>
  <text class="dg-label-xs" x="714" y="382" text-anchor="end">殖利率 y</text>

  <path class="dg-area-gold" d="M436.0 120.0 L 442.9 126.8 L 449.9 133.4 L 456.9 140.0 L 463.8 146.6 L 470.8 153.0 L 477.7 159.3 L 484.6 165.5 L 491.6 171.7 L 498.6 177.8 L 505.5 183.8 L 512.5 189.7 L 519.4 195.5 L 526.4 201.2 L 533.3 206.9 L 540.3 212.5 L 547.2 218.0 L 436.0 202.4 L 442.6 202.5 L 449.1 202.7 L 455.5 202.9 L 461.8 203.2 L 468.1 203.5 L 474.3 204.0 L 480.4 204.4 L 486.3 205.0 L 492.2 205.6 L 497.9 206.3 L 503.5 207.1 L 509.0 207.9 L 514.3 208.9 L 519.5 209.9 L 524.5 211.0 L 529.4 212.2 L 534.1 213.5 L 538.7 214.9 L 543.0 216.4 L 547.2 218.0 Z"></path>
  <path class="dg-curve-soft" d="M436.0 120.0 L 442.9 126.8 L 449.9 133.4 L 456.9 140.0 L 463.8 146.6 L 470.8 153.0 L 477.7 159.3 L 484.6 165.5 L 491.6 171.7 L 498.6 177.8 L 505.5 183.8 L 512.5 189.7 L 519.4 195.5 L 526.4 201.2 L 533.3 206.9 L 540.3 212.5 L 547.2 218.0 L 554.1 223.4 L 561.1 228.8 L 568.0 234.1 L 575.0 239.3 L 582.0 244.5 L 588.9 249.6 L 595.9 254.6 L 602.8 259.5 L 609.8 264.4 L 616.7 269.2 L 623.6 274.0 L 630.6 278.7 L 637.5 283.3 L 644.5 287.9 L 651.5 292.4 L 658.4 296.8 L 665.4 301.2 L 672.3 305.6 L 679.3 309.9 L 686.2 314.1 L 693.2 318.3 L 700.1 322.4 L 707.0 326.5 L 714.0 330.5"></path>
  <line class="dg-guide" x1="436" y1="202.4" x2="547.2" y2="202.4"></line>
  <path class="dg-curve" d="M714.0 330.5 L 707.0 326.5 L 700.1 322.4 L 693.2 318.3 L 686.2 314.1 L 679.3 309.9 L 672.3 305.6 L 665.4 301.2 L 658.4 296.8 L 651.5 292.4 L 644.5 287.9 L 637.5 283.3 L 630.6 278.7 L 623.6 274.0 L 616.7 269.2 L 609.8 264.4 L 602.8 259.5 L 595.9 254.6 L 588.9 249.6 L 582.0 244.5 L 575.0 239.3 L 568.0 234.1 L 561.1 228.8 L 554.1 223.4 L 547.2 218.0 C 520 207, 480 203, 436 202.4"></path>
  <line class="dg-guide" x1="547.2" y1="218" x2="547.2" y2="348"></line>
  <circle class="dg-point" cx="547.2" cy="218" r="5"></circle>
    <text class="dg-label-xs" x="442" y="196">買回價 103（上限）</text>
  <text class="dg-label-sm" x="470" y="180" text-anchor="middle">買回權價值</text>
  <path class="dg-arrow-line" d="M 470 246 L 495 214" marker-end="url(#dg-inv-call-arrow)"></path>
  <text class="dg-label-sm" x="448" y="262">負凸性區</text>
  <text class="dg-label-xs" x="566" y="396" text-anchor="middle">可買回債券 = 普通債券 − 買回權價值</text>
  <text class="dg-label-xs" x="566" y="412" text-anchor="middle">利率越低，買回權價值越高，價格上漲越受限</text>
</svg>`,
    variables: [
      ["P", "債券價格", "未來現金流的現值。"],
      ["y", "殖利率", "市場要求的每期報酬率。"],
      ["D*", "修正存續期間", "價格對利率的一階敏感度。"],
      ["C", "凸性", "價格對殖利率的二階敏感度；可買回債券在低利率區間可能為負。"],
      ["P_callable", "可買回債券價格", "普通債券價格減去買回權價值。"],
      ["V_call", "買回權價值", "利率越低、越接近買回價，買回權價值越高。"]
    ],
    parameters: [
      ["F", "面額", "到期償還的本金，圖中假設 100。"],
      ["c", "票面利率", "決定每期票息，圖中假設 6%。"],
      ["n", "期數", "距離到期的期數，圖中假設 5 年。"],
      ["Call Price", "買回價", "發行人可提前買回的價格，圖中假設 103。"],
      ["Call Protection", "買回保護期", "發行人在此期間內不得行使買回權。"]
    ],
    note: "圖為示意：假設 5 年期、6% 票面、年付息、面額 100、買回價 103。負凸性不是「價格一定下跌」，而是利率下降時價格漲幅小於普通債券；利率上升時，買回權價值下降，可買回債券的價格跌幅可能接近普通債券。實際曲線取決於到期日、票面利率、買回價、買回保護期與利率波動率，評估時應使用有效存續期間與有效凸性。"
  },
  "investment-09#1": {
    sectionTitle: "學習重點 2：到期價值與損益",
    title: "買權與賣權的到期損益圖",
    caption: "左圖為買權買方、右圖為賣權買方。履約價格 K 固定，損益為到期內在價值減去權利金。買權在 S_T 超過 K+C₀ 後轉為獲利；賣權在 S_T 低於 K−P₀ 後轉為獲利。",
    svg: `
<svg viewBox="0 0 640 340" role="img" aria-labelledby="dg-inv-optpay-title" xmlns="http://www.w3.org/2000/svg">
  <title id="dg-inv-optpay-title">買權與賣權的到期損益圖</title>
  <rect class="dg-panel" x="25" y="18" width="290" height="304" rx="12"></rect>
  <rect class="dg-panel" x="325" y="18" width="290" height="304" rx="12"></rect>
  <text class="dg-label" x="170" y="46" text-anchor="middle">買權買方（Long Call）</text>
  <text class="dg-label" x="470" y="46" text-anchor="middle">賣權買方（Long Put）</text>
  <line class="dg-axis" x1="55" y1="285" x2="295" y2="285"></line>
  <line class="dg-axis" x1="55" y1="285" x2="55" y2="60"></line>
  <line class="dg-axis" x1="350" y1="285" x2="590" y2="285"></line>
  <line class="dg-axis" x1="350" y1="285" x2="350" y2="60"></line>
  <line class="dg-guide" x1="55" y1="235" x2="285" y2="235"></line>
  <line class="dg-guide" x1="350" y1="235" x2="580" y2="235"></line>
  <line class="dg-guide" x1="165" y1="235" x2="165" y2="285"></line>
  <line class="dg-guide" x1="460" y1="235" x2="460" y2="285"></line>
  <path class="dg-curve" d="M55 267 L165 267 L275 67"></path>
  <path class="dg-curve-alt" d="M350 63 L460 263 L570 263"></path>
  <circle class="dg-point" cx="183" cy="235" r="4"></circle>
  <circle class="dg-point" cx="445" cy="235" r="4"></circle>
  <text class="dg-label-sm" x="285" y="305" text-anchor="end">S(T)</text>
  <text class="dg-label-sm" x="585" y="305" text-anchor="end">S(T)</text>
  <text class="dg-label-sm" x="48" y="66" text-anchor="end">損益</text>
  <text class="dg-label-sm" x="343" y="66" text-anchor="end">損益</text>
  <text class="dg-label-sm" x="165" y="303" text-anchor="middle">K</text>
  <text class="dg-label-sm" x="460" y="303" text-anchor="middle">K</text>
  <text class="dg-label-sm" x="205" y="218">損益兩平</text>
  <text class="dg-label-sm" x="458" y="220">損益兩平</text>
  <text class="dg-label-sm" x="62" y="280">−C₀</text>
  <text class="dg-label-sm" x="357" y="280">−P₀</text>
  <text class="dg-label-sm" x="48" y="239" text-anchor="end">0</text>
  <text class="dg-label-sm" x="343" y="239" text-anchor="end">0</text>
</svg>`,
    variables: [
      ["S_T", "到期標的價格", "到期日標的資產的市場價格。"],
      ["K", "履約價格", "買權或賣權約定買賣標的的價格。"],
      ["C_0", "買權權利金", "買方期初支付的成本。"],
      ["P_0", "賣權權利金", "買方期初支付的成本。"]
    ],
    parameters: [
      ["r", "無風險利率", "影響權利金的折現與時間價值。"],
      ["T", "到期期間", "距到期日的時間。"],
      ["π", "損益", "到期內在價值減去權利金。"]
    ],
    note: "買權買方最大損失為權利金 C₀，最大獲利無限；賣權買方最大損失為權利金 P₀，最大獲利為 K−P₀。圖中未考慮交易成本與提前履約。"
  },
  "investment-09#4": {
    sectionTitle: "學習重點 5：Black–Scholes 定價與 Greeks",
    title: "掩護性買權與保護性賣權的損益",
    caption: "左圖為持有股票並賣出買權（掩護性買權），上方獲利被權利金與履約價封頂；右圖為持有股票並買入賣權（保護性賣權），下方損失被履約價限制。",
    svg: `
<svg viewBox="0 0 640 340" role="img" aria-labelledby="dg-inv-strategy-title" xmlns="http://www.w3.org/2000/svg">
  <title id="dg-inv-strategy-title">掩護性買權與保護性賣權的損益</title>
  <rect class="dg-panel" x="25" y="18" width="290" height="304" rx="12"></rect>
  <rect class="dg-panel" x="325" y="18" width="290" height="304" rx="12"></rect>
  <text class="dg-label" x="170" y="46" text-anchor="middle">掩護性買權（Covered Call）</text>
  <text class="dg-label" x="470" y="46" text-anchor="middle">保護性賣權（Protective Put）</text>
  <text class="dg-label-sm" x="170" y="64" text-anchor="middle">持有股票＋賣出買權</text>
  <text class="dg-label-sm" x="470" y="64" text-anchor="middle">持有股票＋買入賣權</text>
  <line class="dg-axis" x1="55" y1="285" x2="295" y2="285"></line>
  <line class="dg-axis" x1="55" y1="285" x2="55" y2="75"></line>
  <line class="dg-axis" x1="350" y1="285" x2="590" y2="285"></line>
  <line class="dg-axis" x1="350" y1="285" x2="350" y2="75"></line>
  <line class="dg-guide" x1="55" y1="120" x2="285" y2="120"></line>
  <line class="dg-guide" x1="350" y1="240" x2="580" y2="240"></line>
  <line class="dg-guide" x1="176" y1="120" x2="176" y2="285"></line>
  <line class="dg-guide" x1="449" y1="240" x2="449" y2="285"></line>
  <path class="dg-curve" d="M55 258 L176 93 L275 93"></path>
  <path class="dg-curve-alt" d="M350 264 L449 264 L570 99"></path>
  <circle class="dg-point" cx="156" cy="120" r="4"></circle>
  <circle class="dg-point" cx="467" cy="240" r="4"></circle>
  <text class="dg-label-sm" x="285" y="305" text-anchor="end">S(T)</text>
  <text class="dg-label-sm" x="585" y="305" text-anchor="end">S(T)</text>
  <text class="dg-label-sm" x="48" y="81" text-anchor="end">損益</text>
  <text class="dg-label-sm" x="343" y="81" text-anchor="end">損益</text>
  <text class="dg-label-sm" x="176" y="303" text-anchor="middle">K</text>
  <text class="dg-label-sm" x="449" y="303" text-anchor="middle">K</text>
  <text class="dg-label-sm" x="190" y="108">獲利上限</text>
  <text class="dg-label-sm" x="380" y="254">損失有限</text>
  <text class="dg-label-sm" x="185" y="138">損益兩平</text>
  <text class="dg-label-sm" x="48" y="124" text-anchor="end">0</text>
  <text class="dg-label-sm" x="455" y="225" text-anchor="end">損益兩平</text>
  <text class="dg-label-sm" x="343" y="244" text-anchor="end">0</text>
  <text class="dg-label-sm" x="62" y="274">−S₀＋C₀</text>
  <text class="dg-label-sm" x="357" y="278">−S₀−P₀＋K</text>
</svg>`,
    variables: [
      ["S_T", "到期標的價格", "到期日股票的市場價格。"],
      ["S_0", "期初股價", "建立策略時的股票價格。"],
      ["K", "履約價格", "買權或賣權約定的履約價。"],
      ["C_0, P_0", "權利金", "買權與賣權的期初價格。"]
    ],
    parameters: [
      ["r", "無風險利率", "影響權利金的時間價值。"],
      ["T", "到期期間", "策略持有至到期的時間。"],
      ["π", "策略損益", "到期總價值減去期初成本。"]
    ],
    note: "掩護性買權以放棄上方漲幅換取權利金，適合盤整偏多；保護性賣權像買保險，最大損失有限但需支付權利金。圖為到期日損益，未考慮交易成本。"
  },
  "investment-09#4-3": {
    sectionTitle: "學習重點 5：Black–Scholes 定價與 Greeks",
    kicker: "公式概念圖",
    title: "Black–Scholes 公式概念圖：現貨項、履約成本項與風險中立機率",
    caption: "買權價格可拆成「現貨價 × N(d₁)」的標的物價值項，減去「履約價折現 × N(d₂)」的履約成本項；賣權則相反。陰影只代表 N(d₂)／N(−d₂) 的風險中立價內機率；N(d₁) 是現貨項權重／Delta，不是同一塊面積。",
    svg: `
<svg viewBox="0 0 760 520" role="img" aria-labelledby="dg-bs-concept-title dg-bs-concept-desc" style="max-width:760px;display:block;margin-inline:auto" xmlns="http://www.w3.org/2000/svg">
  <title id="dg-bs-concept-title">Black–Scholes 公式概念圖</title>
  <desc id="dg-bs-concept-desc">買權價格拆成現貨價乘 N(d₁) 的標的物價值項，減去履約價折現乘 N(d₂) 的履約成本項；賣權價格則是履約價折現乘 N(−d₂) 減去現貨價乘 N(−d₁)。圖中陰影代表風險中立下的價內機率 N(d₂) 或 N(−d₂)；N(d₁)、N(−d₁) 是現貨項權重／Delta，不是同一塊面積。</desc>
  <defs>
    <marker id="dg-bs-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
      <path class="dg-arrow-head-soft" d="M0,0 L10,5 L0,10 z"></path>
    </marker>
  </defs>

  <rect class="dg-panel" x="16" y="16" width="356" height="488" rx="14"></rect>
  <rect class="dg-panel" x="388" y="16" width="356" height="488" rx="14"></rect>

  <text class="dg-label dg-label-strong" x="194" y="46" text-anchor="middle">買權 Call</text>
  <text class="dg-label-sm" x="194" y="68" text-anchor="middle">C = S₀N(d₁) − K e<tspan class="dg-sup" dy="-5">−rT</tspan><tspan dy="5"> N(d₂)</tspan></text>
  <text class="dg-label dg-label-strong" x="566" y="46" text-anchor="middle">賣權 Put</text>
  <text class="dg-label-sm" x="566" y="68" text-anchor="middle">P = K e<tspan class="dg-sup" dy="-5">−rT</tspan><tspan dy="5"> N(−d₂) − S₀N(−d₁)</tspan></text>

  <line class="dg-axis" x1="44" y1="330" x2="344" y2="330" marker-end="url(#dg-bs-arrow)"></line>
  <line class="dg-axis" x1="44" y1="330" x2="44" y2="96" marker-end="url(#dg-bs-arrow)"></line>
  <line class="dg-axis" x1="416" y1="330" x2="716" y2="330" marker-end="url(#dg-bs-arrow)"></line>
  <line class="dg-axis" x1="416" y1="330" x2="416" y2="96" marker-end="url(#dg-bs-arrow)"></line>
  <text class="dg-label-sm" x="344" y="350" text-anchor="end">S(T)</text>
  <text class="dg-label-sm" x="716" y="350" text-anchor="end">S(T)</text>
  <text class="dg-label-sm" x="35" y="210" text-anchor="middle" transform="rotate(-90 35 210)">f(S(T))</text>
  <text class="dg-label-sm" x="407" y="210" text-anchor="middle" transform="rotate(-90 407 210)">f(S(T))</text>

  <path class="dg-curve" d="M48 326 C 90 326 105 300 122 240 C 140 176 162 138 190 132 C 218 138 240 176 258 240 C 275 300 290 326 336 326"></path>
  <path class="dg-curve" d="M420 326 C 462 326 477 300 494 240 C 512 176 534 138 562 132 C 590 138 612 176 630 240 C 647 300 662 326 708 326"></path>

  <path class="dg-area-accent" d="M250 214.1 C 252.8 222.2 255.4 230.8 258 240 C 275 300 290 326 336 326 L250 326 Z"></path>
  <line class="dg-guide" x1="250" y1="214.1" x2="250" y2="330"></line>
  <text class="dg-label-sm" x="250" y="350" text-anchor="middle">K</text>
  <text class="dg-label-sm" x="285" y="250" text-anchor="middle">N(d₂)</text>
  <text class="dg-label-xs" x="285" y="265" text-anchor="middle">風險中立價內機率</text>
  <line class="dg-arrow-line" x1="285" y1="270" x2="275" y2="292" marker-end="url(#dg-bs-arrow)"></line>

  <path class="dg-area-accent" d="M420 326 C 462 326 477 300 494 240 C 496 233.1 498 226.4 500 220.1 L500 326 Z"></path>
  <line class="dg-guide" x1="500" y1="220.1" x2="500" y2="330"></line>
  <text class="dg-label-sm" x="500" y="350" text-anchor="middle">K</text>
  <text class="dg-label-sm" x="455" y="300" text-anchor="middle">N(−d₂)</text>
  <text class="dg-label-xs" x="455" y="315" text-anchor="middle">風險中立價內機率</text>

  <rect class="dg-callout-accent" x="50" y="82" width="150" height="36" rx="8"></rect>
  <text class="dg-label-sm" x="125" y="98" text-anchor="middle">S₀N(d₁)</text>
  <text class="dg-label-xs" x="125" y="111" text-anchor="middle">現貨項權重／Delta</text>
  <line class="dg-arrow-line" x1="160" y1="118" x2="185" y2="130" marker-end="url(#dg-bs-arrow)"></line>

  <rect class="dg-callout-strike" x="210" y="82" width="150" height="36" rx="8"></rect>
  <text class="dg-label-sm" x="285" y="98" text-anchor="middle">K e<tspan class="dg-sup" dy="-5">−rT</tspan><tspan dy="5"> N(d₂)</tspan></text>
  <text class="dg-label-xs" x="285" y="111" text-anchor="middle">履約成本項</text>
  <line class="dg-arrow-line" x1="285" y1="118" x2="251" y2="222" marker-end="url(#dg-bs-arrow)"></line>

  <rect class="dg-callout-strike" x="410" y="82" width="150" height="36" rx="8"></rect>
  <text class="dg-label-sm" x="485" y="98" text-anchor="middle">K e<tspan class="dg-sup" dy="-5">−rT</tspan><tspan dy="5"> N(−d₂)</tspan></text>
  <text class="dg-label-xs" x="485" y="111" text-anchor="middle">履約價折現項</text>
  <line class="dg-arrow-line" x1="485" y1="118" x2="498" y2="216" marker-end="url(#dg-bs-arrow)"></line>

  <rect class="dg-callout-accent" x="580" y="82" width="150" height="36" rx="8"></rect>
  <text class="dg-label-sm" x="655" y="98" text-anchor="middle">S₀N(−d₁)</text>
  <text class="dg-label-xs" x="655" y="111" text-anchor="middle">標的物價值項（權重）</text>
  <line class="dg-arrow-line" x1="620" y1="118" x2="600" y2="190" marker-end="url(#dg-bs-arrow)"></line>

  <rect class="dg-callout" x="40" y="370" width="308" height="54" rx="10"></rect>
  <text class="dg-label-sm" x="194" y="392" text-anchor="middle">買權 = 現貨項 − 履約成本</text>
  <text class="dg-label-xs" x="194" y="408" text-anchor="middle">S₀N(d₁) − K e<tspan class="dg-sup" dy="-5">−rT</tspan><tspan dy="5">N(d₂)</tspan></text>

  <rect class="dg-callout" x="412" y="370" width="308" height="54" rx="10"></rect>
  <text class="dg-label-sm" x="566" y="392" text-anchor="middle">賣權 = 履約價折現 − 標的物價值</text>
  <text class="dg-label-xs" x="566" y="408" text-anchor="middle">K e<tspan class="dg-sup" dy="-5">−rT</tspan><tspan dy="5">N(−d₂) − S₀N(−d₁)</tspan></text>

  <text class="dg-label-xs" x="380" y="462" text-anchor="middle">陰影是風險中立下的價內機率 N(d₂)／N(−d₂)；N(d₁)／N(−d₁) 是現貨項權重，不是同一塊面積。</text>
  <text class="dg-label-xs" x="380" y="480" text-anchor="middle">折現只作用在履約價 K；S₀ 已經是現值。</text>
</svg>`,
    variables: [
      ["S₀", "期初價格", "目前標的物現貨價格。"],
      ["K", "履約價", "到期時買賣標的的約定價格。"],
      ["N(d₁)", "現貨項權重", "風險中立測度下標的物價值項的權重，也是買權 Delta。"],
      ["N(d₂)", "履約項權重", "風險中立測度下履約價成本項的權重；可解讀為到期價內的風險中立機率。"],
      ["N(−d₁)", "賣權現貨權重", "由 N(−d₁)=1−N(d₁) 得到；賣權標的物項的累積機率值，也是賣權 Delta 絕對值的來源。"],
      ["N(−d₂)", "賣權履約權重", "由 N(−d₂)=1−N(d₂) 得到；賣權履約價折現項的累積機率值。"]
    ],
    parameters: [
      ["r", "利率", "連續複利無風險利率，用於履約價折現。"],
      ["T", "到期", "距到期年數，也是履約價折現與 d₁、d₂ 的時間基礎。"],
      ["σ", "波動", "標的報酬的年化波動率。"],
      ["d₁、d₂", "中間值", "整合現貨價、履約價、利率、波動率與到期時間的中間變數。"]
    ],
    note: "此圖為公式概念示意：陰影代表風險中立下的價內機率 N(d₂)／N(−d₂)；N(d₁)／N(−d₁) 是現貨項權重／Delta，不是同一塊面積，也不應直接解讀為單純的獲利機率。折現只作用在履約價 K，現貨價 S₀ 已是現在價值。"
  },
  "investment-15#2": {
    sectionTitle: "學習重點 3：型態分析與風險控制",
    title: "頭肩頂型態、頸線與目標價",
    caption: "頭肩頂是常見的反轉型態：左肩、頭部、右肩依序出現，頸線連接兩次回檔低點。價格跌破頸線後，理論目標價約等於頭部到頸線的垂直距離。",
    svg: `
<svg viewBox="0 0 640 340" role="img" aria-labelledby="dg-inv-pattern-title" xmlns="http://www.w3.org/2000/svg">
  <title id="dg-inv-pattern-title">頭肩頂型態、頸線與目標價</title>
  <line class="dg-axis" x1="60" y1="300" x2="610" y2="300"></line>
  <line class="dg-axis" x1="60" y1="300" x2="60" y2="60"></line>
  <text class="dg-label-sm" x="610" y="322" text-anchor="end">時間</text>
  <text class="dg-label-sm" x="52" y="54" text-anchor="end">股價</text>
  <path class="dg-curve" d="M80 250 L120 210 L165 120 L210 170 L260 155 L320 80 L380 160 L430 125 L470 190 L520 245 L570 260"></path>
  <line class="dg-guide" x1="80" y1="178" x2="590" y2="148"></line>
  <line class="dg-guide" x1="470" y1="247" x2="590" y2="247"></line>
  <line class="dg-guide" x1="320" y1="80" x2="320" y2="164"></line>
  <circle class="dg-point" cx="165" cy="120" r="4"></circle>
  <circle class="dg-point" cx="320" cy="80" r="5"></circle>
  <circle class="dg-point" cx="430" cy="125" r="4"></circle>
  <circle class="dg-point" cx="451" cy="156" r="5"></circle>
  <text class="dg-label-sm" x="165" y="108" text-anchor="middle">左肩</text>
  <text class="dg-label-sm" x="320" y="68" text-anchor="middle">頭部</text>
  <text class="dg-label-sm" x="430" y="113" text-anchor="middle">右肩</text>
  <text class="dg-label-sm" x="500" y="138">頸線（支撐）</text>
  <text class="dg-label-sm" x="465" y="282">目標價（頭部至頸線）</text>
  <text class="dg-label-sm" x="330" y="200">型態高度</text>
  <line class="dg-guide" x1="425" y1="230" x2="449" y2="170"></line>
  <text class="dg-label-sm" x="420" y="235" text-anchor="end">跌破頸線</text>
</svg>`,
    variables: [
      ["P", "股價", "技術分析的主要觀察對象。"],
      ["頸線", "支撐線", "連接左肩與右肩回檔低點的水準。"],
      ["頭部", "最高點", "型態中的最高價位。"],
      ["目標價", "量測目標", "頸線減去頭部至頸線的垂直距離。"],
      ["V", "成交量", "確認突破或跌破是否有效。"]
    ],
    parameters: [
      ["H", "型態高度", "頭部至頸線的垂直距離。"],
      ["V*", "確認量", "突破時高於平均的成交量水準。"]
    ],
    note: "型態分析是機率而非保證；跌破頸線需成交量確認，停損常設在頸線上方或右肩上方。目標價僅供參考，不代表一定會到達。"
  }
};

Object.assign(window.INVESTMENT_DIAGRAMS, {
  "investment-03#1": {
    sectionTitle: "學習重點 2：風險的種類與衡量",
    kicker: "題庫導向圖解",
    title: "VaR 與最大回撤：尾端損失與淨值路徑",
    formula: String.raw`VaR_{\alpha}=V_0 z_{\alpha}\sigma\sqrt{t},\qquad MDD=\max_t\frac{P_t-\max_{s\le t}P_s}{\max_{s\le t}P_s}`,
    caption: "左圖為報酬常態分配，陰影尾端對應給定信賴水準下的 VaR；右圖為淨值路徑，最大回撤是從歷史高點到隨後低點的最大跌幅。VaR 衡量單期尾端損失，最大回撤衡量實際路徑的痛苦程度，兩者不能互相取代。",
    svg: `
<svg viewBox="0 0 720 370" role="img" aria-labelledby="dg-var-title dg-var-desc" xmlns="http://www.w3.org/2000/svg">
  <title id="dg-var-title">VaR 與最大回撤：尾端損失與淨值路徑</title>
  <desc id="dg-var-desc">左圖常態分配尾端陰影標示 VaR；右圖淨值從高點下跌到低點，標示最大回撤。</desc>
  <text class="dg-label-sm" x="190" y="24" text-anchor="middle">報酬分布與 VaR</text>
  <line class="dg-axis" x1="50" y1="290" x2="350" y2="290"></line>
  <line class="dg-axis" x1="50" y1="290" x2="50" y2="50"></line>
  <path class="dg-curve" d="M60 286 C 120 286 125 100 190 100 C 255 100 260 286 330 286"></path>
  <path class="dg-tail" d="M60 286 C 90 286 105 250 112 220 L112 290 Z"></path>
  <line class="dg-guide" x1="112" y1="220" x2="112" y2="290"></line>
  <text class="dg-label-sm" x="112" y="312" text-anchor="middle">−VaR</text>
  <text class="dg-label-sm" x="190" y="88" text-anchor="middle">平均報酬</text>
  <text class="dg-label-xs" x="190" y="330" text-anchor="middle">95% 信賴水準：左尾 5% 的損失門檻</text>
  <text class="dg-label-sm" x="530" y="24" text-anchor="middle">淨值路徑與最大回撤</text>
  <line class="dg-axis" x1="390" y1="290" x2="700" y2="290"></line>
  <line class="dg-axis" x1="390" y1="290" x2="390" y2="50"></line>
  <path class="dg-curve" d="M410 230 L455 140 L500 160 L545 110 L590 245 L640 220 L685 235"></path>
  <circle class="dg-point" cx="545" cy="110" r="5"></circle>
  <circle class="dg-point" cx="590" cy="245" r="5"></circle>
  <line class="dg-guide" x1="545" y1="110" x2="590" y2="110"></line>
  <line class="dg-guide" x1="590" y1="110" x2="590" y2="245"></line>
  <text class="dg-label-sm" x="535" y="100" text-anchor="end">高峰</text>
  <text class="dg-label-sm" x="600" y="260">低點</text>
  <text class="dg-label-sm" x="617" y="170" text-anchor="start">MDD = 25%</text>
  <text class="dg-label-xs" x="545" y="330" text-anchor="middle">最大回撤 =（低點 − 高峰）÷ 高峰</text>
</svg>`,
    variables: [
      ["VaR", "風險值", "給定信賴水準與持有期間下的損失門檻。"],
      ["MDD", "最大回撤", "從歷史高點到隨後低點的最大跌幅。"],
      ["σ", "報酬標準差", "參數法 VaR 的核心輸入。"],
      ["V", "投資組合價值", "VaR 以金額表示時乘以組合價值。"]
    ],
    parameters: [
      ["信賴水準", "例如 95% 或 99%", "信賴水準越高，VaR 越大。"],
      ["持有期間", "例如 1 日或 10 日", "VaR 隨持有期間平方根放大。"],
      ["z", "標準常態分位數", "95% 單尾約 1.65，99% 約 2.33。"]
    ],
    note: "左圖為常態分配示意，右圖為虛構淨值路徑；VaR 不是最大可能損失，最大回撤也不是未來保證。"
  },

  "investment-07#0": {
    sectionTitle: "學習重點 1：債券價格與現金流",
    kicker: "題庫導向圖解",
    title: "債券現金流時間軸與應計利息",
    formula: String.raw`P=\sum_{t=1}^{n}\frac{C}{(1+y)^t}+\frac{F}{(1+y)^n},\qquad AI=C\times\frac{t}{T}`,
    caption: "時間軸上的短條代表每期票息 C，最後一期加上面額 F。若投資人在兩個付息日之間買進，賣方已累積的利息要由買方補償，稱為應計利息 AI；清洗價格是不含 AI 的報價，全價則是實際交割金額。",
    svg: `
<svg viewBox="0 0 640 330" role="img" aria-labelledby="dg-bondcf-title dg-bondcf-desc" xmlns="http://www.w3.org/2000/svg">
  <title id="dg-bondcf-title">債券現金流時間軸與應計利息</title>
  <desc id="dg-bondcf-desc">時間軸顯示每期票息與到期面額；結算日落在兩個付息日之間，應計利息為上次付息日至結算日的利息。</desc>
  <line class="dg-axis" x1="60" y1="210" x2="600" y2="210"></line>
  <text class="dg-label-sm" x="600" y="236" text-anchor="end">時間</text>
  <line class="dg-guide" x1="140" y1="80" x2="140" y2="230"></line>
  <line class="dg-guide" x1="260" y1="80" x2="260" y2="230"></line>
  <line class="dg-guide" x1="380" y1="80" x2="380" y2="230"></line>
  <line class="dg-guide" x1="500" y1="80" x2="500" y2="230"></line>
  <line class="dg-guide" x1="580" y1="80" x2="580" y2="230"></line>
  <line class="dg-bar" x1="140" y1="170" x2="140" y2="210"></line>
  <line class="dg-bar" x1="260" y1="170" x2="260" y2="210"></line>
  <line class="dg-bar" x1="380" y1="170" x2="380" y2="210"></line>
  <line class="dg-bar" x1="500" y1="170" x2="500" y2="210"></line>
  <line class="dg-bar" x1="580" y1="130" x2="580" y2="210"></line>
  <text class="dg-label-sm" x="140" y="160" text-anchor="middle">C</text>
  <text class="dg-label-sm" x="260" y="160" text-anchor="middle">C</text>
  <text class="dg-label-sm" x="380" y="160" text-anchor="middle">C</text>
  <text class="dg-label-sm" x="500" y="160" text-anchor="middle">C</text>
  <text class="dg-label-sm" x="580" y="118" text-anchor="middle">C + F</text>
  <text class="dg-label-xs" x="140" y="250" text-anchor="middle">付息日</text>
  <text class="dg-label-xs" x="580" y="250" text-anchor="middle">到期日</text>
  <line class="dg-guide" x1="320" y1="290" x2="320" y2="210"></line>
  <circle class="dg-point" cx="320" cy="210" r="5"></circle>
  <text class="dg-label-sm" x="320" y="310" text-anchor="middle">結算日</text>
  <path class="dg-brace" d="M260 280 C 280 280 300 292 320 292 C 340 292 360 280 380 280"></path>
  <text class="dg-label-xs" x="320" y="276" text-anchor="middle">應計利息 AI = C × 已過天數 ÷ 當期天數</text>
  <text class="dg-label-xs" x="320" y="34" text-anchor="middle">清洗價格 + 應計利息 = 全價（實際交割金額）</text>
</svg>`,
    variables: [
      ["C", "每期票息", "票面利率乘以面額，再依付息頻率分攤。"],
      ["F", "面額", "到期償還的本金。"],
      ["AI", "應計利息", "上次付息日至結算日已產生但未支付的利息。"],
      ["T", "當期天數", "兩個付息日之間的天數，依計息慣例計算。"],
      ["t", "已過天數", "上次付息日至結算日的天數。"]
    ],
    parameters: [
      ["付息頻率", "每年、每半年或每季", "決定每期票息與期間單位。"],
      ["計息慣例", "Actual/Actual、30/360 等", "影響應計利息的天數計算。"],
      ["清洗報價", "不含 AI", "市場慣例；交割時另加 AI。"]
    ],
    note: "本圖為概念時間軸，未按實際日期繪製；不同市場與債券的計息慣例不同，考試若未指定，通常以題目給定的期間為準。"
  },

  "investment-08#1": {
    sectionTitle: "學習重點 2：股票評價",
    kicker: "題庫導向圖解",
    title: "DDM 與 P/E 評價架構：從 EPS 到合理價",
    formula: String.raw`P_0=\frac{D_1}{r-g},\qquad \frac{P}{E}=\frac{payout}{r-g}`,
    caption: "左側從 EPS 與股利發放率得到 D1，再用必要報酬率 r 與成長率 g 折現為 P0；右側把 P/E 拆成 payout ÷ (r − g)。同一組假設下，DDM 與 P/E 應得到一致的合理價；若市價隱含的 P/E 更高，代表市場對成長或風險的假設更樂觀。",
    svg: `
<svg viewBox="0 0 640 360" role="img" aria-labelledby="dg-ddm-title dg-ddm-desc" xmlns="http://www.w3.org/2000/svg">
  <title id="dg-ddm-title">DDM 與 P/E 評價架構</title>
  <desc id="dg-ddm-desc">EPS 乘上股利發放率得到 D1，D1 除以 r 減 g 得到 P0；P/E 等於 payout 除以 r 減 g。</desc>
  <defs>
    <marker id="dg-ddm-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
      <path class="dg-arrow-head" d="M0,0 L10,5 L0,10 z"></path>
    </marker>
  </defs>
  <rect class="dg-box" x="20" y="40" width="150" height="58" rx="10"></rect>
  <text class="dg-label dg-label-strong" x="95" y="64" text-anchor="middle">EPS</text>
  <text class="dg-label-xs" x="95" y="84" text-anchor="middle">每股盈餘</text>
  <rect class="dg-box" x="20" y="136" width="150" height="58" rx="10"></rect>
  <text class="dg-label dg-label-strong" x="95" y="160" text-anchor="middle">payout</text>
  <text class="dg-label-xs" x="95" y="180" text-anchor="middle">股利發放率</text>
  <line class="dg-arrow" x1="95" y1="98" x2="95" y2="136" marker-end="url(#dg-ddm-arrow)"></line>
  <rect class="dg-box dg-box-accent" x="230" y="88" width="150" height="58" rx="10"></rect>
  <text class="dg-label dg-label-strong" x="305" y="112" text-anchor="middle">D1</text>
  <text class="dg-label-xs" x="305" y="132" text-anchor="middle">下一期股利</text>
  <line class="dg-arrow" x1="170" y1="165" x2="230" y2="125" marker-end="url(#dg-ddm-arrow)"></line>
  <rect class="dg-box" x="440" y="40" width="170" height="58" rx="10"></rect>
  <text class="dg-label dg-label-strong" x="525" y="64" text-anchor="middle">r、g</text>
  <text class="dg-label-xs" x="525" y="84" text-anchor="middle">必要報酬、成長率</text>
  <line class="dg-arrow" x1="380" y1="112" x2="440" y2="80" marker-end="url(#dg-ddm-arrow)"></line>
  <rect class="dg-box dg-box-outcome" x="230" y="190" width="380" height="64" rx="10"></rect>
  <text class="dg-label dg-label-strong" x="420" y="216" text-anchor="middle">P0 = D1 ÷ (r − g)</text>
  <text class="dg-label-xs" x="420" y="238" text-anchor="middle">高登成長模型；r &gt; g</text>
  <line class="dg-arrow" x1="305" y1="146" x2="305" y2="190" marker-end="url(#dg-ddm-arrow)"></line>
  <rect class="dg-box" x="20" y="280" width="590" height="54" rx="10"></rect>
  <text class="dg-label" x="315" y="304" text-anchor="middle">P/E = payout ÷ (r − g)</text>
  <text class="dg-label-xs" x="315" y="322" text-anchor="middle">若市價 P/E 高於合理 P/E，可能隱含更高成長或更低風險溢酬</text>
  <line class="dg-arrow" x1="420" y1="254" x2="420" y2="280" marker-end="url(#dg-ddm-arrow)"></line>
</svg>`,
    variables: [
      ["D1", "下一期股利", "EPS 乘上 payout。"],
      ["P0", "合理股價", "未來股利現值；高登模型為 D1 ÷ (r − g)。"],
      ["P/E", "本益比", "股價除以每股盈餘；可拆成 payout ÷ (r − g)。"],
      ["payout", "股利發放率", "每股股利除以每股盈餘。"],
      ["g", "股利成長率", "長期永續成長率，必須小於 r。"]
    ],
    parameters: [
      ["r", "必要報酬率", "由風險與市場報酬決定。"],
      ["ROE", "股東權益報酬率", "影響可持續成長率 g = ROE × 保留率。"],
      ["成長階段", "高成長或穩定成長", "多階段 DDM 要把預測期與終值分開。"]
    ],
    note: "本圖為概念架構，未代入實際數值；高登模型對 g 與 r 非常敏感，g 接近 r 時估值會急速膨脹。"
  },

  "investment-10#1": {
    sectionTitle: "學習重點 2：期貨價格與基差",
    kicker: "題庫導向圖解",
    title: "期貨價格與基差收斂",
    formula: String.raw`F_0=S_0e^{(r-q)T},\qquad \text{基差}=S-F`,
    caption: "上圖為現貨價格 S 與期貨價格 F 的路徑；期貨價格反映持有成本，通常高於現貨（正價差）。下圖為基差 = S − F，隨到期日接近而收斂至 0；避險者承擔的是收斂路徑不確定的基差風險。",
    svg: `
<svg viewBox="0 0 640 400" role="img" aria-labelledby="dg-basis-title dg-basis-desc" xmlns="http://www.w3.org/2000/svg">
  <title id="dg-basis-title">期貨價格與基差收斂</title>
  <desc id="dg-basis-desc">上圖現貨與期貨價格隨時間上升並在到期日收斂；下圖基差由負值收斂至零。</desc>
  <text class="dg-label-sm" x="320" y="22" text-anchor="middle">價格路徑</text>
  <line class="dg-axis" x1="70" y1="180" x2="610" y2="180"></line>
  <line class="dg-axis" x1="70" y1="180" x2="70" y2="40"></line>
  <text class="dg-label-sm" x="610" y="202" text-anchor="end">時間 t</text>
  <text class="dg-label-sm" x="62" y="34" text-anchor="end">價格</text>
  <line class="dg-curve-soft" x1="90" y1="150" x2="560" y2="90"></line>
  <line class="dg-curve" x1="90" y1="110" x2="560" y2="90"></line>
  <circle class="dg-point" cx="560" cy="90" r="5"></circle>
  <text class="dg-label-sm" x="120" y="146">現貨 S</text>
  <text class="dg-label-sm" x="120" y="106">期貨 F</text>
  <text class="dg-label-sm" x="570" y="84">到期 F = S</text>
  <text class="dg-label-xs" x="80" y="204">F 高於 S：正價差（contango）</text>
  <text class="dg-label-sm" x="320" y="246" text-anchor="middle">基差 = 現貨 − 期貨</text>
  <line class="dg-axis" x1="70" y1="360" x2="610" y2="360"></line>
  <line class="dg-axis" x1="70" y1="300" x2="70" y2="390"></line>
  <line class="dg-guide" x1="70" y1="330" x2="610" y2="330"></line>
  <text class="dg-label-sm" x="62" y="332" text-anchor="end">0</text>
  <path class="dg-curve-alt" d="M90 350 C 180 344 300 338 420 334 C 500 332 540 330 560 330"></path>
  <text class="dg-label-sm" x="120" y="378">負基差</text>
  <text class="dg-label-sm" x="500" y="320" text-anchor="end">到期收斂至 0</text>
</svg>`,
    variables: [
      ["S", "現貨價格", "標的資產的即期價格。"],
      ["F", "期貨價格", "未來交割的約定價格。"],
      ["基差", "S − F", "避險效果的核心；到期收斂至 0。"],
      ["T", "到期時間", "持有成本與收斂的時間。"],
      ["q", "持有收益", "股利、便利收益或外幣利率。"]
    ],
    parameters: [
      ["r", "無風險利率", "持有現貨的資金成本。"],
      ["持有收益率", "持有收益", "降低持有成本，可能造成逆價差。"],
      ["儲存成本", "商品期貨", "增加持有成本，使期貨價格上升。"]
    ],
    note: "本圖為概念示意，未按實際價格繪製；期貨價格不一定永遠高於現貨，便利收益高或供給緊張時可能出現逆價差。"
  },

  "investment-10#2": {
    sectionTitle: "學習重點 3：避險與交易策略",
    kicker: "題庫導向圖解",
    title: "指數期貨避險：β 調整與契約數",
    formula: String.raw`N=\frac{(\beta^*-\beta)V}{F\times \text{乘數}}`,
    caption: "先用現貨部位價值 V、現貨 Beta 與目標 Beta 算出需要調整的系統風險，再除以每口期貨契約價值（期貨價格 × 乘數），得到契約數 N。N 為負代表賣出期貨；把 Beta 降到 0 就是全數避險。",
    svg: `
<svg viewBox="0 0 640 330" role="img" aria-labelledby="dg-betahedge-title dg-betahedge-desc" xmlns="http://www.w3.org/2000/svg">
  <title id="dg-betahedge-title">指數期貨避險：β 調整與契約數</title>
  <desc id="dg-betahedge-desc">現貨部位價值、現貨 Beta、目標 Beta 與期貨契約價值共同決定期貨契約數。</desc>
  <defs>
    <marker id="dg-betahedge-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
      <path class="dg-arrow-head" d="M0,0 L10,5 L0,10 z"></path>
    </marker>
  </defs>
  <rect class="dg-box" x="20" y="30" width="180" height="60" rx="10"></rect>
  <text class="dg-label dg-label-strong" x="110" y="54" text-anchor="middle">現貨部位 V</text>
  <text class="dg-label-xs" x="110" y="74" text-anchor="middle">股票組合市值</text>
  <rect class="dg-box" x="230" y="30" width="180" height="60" rx="10"></rect>
  <text class="dg-label dg-label-strong" x="320" y="54" text-anchor="middle">β現貨 → β目標</text>
  <text class="dg-label-xs" x="320" y="74" text-anchor="middle">要降低或提高系統風險</text>
  <rect class="dg-box" x="440" y="30" width="180" height="60" rx="10"></rect>
  <text class="dg-label dg-label-strong" x="530" y="54" text-anchor="middle">期貨 F × 乘數</text>
  <text class="dg-label-xs" x="530" y="74" text-anchor="middle">每口契約價值</text>
  <line class="dg-arrow" x1="200" y1="60" x2="230" y2="60" marker-end="url(#dg-betahedge-arrow)"></line>
  <line class="dg-arrow" x1="410" y1="60" x2="440" y2="60" marker-end="url(#dg-betahedge-arrow)"></line>
  <rect class="dg-box dg-box-outcome" x="120" y="140" width="400" height="76" rx="10"></rect>
  <text class="dg-label dg-label-strong" x="320" y="168" text-anchor="middle">N = (β目標 − β現貨) × V ÷ (F × 乘數)</text>
  <text class="dg-label-xs" x="320" y="192" text-anchor="middle">N &lt; 0 賣出期貨；N &gt; 0 買進期貨</text>
  <line class="dg-arrow" x1="320" y1="90" x2="320" y2="140" marker-end="url(#dg-betahedge-arrow)"></line>
  <rect class="dg-panel" x="20" y="246" width="600" height="52" rx="10"></rect>
  <text class="dg-label-sm" x="320" y="270" text-anchor="middle">例：V = 1,000 萬、β現貨 = 1.2、β目標 = 0.6、F = 10,000、乘數 = 200</text>
  <text class="dg-label-sm" x="320" y="290" text-anchor="middle">N = (0.6 − 1.2) × 1,000 萬 ÷ 200 萬 = −3 口（賣出 3 口）</text>
</svg>`,
    variables: [
      ["V", "現貨部位價值", "要被避險的股票或投資組合市值。"],
      ["β現貨", "現貨 Beta", "投資組合目前的系統風險。"],
      ["β目標", "目標 Beta", "希望調整到的系統風險；0 代表全數避險。"],
      ["F", "期貨價格", "指數期貨的點數。"],
      ["N", "契約數", "正數買進、負數賣出。"]
    ],
    parameters: [
      ["乘數", "每點契約價值", "台指期每點 200 元等，依契約規定。"],
      ["保證金", "原始與維持保證金", "影響資金效率與追繳風險。"],
      ["基差", "現貨減期貨", "影響避險效果，無法完全消除。"]
    ],
    note: "本圖為計算架構，未考慮期貨 Beta 不等於 1、基差變動、保證金追繳與交易成本；實務避險比率可能偏離理論契約數。"
  },

  "investment-11#1": {
    sectionTitle: "學習重點 2：權證、可轉換公司債與結構型商品",
    kicker: "題庫導向圖解",
    title: "可轉債拆解：純債券＋買權",
    formula: String.raw`CV=P_S\times\frac{F}{K},\qquad \text{轉換溢價}=\frac{P_{CB}}{CV}-1`,
    caption: "可轉換公司債可拆成純債券與買權：純債券提供票息與面額，買權讓持有人按轉換價格換成股票。轉換價值 = 股價 × 面額 ÷ 轉換價格；可轉債市價高於轉換價值時為溢價，低於時為折價。",
    svg: `
<svg viewBox="0 0 640 340" role="img" aria-labelledby="dg-cb-title dg-cb-desc" xmlns="http://www.w3.org/2000/svg">
  <title id="dg-cb-title">可轉債拆解：純債券加買權</title>
  <desc id="dg-cb-desc">可轉換公司債由純債券與買權組成；轉換價值由股價、面額與轉換價格決定。</desc>
  <defs>
    <marker id="dg-cb-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
      <path class="dg-arrow-head" d="M0,0 L10,5 L0,10 z"></path>
    </marker>
  </defs>
  <rect class="dg-box dg-box-accent" x="200" y="24" width="240" height="60" rx="10"></rect>
  <text class="dg-label dg-label-strong" x="320" y="50" text-anchor="middle">可轉換公司債</text>
  <text class="dg-label-xs" x="320" y="70" text-anchor="middle">票息＋轉換選擇權</text>
  <line class="dg-arrow" x1="260" y1="84" x2="140" y2="130" marker-end="url(#dg-cb-arrow)"></line>
  <line class="dg-arrow" x1="380" y1="84" x2="500" y2="130" marker-end="url(#dg-cb-arrow)"></line>
  <rect class="dg-box" x="20" y="130" width="240" height="92" rx="10"></rect>
  <text class="dg-label dg-label-strong" x="140" y="156" text-anchor="middle">純債券</text>
  <text class="dg-label-sm" x="140" y="180" text-anchor="middle">每期票息 C</text>
  <text class="dg-label-sm" x="140" y="202" text-anchor="middle">到期面額 F</text>
  <rect class="dg-box" x="380" y="130" width="240" height="92" rx="10"></rect>
  <text class="dg-label dg-label-strong" x="500" y="156" text-anchor="middle">買權</text>
  <text class="dg-label-sm" x="500" y="180" text-anchor="middle">按轉換價格 K 換股</text>
  <text class="dg-label-sm" x="500" y="202" text-anchor="middle">股價上漲時有價值</text>
  <rect class="dg-box dg-box-outcome" x="40" y="252" width="560" height="64" rx="10"></rect>
  <text class="dg-label" x="320" y="276" text-anchor="middle">轉換價值 CV = 股價 × 面額 ÷ 轉換價格</text>
  <text class="dg-label-xs" x="320" y="298" text-anchor="middle">轉換溢價 = 可轉債市價 ÷ CV − 1；CV 是價值下限的概念</text>
</svg>`,
    variables: [
      ["CV", "轉換價值", "轉換成股票後的市場價值。"],
      ["K", "轉換價格", "每股的約定轉換價。"],
      ["F", "面額", "可轉債的本金。"],
      ["P_S", "股價", "標的股票市價。"],
      ["P_CB", "可轉債市價", "市場交易的價格。"]
    ],
    parameters: [
      ["轉換比率", "F ÷ K", "每張債券可換得的股數。"],
      ["波動率", "股價不確定性", "波動越大，買權價值越高。"],
      ["信用風險", "發行人違約風險", "影響純債券部分與整體價格。"]
    ],
    note: "本圖為概念拆解，未考慮稀釋、賣回權、贖回權與信用價差；實務可轉債定價比「純債券＋買權」更複雜。"
  },
  "investment-04#3": {
    sectionTitle: "學習重點 4：CAL（資本配置線）",
    title: "資本配置線：無風險資產與風險組合 P 的配置",
    caption: "CAL 從無風險利率 R_f 出發，通過風險組合 P，斜率為夏普比率。R_f 到 P 的實線是貸出部位（0<y<1）；P 之後的虛線是以無風險利率借入、加碼 P 的槓桿部位（y>1）。C 點為 y=0.5 的配置。",
    svg: `
<svg viewBox="0 0 640 360" role="img" aria-labelledby="dg-inv-cal-title" xmlns="http://www.w3.org/2000/svg">
  <title id="dg-inv-cal-title">資本配置線 CAL：無風險資產與風險組合 P 的配置</title>
  <line class="dg-axis" x1="70" y1="310" x2="610" y2="310"></line>
  <line class="dg-axis" x1="70" y1="310" x2="70" y2="40"></line>
  <text class="dg-label-sm" x="610" y="332" text-anchor="end">總風險 σ</text>
  <text class="dg-label-sm" x="62" y="34" text-anchor="end">E(R)</text>
  <line class="dg-curve" x1="90" y1="250" x2="330" y2="112"></line>
  <line class="dg-curve-alt" x1="330" y1="112" x2="560" y2="20" stroke-dasharray="8 6"></line>
  <line class="dg-guide" x1="330" y1="112" x2="330" y2="310"></line>
  <circle class="dg-point" cx="90" cy="250" r="5"></circle>
  <text class="dg-label-sm" x="48" y="255" text-anchor="end">R<tspan class="dg-sup" dy="4">f</tspan></text>
  <circle class="dg-point" cx="330" cy="112" r="6"></circle>
  <text class="dg-label-sm" x="342" y="104">P（風險組合）</text>
  <text class="dg-label-xs" x="330" y="330" text-anchor="middle">σ_P</text>
  <circle cx="210" cy="181" r="5" style="fill:var(--success)"></circle>
  <text class="dg-label-xs" x="220" y="202">C（y = 0.5）</text>
  <text class="dg-label-xs" x="120" y="190" style="fill:var(--accent-ink)">貸出（0 &lt; y &lt; 1）</text>
  <text class="dg-label-xs" x="392" y="78" style="fill:var(--gold)">借入槓桿（y &gt; 1）</text>
  <text class="dg-label-xs" x="430" y="286">斜率＝夏普比率</text>
</svg>`,
    variables: [
      ["R_f", "無風險利率", "CAL 的截距，也是貸出與借入的利率。"],
      ["E(R_P)", "風險組合期望報酬", "與 R_f 共同決定 CAL 的斜率。"],
      ["σ_P", "風險組合標準差", "CAL 斜率的分母，也是 P 點的橫軸位置。"],
      ["y", "風險性資產權重", "y<1 為貸出、y=1 為全投資 P、y>1 為借入。"],
      ["C", "CAL 上的組合", "由 R_f 與 P 依比例組成的配置。"]
    ],
    parameters: [
      ["S_P", "夏普比率", "CAL 斜率，等於 (E(R_P)−R_f) ÷ σ_P。"],
      ["A", "風險趨避係數", "決定最適配置 y*，不改變 CAL 本身。"],
      ["借貸利率", "無風險借貸成本", "借貸利率不同時，CAL 會在 P 點出現折點。"]
    ],
    note: "本圖為示意，未按實際數值繪製。CAL 假設可依無風險利率自由借貸；若借貸利率不同，P 之後的線段斜率會改變。"
  },
  "investment-04#4": {
    sectionTitle: "學習重點 5：CML（資本市場線）",
    title: "資本市場線與效率前緣的切點",
    caption: "效率前緣上的組合才有效率；從 R_f 出發、斜率最大的 CAL 與效率前緣相切於 M，這條線就是 CML。M 的橫軸為 σ_M；效率前緣下方或內部的點是無效率組合，不會落在 CML 上。",
    svg: `
<svg viewBox="0 0 640 360" role="img" aria-labelledby="dg-inv-cml-title" xmlns="http://www.w3.org/2000/svg">
  <title id="dg-inv-cml-title">資本市場線 CML 與效率前緣相切於市場組合 M</title>
  <line class="dg-axis" x1="70" y1="310" x2="610" y2="310"></line>
  <line class="dg-axis" x1="70" y1="310" x2="70" y2="40"></line>
  <text class="dg-label-sm" x="610" y="332" text-anchor="end">總風險 σ</text>
  <text class="dg-label-sm" x="62" y="34" text-anchor="end">E(R)</text>
  <path class="dg-curve-alt" d="M150 240 C 185 205 255 172 330 148 C 405 124 482 108 560 102"></path>
  <line class="dg-curve" x1="90" y1="255" x2="565" y2="30"></line>
  <line class="dg-guide" x1="330" y1="148" x2="330" y2="310"></line>
  <circle class="dg-point" cx="90" cy="255" r="5"></circle>
  <text class="dg-label-sm" x="48" y="260" text-anchor="end">R<tspan class="dg-sup" dy="4">f</tspan></text>
  <circle cx="330" cy="148" r="6" style="fill:var(--gold)"></circle>
  <text class="dg-label-sm" x="342" y="142">M（市場組合）</text>
  <text class="dg-label-xs" x="330" y="330" text-anchor="middle">σ_M</text>
  <text class="dg-label-sm" x="430" y="46" style="fill:var(--accent-ink)">CML</text>
  <text class="dg-label-xs" x="505" y="92" style="fill:var(--gold)">效率前緣</text>
  <circle cx="222" cy="205" r="4" style="fill:var(--muted)"></circle>
  <text class="dg-label-xs" x="150" y="198">無效率組合</text>
</svg>`,
    variables: [
      ["R_f", "無風險利率", "CML 的截距，也是切線起點。"],
      ["M", "市場投資組合", "效率前緣與 CML 的切點。"],
      ["E(R_M)", "市場期望報酬", "與 R_f 共同決定 CML 斜率。"],
      ["σ_M", "市場標準差", "切點在橫軸的位置。"],
      ["σ_p", "效率組合標準差", "CML 的橫軸，只對效率組合有意義。"]
    ],
    parameters: [
      ["S_M", "市場夏普比率", "CML 斜率，等於 (E(R_M)−R_f) ÷ σ_M。"],
      ["ρ_pM", "效率組合與市場相關係數", "效率組合的 ρ=1，因此 β_p=σ_p ÷ σ_M。"],
      ["借貸利率", "無風險借貸成本", "可自由借貸時，CML 才是單一直線。"]
    ],
    note: "本圖為示意，未按實際數值繪製。個別股票的總風險含可分散風險，通常落在 CML 下方；判斷高低估要用 SML，而不是 CML。"
  },
  "investment-04#4-2": {
    sectionTitle: "學習重點 5：CML（資本市場線）",
    title: "借貸利率不同時的拗折 CML",
    caption: "依教材數值：\\(R_F=3\\%\\)、\\(R_B=6\\%\\)、\\(M_1=(4\\%,6\\%)\\)、\\(M_2=(16\\%,12\\%)\\)。左段 \\(R_F\\to M_1\\) 為貸出直線（斜率 0.75）；中段 \\(M_1\\to M_2\\) 沿效率前緣（100% 自有資金）；右段 \\(M_2\\) 以後以 \\(R_B\\) 借入（斜率 0.375）。灰色虛線為借貸同利率下的理想 CML，斜率仍為 0.75。",
    svg: `
<svg viewBox="0 0 640 360" role="img" aria-labelledby="dg-inv-kinked-cml-title" xmlns="http://www.w3.org/2000/svg">
  <title id="dg-inv-kinked-cml-title">借貸利率不同時的拗折 CML：貸出直線、效率前緣弧線與借入直線</title>
  <line class="dg-axis" x1="80" y1="310" x2="610" y2="310"></line>
  <line class="dg-axis" x1="80" y1="310" x2="80" y2="40"></line>
  <text class="dg-label-sm" x="610" y="348" text-anchor="end">總風險 σ（%）</text>
  <text class="dg-label-sm" x="48" y="34" text-anchor="end">E(R)（%）</text>
  <line x1="80" y1="310" x2="80" y2="315" class="dg-axis"></line>
  <text class="dg-label-xs" x="80" y="330" text-anchor="middle">0</text>
  <line x1="245.6" y1="310" x2="245.6" y2="315" class="dg-axis"></line>
  <text class="dg-label-xs" x="245.6" y="330" text-anchor="middle">10</text>
  <line x1="411.3" y1="310" x2="411.3" y2="315" class="dg-axis"></line>
  <text class="dg-label-xs" x="411.3" y="330" text-anchor="middle">20</text>
  <line x1="576.9" y1="310" x2="576.9" y2="315" class="dg-axis"></line>
  <text class="dg-label-xs" x="576.9" y="330" text-anchor="middle">30</text>
  <line x1="75" y1="248.6" x2="80" y2="248.6" class="dg-axis"></line>
  <text class="dg-label-xs" x="70" y="252.6" text-anchor="end">5</text>
  <line x1="75" y1="187.3" x2="80" y2="187.3" class="dg-axis"></line>
  <text class="dg-label-xs" x="70" y="191.3" text-anchor="end">10</text>
  <line x1="75" y1="125.9" x2="80" y2="125.9" class="dg-axis"></line>
  <text class="dg-label-xs" x="70" y="129.9" text-anchor="end">15</text>
  <line x1="75" y1="64.5" x2="80" y2="64.5" class="dg-axis"></line>
  <text class="dg-label-xs" x="70" y="68.5" text-anchor="end">20</text>
  <line class="dg-guide" x1="146.3" y1="236.4" x2="433.3" y2="40"></line>
  <line class="dg-curve" x1="80" y1="273.2" x2="146.3" y2="236.4"></line>
  <path class="dg-curve-alt" d="M146.3 236.4 C 216 197.5, 275 182.2, 345 162.7"></path>
  <line class="dg-guide" x1="80" y1="236.4" x2="345" y2="162.7"></line>
  <line class="dg-curve" x1="345" y1="162.7" x2="610" y2="89.1"></line>
  <circle class="dg-point" cx="80" cy="273.2" r="5"></circle>
  <text class="dg-label-sm" x="42" y="278" text-anchor="end">R<tspan class="dg-sup" dy="4">F</tspan><tspan dy="-4"> = 3%</tspan></text>
  <circle cx="80" cy="236.4" r="4" style="fill:var(--muted)"></circle>
  <text class="dg-label-sm" x="42" y="241" text-anchor="end">R<tspan class="dg-sup" dy="4">B</tspan><tspan dy="-4"> = 6%</tspan></text>
  <circle cx="146.3" cy="236.4" r="6" style="fill:var(--gold)"></circle>
  <text class="dg-label-sm" x="154" y="230">M₁（4%, 6%）</text>
  <circle cx="345" cy="162.7" r="6" style="fill:var(--gold)"></circle>
  <text class="dg-label-sm" x="353" y="156">M₂（16%, 12%）</text>
  <text class="dg-label-xs" x="108" y="267" style="fill:var(--accent-ink)">貸出（0 &lt; y &lt; 1）</text>
  <text class="dg-label-xs" x="96" y="242">斜率 0.75</text>
  <text class="dg-label-xs" x="250" y="208">100% 自有資金</text>
  <text class="dg-label-xs" x="268" y="226">沿效率前緣移動</text>
  <text class="dg-label-xs" x="470" y="112" style="fill:var(--gold)">借入（y &gt; 1）</text>
  <text class="dg-label-xs" x="470" y="143">斜率 0.375</text>
  <text class="dg-label-xs" x="430" y="64" text-anchor="end">理想 CML（0.75）</text>
</svg>`,
    variables: [
      ["R_F", "貸出利率", "投資人把資金投入無風險資產的報酬，也是左段直線的起點。"],
      ["R_B", "借款利率", "投資人借入資金的成本，通常高於 R_F。"],
      ["M1", "貸出切點", "R_F 的 CAL 與效率前緣的切點，貸出區間的終點。"],
      ["M2", "借入切點", "R_B 的 CAL 與效率前緣的切點，借入區間的起點。"],
      ["σ", "總風險", "拗折 CML 的橫軸；三段都在 σ—E(R) 平面上。"]
    ],
    parameters: [
      ["S_M1", "貸出段斜率", "M1 的夏普比率，例題為 0.75。"],
      ["S_M2", "借入段斜率", "(E(R_M2)−R_B) ÷ σ_M2，例題為 0.375。"],
      ["R_B−R_F", "利率價差", "價差越大，右段越平緩、拗折越明顯。"]
    ],
    note: "本圖依教材數值按比例繪製。\\(R_B>R_F\\) 時兩基金分離定理不成立；中段沿效率前緣移動，不直接以 \\(R_B\\) 借錢加碼。"
  },
  "investment-04#5": {
    sectionTitle: "學習重點 6：SML（證券市場線）",
    title: "證券市場線：β 與期望報酬的均衡關係",
    caption: "SML 的橫軸是系統性風險 β、縱軸是期望報酬，斜率為市場風險溢酬。R_f 對應 β=0、M 對應 β=1；A 點在線上方（α>0，低估），B 點在線下方（α<0，高估），垂直距離就是 Alpha。",
    svg: `
<svg viewBox="0 0 640 360" role="img" aria-labelledby="dg-inv-sml-line-title" xmlns="http://www.w3.org/2000/svg">
  <title id="dg-inv-sml-line-title">證券市場線 SML：β 與期望報酬的均衡關係</title>
  <line class="dg-axis" x1="70" y1="310" x2="610" y2="310"></line>
  <line class="dg-axis" x1="70" y1="310" x2="70" y2="40"></line>
  <text class="dg-label-sm" x="610" y="332" text-anchor="end">系統性風險 β</text>
  <text class="dg-label-sm" x="62" y="34" text-anchor="end">E(R)</text>
  <line class="dg-curve" x1="90" y1="245" x2="570" y2="55"></line>
  <text class="dg-label-sm" x="500" y="52" style="fill:var(--accent-ink)">SML</text>
  <line class="dg-guide" x1="330" y1="150" x2="330" y2="310"></line>
  <text class="dg-label-xs" x="330" y="330" text-anchor="middle">1</text>
  <circle class="dg-point" cx="90" cy="245" r="5"></circle>
  <text class="dg-label-sm" x="48" y="250" text-anchor="end">R<tspan class="dg-sup" dy="4">f</tspan></text>
  <circle cx="330" cy="150" r="6" style="fill:var(--gold)"></circle>
  <text class="dg-label-sm" x="342" y="144">M</text>
  <circle cx="450" cy="86" r="6" style="fill:var(--success)"></circle>
  <text class="dg-label-xs" x="462" y="84" style="fill:var(--success)">A：低估 α &gt; 0</text>
  <circle cx="230" cy="205" r="6" style="fill:var(--danger)"></circle>
  <text class="dg-label-xs" x="120" y="222" style="fill:var(--danger)">B：高估 α &lt; 0</text>
  <line x1="450" y1="86" x2="450" y2="102" style="stroke:var(--success);stroke-width:2"></line>
  <line x1="230" y1="205" x2="230" y2="189" style="stroke:var(--danger);stroke-width:2"></line>
  <text class="dg-label-xs" x="150" y="286">縱向距離＝Alpha</text>
</svg>`,
    variables: [
      ["β_i", "系統性風險", "SML 的橫軸，衡量資產對市場報酬的敏感度。"],
      ["E(R_i)", "期望報酬", "SML 的縱軸，也是 CAPM 算出的必要報酬。"],
      ["R_f", "無風險利率", "β=0 時的報酬，也是 SML 的截距。"],
      ["M", "市場組合", "β=1 的基準點。"],
      ["α_i", "Jensen's alpha", "實際報酬與 SML 的垂直距離。"]
    ],
    parameters: [
      ["E(R_M)−R_f", "市場風險溢酬", "SML 的斜率。"],
      ["A、B", "示意證券", "A 在 SML 上方、B 在 SML 下方。"],
      ["ρ_iM", "與市場相關係數", "β_i = ρ_iM × σ_i ÷ σ_M。"]
    ],
    note: "本圖為示意，未按實際數值繪製。CAPM 的假設在現實中不完全成立，SML 是定價基準；正 Alpha 也不保證扣掉交易成本後仍能獲利。"
  }
});
