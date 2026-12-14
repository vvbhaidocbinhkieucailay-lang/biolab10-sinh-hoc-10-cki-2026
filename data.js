// Verified Biology 10 Semester 1 Review Datasets (2026-2027)
// Sources: Ma tran & Dac ta 2026-2027, 10 Cau Tu Luan (12/12/2026), Bo 60 cau & De thi thu.

const SVGS = {
  prokaryote: `
    <div class="svg-box">
      <svg viewBox="0 0 720 250" width="100%" style="max-width:660px;height:auto;">
        <rect x="0" y="0" width="720" height="250" fill="#fbfdfd" rx="10"/>
        <!-- Capsule -->
        <rect x="215" y="52" width="305" height="132" rx="66" fill="#fef3c7" stroke="#d97706" stroke-width="3" stroke-dasharray="6 4"/>
        <!-- Cell wall -->
        <rect x="228" y="64" width="279" height="108" rx="54" fill="#d1fae5" stroke="#047857" stroke-width="5"/>
        <!-- Plasma membrane -->
        <rect x="239" y="75" width="257" height="86" rx="43" fill="#ecfeff" stroke="#0d7377" stroke-width="3"/>
        <!-- Nucleoid DNA -->
        <path d="M295,118 C310,92 342,140 358,112 C374,90 404,136 420,115 C432,96 410,140 378,132 C350,124 330,144 304,130 Z" fill="none" stroke="#7c3aed" stroke-width="3.2"/>
        <!-- Plasmid -->
        <circle cx="456" cy="102" r="11" fill="none" stroke="#db2777" stroke-width="2.6"/>
        <!-- Ribosomes -->
        <circle cx="268" cy="106" r="4" fill="#0f766e"/><circle cx="282" cy="134" r="4" fill="#0f766e"/>
        <circle cx="332" cy="92" r="4" fill="#0f766e"/><circle cx="436" cy="138" r="4" fill="#0f766e"/>
        <circle cx="472" cy="128" r="4" fill="#0f766e"/>
        <!-- Pili -->
        <line x1="258" y1="53" x2="246" y2="30" stroke="#64748b" stroke-width="2"/>
        <line x1="340" y1="52" x2="340" y2="27" stroke="#64748b" stroke-width="2"/>
        <line x1="425" y1="52" x2="436" y2="28" stroke="#64748b" stroke-width="2"/>
        <line x1="305" y1="184" x2="296" y2="207" stroke="#64748b" stroke-width="2"/>
        <line x1="418" y1="184" x2="428" y2="207" stroke="#64748b" stroke-width="2"/>
        <!-- Flagellum -->
        <path d="M520,118 C555,88 585,150 620,114 C645,88 670,130 695,110" fill="none" stroke="#0f766e" stroke-width="4" stroke-linecap="round"/>

        <!-- Left Labels (right-aligned to x=190, zero overlap) -->
        <text x="190" y="42" text-anchor="end" font-size="12" font-weight="700" fill="#b45309">Vỏ nhầy (một số loài)</text>
        <line x1="196" y1="38" x2="228" y2="62" stroke="#d97706" stroke-width="1.5"/>

        <text x="190" y="88" text-anchor="end" font-size="12" font-weight="700" fill="#047857">Thành tế bào (Peptidoglycan)</text>
        <line x1="196" y1="84" x2="232" y2="96" stroke="#047857" stroke-width="1.5"/>

        <text x="190" y="132" text-anchor="end" font-size="12" font-weight="700" fill="#0d7377">Màng sinh chất</text>
        <line x1="196" y1="128" x2="241" y2="124" stroke="#0d7377" stroke-width="1.5"/>

        <text x="190" y="176" text-anchor="end" font-size="12" font-weight="700" fill="#0f766e">Ribosome (70S)</text>
        <line x1="196" y1="172" x2="278" y2="137" stroke="#0f766e" stroke-width="1.5"/>

        <!-- Top / Bottom / Right Labels -->
        <text x="444" y="24" font-size="12" font-weight="700" fill="#475569">Lông bám (bám dính)</text>

        <text x="540" y="48" font-size="12" font-weight="700" fill="#db2777">Plasmid (DNA vòng nhỏ)</text>
        <line x1="534" y1="45" x2="466" y2="96" stroke="#db2777" stroke-width="1.5"/>

        <text x="558" y="162" font-size="12" font-weight="700" fill="#0f766e">Roi (di chuyển)</text>
        <line x1="595" y1="146" x2="605" y2="128" stroke="#0f766e" stroke-width="1.5"/>

        <text x="368" y="232" text-anchor="middle" font-size="12" font-weight="700" fill="#7c3aed">Vùng nhân (DNA vòng, không có màng nhân)</text>
        <line x1="368" y1="216" x2="368" y2="138" stroke="#7c3aed" stroke-width="1.5"/>
      </svg>
      <div class="svg-caption">Sơ đồ cấu tạo tế bào nhân sơ (vi khuẩn điển hình, kích thước thường 1–5 µm)</div>
    </div>`,

  eukCompare: `
    <div class="svg-box">
      <svg viewBox="0 0 680 235" width="100%" style="max-width:640px;height:auto;">
        <rect x="0" y="0" width="680" height="235" fill="#fbfdfd" rx="10"/>
        <!-- Plant Cell -->
        <text x="165" y="22" text-anchor="middle" font-size="13" font-weight="700" fill="#15803d">TẾ BÀO THỰC VẬT</text>
        <rect x="45" y="34" width="240" height="156" rx="14" fill="#dcfce7" stroke="#15803d" stroke-width="6"/>
        <rect x="55" y="44" width="220" height="136" rx="10" fill="#f0fdf4" stroke="#0d7377" stroke-width="2"/>
        <!-- Central vacuole -->
        <rect x="128" y="58" width="132" height="78" rx="20" fill="#bae6fd" stroke="#0284c7" stroke-width="2"/>
        <text x="194" y="101" text-anchor="middle" font-size="11" font-weight="700" fill="#0369a1">Không bào lớn</text>
        <!-- Nucleus -->
        <circle cx="90" cy="86" r="22" fill="#ede9fe" stroke="#6d28d9" stroke-width="2.5"/>
        <circle cx="90" cy="86" r="6" fill="#6d28d9"/>
        <text x="90" y="121" text-anchor="middle" font-size="10.5" font-weight="700" fill="#5b21b6">Nhân</text>
        <!-- Chloroplast -->
        <ellipse cx="95" cy="156" rx="20" ry="10" fill="#4ade80" stroke="#166534" stroke-width="2"/>
        <text x="150" y="160" font-size="10.5" font-weight="700" fill="#166534">Lục lạp</text>
        <line x1="116" y1="156" x2="144" y2="156" stroke="#166534" stroke-width="1.4"/>
        <!-- Mitochondrion -->
        <ellipse cx="236" cy="156" rx="17" ry="9" fill="#fed7aa" stroke="#c2410c" stroke-width="2"/>
        <text x="236" y="176" text-anchor="middle" font-size="10" font-weight="700" fill="#9a3412">Ti thể</text>
        <text x="165" y="212" text-anchor="middle" font-size="11" font-weight="600" fill="#166534">Có thành cellulose, lục lạp, không bào lớn</text>

        <!-- Animal Cell -->
        <text x="505" y="22" text-anchor="middle" font-size="13" font-weight="700" fill="#0d7377">TẾ BÀO ĐỘNG VẬT</text>
        <path d="M395,112 C392,56 448,34 508,38 C568,42 612,72 608,118 C604,166 560,192 500,190 C442,188 398,164 395,112 Z" fill="#ecfeff" stroke="#0d7377" stroke-width="3"/>
        <circle cx="500" cy="112" r="26" fill="#ede9fe" stroke="#6d28d9" stroke-width="2.5"/>
        <circle cx="500" cy="112" r="8" fill="#6d28d9"/>
        <text x="500" y="152" text-anchor="middle" font-size="10.5" font-weight="700" fill="#5b21b6">Nhân (giữa)</text>
        <!-- Centrosome -->
        <rect x="444" y="64" width="13" height="13" rx="2" fill="#fde68a" stroke="#b45309" stroke-width="1.6"/>
        <text x="450" y="57" text-anchor="middle" font-size="10" font-weight="700" fill="#b45309">Trung thể</text>
        <!-- Lysosome -->
        <circle cx="430" cy="126" r="10" fill="#fecaca" stroke="#b91c1c" stroke-width="2"/>
        <text x="430" y="148" text-anchor="middle" font-size="10" font-weight="700" fill="#991b1b">Lysosome</text>
        <!-- Mitochondrion -->
        <ellipse cx="562" cy="134" rx="18" ry="10" fill="#fed7aa" stroke="#c2410c" stroke-width="2"/>
        <text x="562" y="156" text-anchor="middle" font-size="10" font-weight="700" fill="#9a3412">Ti thể</text>
        <text x="505" y="212" text-anchor="middle" font-size="11" font-weight="600" fill="#0f766e">Không thành cellulose, không lục lạp; có trung thể &amp; lysosome</text>
      </svg>
    </div>`,

  mitochondriaXY: `
    <div class="svg-box">
      <svg viewBox="0 0 600 130" width="100%" style="max-width:560px;height:auto;">
        <ellipse cx="145" cy="52" rx="125" ry="38" fill="#e5e7eb" stroke="#111827" stroke-width="2.5"/>
        <path d="M32,52 C32,26 70,22 70,22 L75,48 L82,22 L95,22 L100,48 L107,22 L120,22 L125,48 L132,22 L145,22 L150,48 L157,22 L170,22 L175,48 L182,22 L195,22 L200,48 L207,22 L222,24 C252,32 258,42 258,52 C258,72 210,82 145,82 C80,82 32,72 32,52 Z" fill="#ffffff" stroke="#111827" stroke-width="2"/>
        <text x="145" y="112" text-anchor="middle" font-size="13" font-weight="700" fill="#111827">Ti thể ở tế bào X</text>
        <ellipse cx="455" cy="52" rx="125" ry="38" fill="#e5e7eb" stroke="#111827" stroke-width="2.5"/>
        <path d="M342,52 C342,26 385,22 385,22 L390,46 L397,22 L448,21 L454,46 L460,21 L512,22 L518,46 L525,22 C558,30 568,42 568,52 C568,72 520,82 455,82 C390,82 342,72 342,52 Z" fill="#ffffff" stroke="#111827" stroke-width="2"/>
        <text x="455" y="112" text-anchor="middle" font-size="13" font-weight="700" fill="#111827">Ti thể ở tế bào Y</text>
      </svg>
      <div class="svg-caption">Hình minh họa mặt cắt ti thể ở hai tế bào X và Y (vẽ cùng tỉ lệ)</div>
    </div>`,

  microscopeField: `
    <div class="svg-box">
      <svg viewBox="0 0 460 210" width="100%" style="max-width:440px;height:auto;">
        <defs><clipPath id="fov10"><circle cx="115" cy="105" r="88"/></clipPath></defs>
        <g clip-path="url(#fov10)">
          <rect x="20" y="10" width="190" height="190" fill="#fff"/>
          <path d="M55,15 V195 M95,15 V195 M135,15 V195 M175,15 V195 M25,45 H205 M25,85 H205 M25,125 H205 M25,165 H205" stroke="#cbd5e1" stroke-width="1.2"/>
        </g>
        <circle cx="115" cy="105" r="88" fill="none" stroke="#111827" stroke-width="3"/>
        <circle cx="115" cy="105" r="24" fill="none" stroke="#111827" stroke-width="2.5" stroke-dasharray="5 4"/>
        <circle cx="115" cy="105" r="10" fill="#fff" stroke="#111827" stroke-width="1.5"/>
        <text x="115" y="109" text-anchor="middle" font-size="12" font-weight="700">P</text>
        <circle cx="164" cy="134" r="10" fill="#fff" stroke="#111827" stroke-width="1.5"/>
        <text x="164" y="138" text-anchor="middle" font-size="12" font-weight="700">Q</text>
        <line x1="250" y1="84" x2="295" y2="84" stroke="#111827" stroke-width="3"/>
        <text x="308" y="88" font-size="13" font-weight="600">Vật kính 10×</text>
        <line x1="250" y1="126" x2="295" y2="126" stroke="#111827" stroke-width="2.5" stroke-dasharray="6 4"/>
        <text x="308" y="130" font-size="13" font-weight="600">Vật kính 40×</text>
      </svg>
      <div class="svg-caption">Trường nhìn khi dùng hai vật kính 10× và 40× (sơ đồ mô phỏng)</div>
    </div>`,

  plasmolysisDe1: `
    <div class="svg-box">
      <svg viewBox="0 0 600 130" width="100%" style="max-width:560px;height:auto;">
        <rect x="35" y="14" width="130" height="72" fill="#cbd5e1" stroke="#111827" stroke-width="4"/>
        <rect x="40" y="19" width="120" height="62" fill="#cbd5e1" stroke="#475569" stroke-width="1.5"/>
        <text x="100" y="106" text-anchor="middle" font-size="12" font-weight="700">I. Nước cất</text>
        <text x="100" y="122" text-anchor="middle" font-size="11.5" fill="#475569">ban đầu</text>
        <rect x="235" y="14" width="130" height="72" fill="#ffffff" stroke="#111827" stroke-width="4"/>
        <rect x="253" y="28" width="94" height="44" rx="18" fill="#cbd5e1" stroke="#111827" stroke-width="2"/>
        <text x="300" y="106" text-anchor="middle" font-size="12" font-weight="700">II. Dung dịch sucrose</text>
        <text x="300" y="122" text-anchor="middle" font-size="11.5" fill="#475569">ưu trương</text>
        <rect x="435" y="14" width="130" height="72" fill="#cbd5e1" stroke="#111827" stroke-width="4"/>
        <rect x="440" y="19" width="120" height="62" fill="#cbd5e1" stroke="#475569" stroke-width="1.5"/>
        <text x="500" y="106" text-anchor="middle" font-size="12" font-weight="700">III. Thay dung dịch</text>
        <text x="500" y="122" text-anchor="middle" font-size="11.5" fill="#475569">bằng nước cất</text>
      </svg>
      <div class="svg-caption">Đường bao ngoài biểu diễn thành tế bào, vùng tô xám biểu diễn khối nguyên sinh.</div>
    </div>`,

  plasmolysisDe2: `
    <div class="svg-box">
      <svg viewBox="0 0 600 130" width="100%" style="max-width:560px;height:auto;">
        <text x="100" y="20" text-anchor="middle" font-size="13" font-weight="700">A · 0 giờ</text>
        <rect x="30" y="32" width="140" height="82" fill="#fff" stroke="#1e293b" stroke-width="3.5"/>
        <rect x="35" y="37" width="130" height="72" rx="6" fill="#e0f2fe" stroke="#1e3a8a" stroke-width="2" stroke-dasharray="5 3"/>
        <text x="300" y="20" text-anchor="middle" font-size="13" font-weight="700">B · 1,5 giờ</text>
        <rect x="230" y="32" width="140" height="82" fill="#fff" stroke="#1e293b" stroke-width="3.5"/>
        <rect x="256" y="48" width="88" height="48" rx="18" fill="#e0f2fe" stroke="#1e3a8a" stroke-width="2" stroke-dasharray="5 3"/>
        <text x="500" y="20" text-anchor="middle" font-size="13" font-weight="700">C · 1,8 giờ</text>
        <rect x="430" y="32" width="140" height="82" fill="#fff" stroke="#1e293b" stroke-width="3.5"/>
        <rect x="435" y="37" width="130" height="72" rx="6" fill="#e0f2fe" stroke="#1e3a8a" stroke-width="2" stroke-dasharray="5 3"/>
      </svg>
      <div class="svg-caption">A: mốc đầu; B: cuối giai đoạn xử lí NaCl 0,5 mol/L; C: giai đoạn phục hồi. Viền liền: thành tế bào; nét đứt: màng sinh chất.</div>
    </div>`,

  signaling3Steps: `
    <div class="svg-box">
      <svg viewBox="0 0 600 126" width="100%" style="max-width:560px;height:auto;">
        <rect x="18" y="18" width="162" height="86" rx="8" fill="#eff6ff" stroke="#1e3a5f" stroke-width="2.2"/>
        <text x="99" y="55" text-anchor="middle" font-size="12.5" font-weight="600">Tín hiệu gắn vào</text>
        <text x="99" y="74" text-anchor="middle" font-size="12.5" font-weight="600">thụ thể phù hợp</text>

        <line x1="184" y1="61" x2="212" y2="61" stroke="#111827" stroke-width="2.5"/>
        <polygon points="212,56 222,61 212,66" fill="#111827"/>

        <rect x="225" y="18" width="162" height="86" rx="8" fill="#eff6ff" stroke="#1e3a5f" stroke-width="2.2"/>
        <text x="306" y="48" text-anchor="middle" font-size="12.5" font-weight="600">Chuỗi phân tử</text>
        <text x="306" y="66" text-anchor="middle" font-size="12.5" font-weight="600">trong tế bào được</text>
        <text x="306" y="84" text-anchor="middle" font-size="12.5" font-weight="600">hoạt hóa</text>

        <line x1="391" y1="61" x2="419" y2="61" stroke="#111827" stroke-width="2.5"/>
        <polygon points="419,56 429,61 419,66" fill="#111827"/>

        <rect x="432" y="18" width="150" height="86" rx="8" fill="#eff6ff" stroke="#1e3a5f" stroke-width="2.2"/>
        <text x="507" y="55" text-anchor="middle" font-size="12.5" font-weight="600">Tế bào tăng tổng</text>
        <text x="507" y="74" text-anchor="middle" font-size="12.5" font-weight="600">hợp protein X</text>
      </svg>
    </div>`,

  enzymeStates: `
    <div class="svg-box">
      <svg viewBox="0 0 600 120" width="100%" style="max-width:560px;height:auto;">
        <path d="M70,48 L96,24 A34,34 0 1,0 96,72 Z" fill="#cbd5e1" stroke="#111827" stroke-width="2"/>
        <polygon points="106,48 130,28 130,48" fill="#64748b" stroke="#111827" stroke-width="1.5"/>
        <polygon points="106,48 130,48 130,68" fill="#e2e8f0" stroke="#111827" stroke-width="1.5"/>
        <text x="86" y="106" text-anchor="middle" font-size="13" font-weight="700">(1)</text>
        <line x1="158" y1="48" x2="196" y2="48" stroke="#111827" stroke-width="2.2"/>
        <polygon points="196,43 206,48 196,53" fill="#111827"/>
        <path d="M270,48 L296,24 A34,34 0 1,0 296,72 Z" fill="#cbd5e1" stroke="#111827" stroke-width="2"/>
        <polygon points="272,48 296,28 296,48" fill="#64748b" stroke="#111827" stroke-width="1.5"/>
        <polygon points="272,48 296,48 296,68" fill="#e2e8f0" stroke="#111827" stroke-width="1.5"/>
        <text x="275" y="106" text-anchor="middle" font-size="13" font-weight="700">(2)</text>
        <line x1="340" y1="48" x2="378" y2="48" stroke="#111827" stroke-width="2.2"/>
        <polygon points="378,43 388,48 378,53" fill="#111827"/>
        <path d="M452,48 L478,24 A34,34 0 1,0 478,72 Z" fill="#cbd5e1" stroke="#111827" stroke-width="2"/>
        <polygon points="502,42 526,22 526,42" fill="#64748b" stroke="#111827" stroke-width="1.5"/>
        <polygon points="502,55 526,55 526,75" fill="#e2e8f0" stroke="#111827" stroke-width="1.5"/>
        <text x="480" y="106" text-anchor="middle" font-size="13" font-weight="700">(3)</text>
      </svg>
      <div class="svg-caption">Ba trạng thái của phản ứng do enzyme xúc tác (E + S ⇌ ES → E + P)</div>
    </div>`,

  enzymeSatGraph: `
    <div class="svg-box">
      <svg viewBox="0 0 600 185" width="100%" style="max-width:560px;height:auto;">
        <line x1="70" y1="20" x2="70" y2="140" stroke="#111827" stroke-width="1.8"/>
        <line x1="70" y1="140" x2="570" y2="140" stroke="#111827" stroke-width="1.8"/>
        <g stroke="#e2e8f0" stroke-width="1">
          <line x1="70" y1="118" x2="570" y2="118"/><line x1="70" y1="96" x2="570" y2="96"/>
          <line x1="70" y1="74" x2="570" y2="74"/><line x1="70" y1="52" x2="570" y2="52"/>
          <line x1="70" y1="30" x2="570" y2="30"/>
        </g>
        <text x="60" y="144" text-anchor="end" font-size="11">0</text>
        <text x="60" y="122" text-anchor="end" font-size="11">2</text>
        <text x="60" y="100" text-anchor="end" font-size="11">4</text>
        <text x="60" y="78" text-anchor="end" font-size="11">6</text>
        <text x="60" y="56" text-anchor="end" font-size="11">8</text>
        <text x="60" y="34" text-anchor="end" font-size="11">10</text>
        <text x="20" y="82" text-anchor="middle" font-size="11.5" font-weight="700" transform="rotate(-90 20 82)">Tốc độ phản ứng</text>
        <polyline points="110,107 215,74 320,41 425,30 530,30" fill="none" stroke="#1e293b" stroke-width="3"/>
        <circle cx="110" cy="107" r="4.5" fill="#1e293b"/><text x="110" y="96" text-anchor="middle" font-size="12" font-weight="700">3</text>
        <circle cx="215" cy="74" r="4.5" fill="#1e293b"/><text x="215" y="63" text-anchor="middle" font-size="12" font-weight="700">6</text>
        <circle cx="320" cy="41" r="4.5" fill="#1e293b"/><text x="320" y="30" text-anchor="middle" font-size="12" font-weight="700">9</text>
        <circle cx="425" cy="30" r="4.5" fill="#1e293b"/><text x="425" y="20" text-anchor="middle" font-size="12" font-weight="700">10</text>
        <circle cx="530" cy="30" r="4.5" fill="#1e293b"/><text x="530" y="20" text-anchor="middle" font-size="12" font-weight="700">10</text>
        <text x="110" y="157" text-anchor="middle" font-size="12">1</text>
        <text x="215" y="157" text-anchor="middle" font-size="12">2</text>
        <text x="320" y="157" text-anchor="middle" font-size="12">3</text>
        <text x="425" y="157" text-anchor="middle" font-size="12">4</text>
        <text x="530" y="157" text-anchor="middle" font-size="12">5</text>
        <text x="320" y="177" text-anchor="middle" font-size="12" font-weight="700">Nồng độ cơ chất (mức quy ước)</text>
      </svg>
      <div class="svg-caption">Tốc độ phản ứng theo nồng độ cơ chất (số liệu mô phỏng)</div>
    </div>`,

  pepsinBarGraph: `
    <div class="svg-box">
      <svg viewBox="0 0 600 190" width="100%" style="max-width:560px;height:auto;">
        <line x1="72" y1="18" x2="72" y2="142" stroke="#111827" stroke-width="1.8"/>
        <line x1="72" y1="142" x2="575" y2="142" stroke="#111827" stroke-width="1.8"/>
        <g stroke="#e2e8f0" stroke-width="1">
          <line x1="72" y1="112" x2="575" y2="112"/><line x1="72" y1="82" x2="575" y2="82"/>
          <line x1="72" y1="52" x2="575" y2="52"/><line x1="72" y1="22" x2="575" y2="22"/>
        </g>
        <text x="64" y="146" text-anchor="end" font-size="11">0</text>
        <text x="64" y="116" text-anchor="end" font-size="11">5</text>
        <text x="64" y="86" text-anchor="end" font-size="11">10</text>
        <text x="64" y="56" text-anchor="end" font-size="11">15</text>
        <text x="64" y="26" text-anchor="end" font-size="11">20</text>
        <text x="20" y="82" text-anchor="middle" font-size="11" font-weight="700" transform="rotate(-90 20 82)">Tốc độ (nghìn nM/phút)</text>
        <rect x="95" y="55" width="46" height="87" fill="#52718f" stroke="#1e293b" stroke-width="1.5"/>
        <text x="118" y="49" text-anchor="middle" font-size="11.5" font-weight="700">14,5</text>
        <text x="118" y="159" text-anchor="middle" font-size="12">1,5</text>
        <rect x="177" y="31" width="46" height="111" fill="#52718f" stroke="#1e293b" stroke-width="1.5"/>
        <text x="200" y="25" text-anchor="middle" font-size="11.5" font-weight="700">18,5</text>
        <text x="200" y="159" text-anchor="middle" font-size="12">2,0</text>
        <rect x="259" y="64" width="46" height="78" fill="#52718f" stroke="#1e293b" stroke-width="1.5"/>
        <text x="282" y="58" text-anchor="middle" font-size="11.5" font-weight="700">13,0</text>
        <text x="282" y="159" text-anchor="middle" font-size="12">3,0</text>
        <rect x="341" y="76" width="46" height="66" fill="#52718f" stroke="#1e293b" stroke-width="1.5"/>
        <text x="364" y="70" text-anchor="middle" font-size="11.5" font-weight="700">11,0</text>
        <text x="364" y="159" text-anchor="middle" font-size="12">4,0</text>
        <rect x="423" y="97" width="46" height="45" fill="#52718f" stroke="#1e293b" stroke-width="1.5"/>
        <text x="446" y="91" text-anchor="middle" font-size="11.5" font-weight="700">7,5</text>
        <text x="446" y="159" text-anchor="middle" font-size="12">5,0</text>
        <text x="528" y="136" text-anchor="middle" font-size="11.5" font-weight="700">0</text>
        <text x="528" y="159" text-anchor="middle" font-size="12">6,5</text>
        <text x="325" y="180" text-anchor="middle" font-size="12" font-weight="700">pH</text>
      </svg>
      <div class="svg-caption">Tốc độ thủy phân cơ chất của pepsin 3b ở người tại 6 mức pH</div>
    </div>`
};

// ============================================================
// MATRIX CHECKLIST & THEORY DATA (Scientifically complete for Bài 5–13)
// ============================================================

const MATRIX_CHECKLIST = [
  { id: "chk_5", label: "Bài 5–6 (thuộc nhóm Bài 1–6, trọng số chung 20%): Phân biệt 4 nhóm phân tử sinh học (đơn phân, liên kết, chức năng, thực phẩm), giải bài tập khẩu phần dinh dưỡng & dấu vân tay DNA." },
  { id: "chk_7", label: "Bài 7 (15%): Thuộc kích thước vi khuẩn (1–5 µm), đặc điểm vùng nhân và chức năng từng thành phần (thành peptidoglycan, màng, ribosome 70S; cấu trúc phụ: plasmid, vỏ nhầy, lông bám, roi) cho Tự luận Câu 1." },
  { id: "chk_89", label: "Bài 8–9 (25%): Phân tích cấu tạo phù hợp chức năng (màng khảm động, thành cellulose, ti thể, lục lạp, LNC–Golgi), so sánh TB TV–ĐV & nhân sơ–nhân thực cho Tự luận Câu 2; nắm thao tác tiêu bản & đổi vật kính 10×→40×." },
  { id: "chk_1011", label: "Bài 10–11 (20%): Phân biệt thụ động – chủ động – nhập/xuất bào; môi trường ưu/đẳng/nhược trương; phân tích & thiết kế thí nghiệm co/phản co nguyên sinh và tính thấm chọn lọc màng sống cho Tự luận Câu 3." },
  { id: "chk_12", label: "Bài 12 (5%): Nắm khái niệm truyền tin giữa các tế bào, tính đặc hiệu thụ thể – tín hiệu và đúng thứ tự 3 giai đoạn: Tiếp nhận → Truyền tin nội bào → Đáp ứng." },
  { id: "chk_13", label: "Bài 13 (15%): Nắm đồng hóa – dị hóa, cấu tạo & chu trình ATP–ADP, cơ chế enzyme (E + S ⇌ ES → E + P), 5 yếu tố ảnh hưởng và kĩ năng đọc đồ thị nhiệt độ, pH, nồng độ cơ chất." }
];

const TOPICS = [
  {
    id: "B5-6",
    short: "Bài 5–6: Phân tử sinh học",
    weight: "20% cho nhóm Bài 1–6",
    html: `
      <div class="card">
        <h2 class="card-title">🧪 Bài 5–6: Các phân tử sinh học và thực hành nhận biết</h2>
        <p><strong>Vị trí trong đề:</strong> Phần I (Câu 1–3 NB, Câu 4 TH) &amp; Phần III Trả lời ngắn (Câu 1–2 TH, Câu 3–4 VD).</p>
        <div class="callout" style="margin-bottom:14px;">
          <strong>Ôn lại kiến thức nền Bài 4 (Nguyên tố hóa học &amp; Nước):</strong><br>
          • <strong>Nguyên tố đa lượng</strong> (chiếm &gt; 0,01% khối lượng cơ thể: C, H, O, N, P, S, Ca, K...): cấu tạo nên các đại phân tử hữu cơ. Trong đó <strong>Carbon (C)</strong> có 4 electron lớp ngoài cùng nên tạo khung xương đa dạng cho hợp chất hữu cơ.<br>
          • <strong>Nguyên tố vi lượng</strong> (chiếm &le; 0,01%: Fe, I, Zn, Cu...): hàm lượng nhỏ nhưng thiết yếu, tham gia cấu tạo enzyme, hormone (VD: thiếu I gây bướu cổ; thiếu Fe gây thiếu máu).<br>
          • <strong>Nước (H₂O):</strong> phân tử có <strong>tính phân cực</strong> (đầu O tích điện âm nhẹ, đầu H tích điện dương nhẹ) → tạo <strong>liên kết hydrogen</strong> giữa các phân tử nước. Vai trò: thành phần chủ yếu của tế bào, dung môi hòa tan chất phân cực, môi trường phản ứng sinh hóa và điều hòa nhiệt độ cơ thể.
        </div>
        <div class="table-wrap">
          <table>
            <thead><tr><th>Nhóm phân tử</th><th>Đơn phân &amp; Đặc điểm cấu tạo</th><th>Vai trò chính &amp; Nguồn thực phẩm</th></tr></thead>
            <tbody>
              <tr>
                <td><strong>Carbohydrate</strong><br>(C, H, O)</td>
                <td>Đường đơn (glucose, fructose, galactose), đường đôi (saccharose, lactose, maltose), đường đa (tinh bột, glycogen, cellulose). Chuỗi <strong>cellulose</strong> thẳng xếp song song liên kết hydrogen thành vi sợi bền; tinh bột/glycogen phân nhánh có nhiều đầu mạch dễ thủy phân.</td>
                <td>Cung cấp năng lượng nhanh (glucose); dự trữ năng lượng ở TV (tinh bột: gạo, ngô, khoai) và ĐV (glycogen ở gan, cơ); cấu tạo thành tế bào TV (cellulose).</td>
              </tr>
              <tr>
                <td><strong>Lipid</strong><br>(Kị nước)</td>
                <td><strong>Mỡ/Dầu (triglyceride):</strong> 1 glycerol + 3 acid béo (mỡ chứa nhiều acid béo no → rắn; dầu chứa acid béo không no → lỏng).<br><strong>Phospholipid:</strong> 1 glycerol + 2 acid béo + 1 nhóm phosphate (<strong>đầu ưa nước, 2 đuôi kị nước</strong>).</td>
                <td>Dự trữ năng lượng lâu dài (mỡ, dầu thực vật, lạc, mè); tạo lớp kép màng sinh chất (phospholipid); cấu tạo hormone sinh dục, vitamin A, D, E, K (steroid, cholesterol).</td>
              </tr>
              <tr>
                <td><strong>Protein</strong><br>(C, H, O, N...)</td>
                <td>Đa phân gồm các <strong>amino acid</strong> nối nhau bằng <strong>liên kết peptide</strong>. Trình tự amino acid quyết định cấu trúc không gian 3 chiều. Nhiệt độ cao/pH cực đoan gây <strong>biến tính</strong> (thay đổi cấu trúc không gian → mất chức năng dù liên kết peptide vẫn còn).</td>
                <td>Cấu trúc (collagen), xúc tác (enzyme), vận chuyển (hemoglobin), bảo vệ (kháng thể). Nguồn: thịt, cá, trứng, sữa, các loại đậu.</td>
              </tr>
              <tr>
                <td><strong>Nucleic acid</strong><br>(C, H, O, N, P)</td>
                <td>Đa phân gồm các <strong>nucleotide</strong> (đường 5C + nhóm phosphate + base nitơ).<br>• <strong>DNA:</strong> đường deoxyribose; A, T, G, C; <strong>2 mạch xoắn kép</strong> ngược chiều theo nguyên tắc bổ sung (A=T, G≡C).<br>• <strong>RNA:</strong> đường ribose; A, U, G, C; thường <strong>1 mạch</strong> (mRNA, tRNA, rRNA).</td>
                <td>DNA lưu giữ, bảo quản, truyền đạt thông tin di truyền; RNA tham gia biểu hiện thông tin di truyền thành protein. Ứng dụng: <strong>Dấu vân tay DNA</strong> (xác định huyết thống, pháp y).</td>
              </tr>
            </tbody>
          </table>
        </div>
        <div class="callout warn">
          <strong>Phương pháp giải nhanh phần Vận dụng (Phần III Câu 3–4):</strong><br>
          • <em>Bài toán khẩu phần ăn:</em> Tổng chất dinh dưỡng = (khối lượng thực phẩm / 100) × hàm lượng trên 100 g, sau đó đối chiếu các điều kiện đề bài (ví dụ: ≥ 10 g protein và ≤ 8 g lipid).<br>
          • <em>Bài toán dấu vân tay DNA / STR:</em> Tại mỗi vị trí (locus) trên NST thường, con nhận 1 allele từ mẹ và 1 allele từ cha. Trừ đi allele nhận từ mẹ sẽ ra <strong>allele bắt buộc phải có ở cha</strong>. Mẫu chưa bị loại trừ phải thỏa mãn đồng thời ở <em>tất cả</em> các vị trí khảo sát (thứ tự viết hai số trong cặp không ảnh hưởng).
        </div>
      </div>`
  },
  {
    id: "B7",
    short: "Bài 7: Tế bào nhân sơ",
    weight: "15% (1,5đ)",
    html: `
      <div class="card">
        <h2 class="card-title">🦠 Bài 7: Tế bào nhân sơ (15% = 1,5 điểm)</h2>
        <p><strong>Vị trí trong đề:</strong> Phần I (Câu 5–6 NB) &amp; <strong>Phần IV Tự luận Câu 1 (1,0đ — Nhận biết)</strong>.</p>
        ${SVGS.prokaryote}
        <div class="table-wrap">
          <table>
            <thead><tr><th>Thành phần</th><th>Đặc điểm cấu tạo</th><th>Chức năng chính</th></tr></thead>
            <tbody>
              <tr><td><strong>Kích thước</strong></td><td>Nhỏ bé (thường khoảng <strong>1–5 µm</strong>) → tỉ lệ diện tích bề mặt/thể tích (<strong>S/V</strong>) lớn.</td><td>Trao đổi chất với môi trường nhanh → sinh trưởng và sinh sản nhanh.</td></tr>
              <tr><td><strong>Thành tế bào</strong></td><td>Nằm ngoài màng sinh chất, ở đa số vi khuẩn cấu tạo từ <strong>peptidoglycan</strong>.</td><td>Quy định hình dạng, bảo vệ tế bào, hạn chế vỡ khi nước thẩm thấu vào.</td></tr>
              <tr><td><strong>Màng sinh chất</strong></td><td>Cấu tạo từ lớp kép phospholipid và protein.</td><td>Kiểm soát sự trao đổi chất giữa tế bào với môi trường; nơi diễn ra một số quá trình chuyển hóa năng lượng.</td></tr>
              <tr><td><strong>Tế bào chất</strong></td><td>Gồm bào tương, <strong>ribosome (70S)</strong> (không có màng bao) và các hạt dự trữ; chưa có hệ thống nội màng và bào quan có màng.</td><td>Bào tương là nơi diễn ra các phản ứng hóa sinh; <strong>Ribosome trực tiếp tổng hợp protein</strong>.</td></tr>
              <tr><td><strong>Vùng nhân</strong></td><td>Chứa <strong>1 phân tử DNA xoắn kép dạng vòng</strong>, <strong>không có màng nhân</strong> bao bọc.</td><td>Lưu giữ thông tin di truyền, điều khiển hoạt động sống của tế bào.</td></tr>
              <tr><td><strong>Cấu trúc phụ</strong><br>(chỉ có ở một số loài VK)</td><td>• <strong>Plasmid:</strong> DNA vòng nhỏ nằm ngoài vùng nhân.<br>• <strong>Vỏ nhầy</strong> (polysaccharide); <strong>Lông bám</strong>; <strong>Roi</strong>.</td><td>Plasmid mang gene bổ sung (như gene kháng kháng sinh); Vỏ nhầy bảo vệ/hạn chế bị bạch cầu tiêu diệt; Lông bám giúp bám dính; Roi giúp di chuyển.</td></tr>
            </tbody>
          </table>
        </div>
      </div>`
  },
  {
    id: "B8-9",
    short: "Bài 8–9: Tế bào nhân thực & Thực hành",
    weight: "25% (2,5đ)",
    html: `
      <div class="card">
        <h2 class="card-title">🔬 Bài 8–9: Tế bào nhân thực &amp; Thực hành quan sát tế bào (25% = 2,5 điểm)</h2>
        <p><strong>Vị trí trong đề:</strong> Phần I (Câu 7–8 VD), Phần II Đúng/Sai Câu 1 (1a NB, 1b TH, 1c–d VD) &amp; <strong>Phần IV Tự luận Câu 2 (1,0đ — Thông hiểu)</strong>.</p>
        ${SVGS.eukCompare}
        <div class="table-wrap">
          <table>
            <thead><tr><th>Cấu trúc / Bào quan</th><th>Cấu tạo phù hợp với chức năng (Trọng tâm Tự luận Câu 2)</th></tr></thead>
            <tbody>
              <tr><td><strong>Nhân tế bào</strong></td><td>Màng kép có lỗ màng nhân, bên trong chứa chất nhiễm sắc (DNA + protein) và nhân con → trung tâm điều khiển mọi hoạt động sống; nhân con tổng hợp rRNA tạo ribosome.</td></tr>
              <tr><td><strong>Thành TV &amp; Màng sinh chất</strong></td><td>Thành TV gồm các vi sợi <strong>cellulose</strong> bền chắc → nâng đỡ, giữ hình dạng, chống vỡ. Màng có cấu trúc <strong>khảm động</strong> (lớp kép phospholipid + protein + cholesterol ở ĐV + glycoprotein "dấu chuẩn") → vận chuyển chọn lọc &amp; nhận diện tế bào.</td></tr>
              <tr><td><strong>Lưới nội chất &amp; Bộ máy Golgi</strong></td><td><strong>LNC hạt</strong> đính ribosome → tổng hợp protein màng &amp; protein tiết; <strong>LNC trơn</strong> chứa enzyme → tổng hợp lipid, chuyển hóa carbohydrate, khử độc (phát triển mạnh ở tế bào gan); <strong>Bộ máy Golgi</strong> (hệ túi dẹt xếp chồng tách rời) → biến đổi, phân loại, đóng gói sản phẩm vào túi tiết.</td></tr>
              <tr><td><strong>Ti thể &amp; Lục lạp</strong></td><td>Đều có màng kép và DNA vòng riêng. <strong>Màng trong ti thể gấp nếp (mào)</strong> làm tăng diện tích chứa phức hệ tổng hợp ATP → tạo nhiều ATP cho tế bào hoạt động mạnh (cơ tim). <strong>Lục lạp</strong> có màng thylakoid chứa diệp lục thu nhận ánh sáng và chất nền (stroma) chứa enzyme tổng hợp chất hữu cơ.</td></tr>
              <tr><td><strong>Không bào &amp; Lysosome</strong></td><td><strong>Không bào trung tâm lớn</strong> (TV trưởng thành) chứa nước, chất tan → duy trì sức trương, dự trữ chất. <strong>Lysosome</strong> chứa enzyme thủy phân → tiêu hóa nội bào, phân hủy bào quan già và tế bào hư hỏng.</td></tr>
            </tbody>
          </table>
        </div>
        <h3 style="margin:14px 0 6px;font-size:1rem;color:var(--primary-dark);">📊 Bảng so sánh nhanh (Trọng tâm Tự luận Câu 2)</h3>
        <div class="table-wrap">
          <table>
            <thead><tr><th>Tiêu chí so sánh</th><th>Tế bào nhân sơ</th><th>Tế bào nhân thực (Thực vật / Động vật)</th></tr></thead>
            <tbody>
              <tr><td>Kích thước</td><td>Nhỏ (1–5 µm)</td><td>Lớn hơn nhiều (10–100 µm)</td></tr>
              <tr><td>Nhân tế bào</td><td>Chưa có màng nhân (chỉ có vùng nhân, DNA vòng)</td><td>Có nhân hoàn chỉnh (màng kép bao bọc, DNA mạch thẳng kết hợp histone)</td></tr>
              <tr><td>Hệ thống bào quan</td><td>Không có bào quan có màng; chỉ có ribosome 70S</td><td>Có hệ thống nội màng &amp; nhiều bào quan có màng (ti thể, LNC, Golgi...); ribosome 80S</td></tr>
              <tr><td>Khác biệt TV vs ĐV</td><td>—</td><td><strong>Thực vật:</strong> có thành cellulose, lục lạp, không bào trung tâm lớn (không trung thể, không lysosome).<br><strong>Động vật:</strong> không thành cellulose, không lục lạp; có trung thể và lysosome.</td></tr>
            </tbody>
          </table>
        </div>
        <div class="callout warn">
          <strong>Kĩ năng Thực hành Bài 9 (Quan sát tế bào dưới kính hiển vi):</strong><br>
          1. <strong>Hạn chế bọt khí:</strong> Đặt một cạnh lamen chạm mép giọt nước rồi <strong>hạ nghiêng từ từ</strong>.<br>
          2. <strong>Chọn vùng mẫu:</strong> Tách lớp biểu bì thật mỏng (<strong>1 lớp tế bào</strong>) để tránh chồng lấp; dùng <strong>thuốc nhuộm</strong> (xanh methylene) để nhân bắt màu rõ hơn.<br>
          3. <strong>Đổi vật kính (10× → 40×):</strong> Trường nhìn ở vật kính lớn hẹp hơn nhiều → luôn <strong>đưa vùng mẫu vào chính giữa thị trường ở vật kính nhỏ (10×)</strong> trước khi xoay sang vật kính lớn (40×).
        </div>
      </div>`
  },
  {
    id: "B10-11",
    short: "Bài 10–11: Vận chuyển qua màng",
    weight: "20% (2,0đ)",
    html: `
      <div class="card">
        <h2 class="card-title">💧 Bài 10–11: Trao đổi chất qua màng &amp; Co nguyên sinh (20% = 2,0 điểm)</h2>
        <p><strong>Vị trí trong đề:</strong> Phần II Đúng/Sai Câu 2 (2a NB, 2b TH, 2c–d VD) &amp; <strong>Phần IV Tự luận Câu 3 (1,0đ — Vận dụng)</strong>.</p>
        <div class="table-wrap">
          <table>
            <thead><tr><th>Hình thức</th><th>Cơ chế &amp; Năng lượng</th><th>Ví dụ &amp; Ứng dụng thực tiễn</th></tr></thead>
            <tbody>
              <tr><td><strong>Vận chuyển thụ động</strong></td><td>Xuôi gradient nồng độ (cao → thấp), <strong>không tiêu tốn ATP</strong>. Qua lớp kép phospholipid (O₂, CO₂, chất tan trong lipid) hoặc nhờ protein màng (ion qua kênh ion, nước qua aquaporin, glucose qua protein tải GLUT). <strong>Thẩm thấu:</strong> nước khuếch tán qua màng bán thấm.</td><td>Muối dưa/cà: nước muối ưu trương → nước thẩm thấu ra ngoài → rau nhăn, giảm sức trương. Bón quá nhiều phân → đất ưu trương → cây héo.</td></tr>
              <tr><td><strong>Vận chuyển chủ động</strong></td><td>Ngược gradient nồng độ (thấp → cao), cần protein mang đặc hiệu và <strong>tiêu tốn ATP</strong>.</td><td>Bơm Na⁺/K⁺; tái hấp thu chất dinh dưỡng ở ống thận; rễ cây ngập mặn tích lũy muối trong không bào.</td></tr>
              <tr><td><strong>Nhập bào &amp; Xuất bào</strong></td><td>Vận chuyển phân tử kích thước lớn nhờ <strong>biến dạng màng sinh chất</strong>, tạo túi màng, cần ATP.</td><td>Bạch cầu thực bào vi khuẩn; tế bào tuyến tụy xuất bào insulin hoặc enzyme tiêu hóa.</td></tr>
            </tbody>
          </table>
        </div>
        <div class="table-wrap">
          <table>
            <thead><tr><th>Môi trường</th><th>So sánh nồng độ chất tan (ngoài vs trong tế bào)</th><th>Tế bào thực vật</th><th>Tế bào động vật (VD: hồng cầu)</th></tr></thead>
            <tbody>
              <tr><td><strong>Ưu trương</strong></td><td>Ngoài &gt; Trong (nước đi ra)</td><td><strong>Co nguyên sinh</strong> (màng tách khỏi thành, thành giữ nguyên)</td><td>Teo lại, nhăn nheo</td></tr>
              <tr><td><strong>Đẳng trương</strong></td><td>Ngoài = Trong (nước ra vào cân bằng)</td><td>Hình dạng bình thường</td><td>Hình dạng bình thường</td></tr>
              <tr><td><strong>Nhược trương</strong></td><td>Ngoài &lt; Trong (nước đi vào)</td><td>Trương nước (<strong>không vỡ</strong> nhờ thành cellulose)</td><td>Trương phồng, có thể <strong>vỡ màng</strong></td></tr>
            </tbody>
          </table>
        </div>
        ${SVGS.plasmolysisDe1}
        <div class="callout">
          <strong>2 Thí nghiệm trọng tâm cho Tự luận Câu 3:</strong><br>
          <strong>① Thí nghiệm Co &amp; Phản co nguyên sinh (Bài 11):</strong><br>
          • Nhỏ dung dịch ưu trương (NaCl/sucrose) ở một mép lamen, dùng giấy thấm hút ở mép đối diện → nước thẩm thấu ra ngoài → không bào thu nhỏ, <strong>màng sinh chất tách khỏi thành</strong> (co nguyên sinh).<br>
          • Thay lại bằng nước cất (nhược trương): nếu tế bào <strong>còn sống</strong>, nước đi vào → khối nguyên sinh trương lên, màng áp sát thành trở lại (<em>phản co nguyên sinh</em>). Luôn cần <strong>mẫu đối chứng</strong> giữ nguyên dung dịch cũ trong cùng thời gian để khẳng định sự thay đổi là do đổi môi trường.<br>
          <strong>② Thí nghiệm Tính thấm có chọn lọc của màng sống:</strong><br>
          • So sánh 2 mẫu tương đương cùng kích thước/cùng củ (củ dền hoặc khoai tây): <strong>mẫu sống ở nhiệt độ phòng (đối chứng)</strong> vs <strong>mẫu đã xử lí nhiệt</strong>, ngâm trong cùng thể tích nước/thuốc nhuộm và cùng thời gian.<br>
          • Kết quả: Mẫu xử lí nhiệt làm nước đỏ đậm hơn (củ dền) hoặc ngấm thuốc nhuộm sâu hơn (khoai tây) vì <strong>nhiệt độ cao làm biến tính protein và phá vỡ màng sinh chất / màng không bào</strong>, khiến màng mất tính thấm có chọn lọc.
        </div>
      </div>`
  },
  {
    id: "B12",
    short: "Bài 12: Truyền tin tế bào",
    weight: "5% (0,5đ)",
    html: `
      <div class="card">
        <h2 class="card-title">📡 Bài 12: Truyền tin tế bào (5% = 0,5 điểm)</h2>
        <p><strong>Vị trí trong đề:</strong> Phần I Nhiều lựa chọn (Câu 9–10 — Nhận biết).</p>
        ${SVGS.signaling3Steps}
        <ul style="margin:10px 0;padding-left:20px;">
          <li><strong>Khái niệm:</strong> Thông tin giữa các tế bào là sự truyền tín hiệu từ tế bào phát sang tế bào đích thông qua các phân tử tín hiệu để tạo ra đáp ứng nhất định.</li>
          <li><strong>Tính đặc hiệu của tế bào đích:</strong> Tế bào đích chỉ tiếp nhận được phân tử tín hiệu khi có <strong>thụ thể (receptor)</strong> có cấu hình không gian phù hợp với phân tử tín hiệu đó.</li>
          <li><strong>Trình tự 3 giai đoạn truyền tin tại tế bào đích:</strong>
            <ol style="margin-top:6px;">
              <li><strong>Tiếp nhận tín hiệu:</strong> Phân tử tín hiệu gắn vào thụ thể đặc hiệu (trên màng hoặc bên trong tế bào) làm thụ thể thay đổi cấu hình.</li>
              <li><strong>Truyền tin nội bào:</strong> Chuỗi các phân tử truyền tin bên trong tế bào lần lượt được hoạt hóa nhằm chuyển tiếp và khuếch đại tín hiệu.</li>
              <li><strong>Đáp ứng tế bào:</strong> Tế bào thay đổi hoạt động (tổng hợp/bất hoạt protein, thay đổi hoạt tính enzyme, điều hòa phiên mã gene...).</li>
            </ol>
          </li>
        </ul>
      </div>`
  },
  {
    id: "B13",
    short: "Bài 13: Chuyển hóa & Enzyme",
    weight: "15% (1,5đ)",
    html: `
      <div class="card">
        <h2 class="card-title">⚡ Bài 13: Chuyển hóa vật chất và năng lượng trong tế bào (15% = 1,5 điểm)</h2>
        <p><strong>Vị trí trong đề:</strong> Phần I (Câu 11 NB, Câu 12 TH) &amp; Phần III Trả lời ngắn (Câu 5–6 NB, Câu 7–8 TH).</p>
        <div class="grid-2">
          <div style="background:var(--surface-2);padding:14px;border-radius:10px;border:1px solid var(--border);">
            <h4 style="margin:0 0 8px;color:var(--primary-dark);">1. Chuyển hóa năng lượng &amp; ATP</h4>
            <ul style="margin:0;padding-left:18px;font-size:0.92rem;">
              <li><strong>Đồng hóa:</strong> tổng hợp chất hữu cơ phức tạp từ chất đơn giản, <em>tích lũy năng lượng</em>. <strong>Dị hóa:</strong> phân giải chất phức tạp thành đơn giản, <em>giải phóng năng lượng</em>.</li>
              <li><strong>Hóa năng</strong> (tiềm ẩn trong liên kết hóa học) là dạng năng lượng chủ yếu được tích lũy và sử dụng trong tế bào.</li>
              <li><strong>Cấu tạo ATP:</strong> Adenine + đường ribose + <strong>3 nhóm phosphate</strong> (chứa 2 liên kết cao năng).</li>
              <li><strong>Tổng hợp:</strong> <code>ADP + Pᵢ + Năng lượng → ATP</code>.</li>
              <li><strong>Thủy phân:</strong> <code>ATP + H₂O → ADP + Pᵢ + Năng lượng</code> (cung cấp năng lượng trực tiếp cho tổng hợp chất, vận chuyển chủ động, co cơ).</li>
            </ul>
          </div>
          <div style="background:var(--surface-2);padding:14px;border-radius:10px;border:1px solid var(--border);">
            <h4 style="margin:0 0 8px;color:var(--primary-dark);">2. Enzyme &amp; 5 yếu tố ảnh hưởng</h4>
            <ul style="margin:0;padding-left:18px;font-size:0.92rem;">
              <li><strong>Bản chất:</strong> Chất xúc tác sinh học, phần lớn là <strong>protein</strong>; không bị tiêu hao sau phản ứng.</li>
              <li><strong>Cơ chế:</strong> <code>E + S ⇌ ES → E + P</code> tại <strong>trung tâm hoạt động</strong>, giúp <strong>giảm năng lượng hoạt hóa</strong>.</li>
              <li><strong>5 yếu tố ảnh hưởng:</strong> (1) <strong>Nhiệt độ</strong> (quá cao gây biến tính); (2) <strong>pH</strong> (mỗi enzyme có pH tối ưu riêng, VD pepsin ~2); (3) <strong>Nồng độ cơ chất</strong> (tăng đến ngưỡng <em>bão hòa</em> trung tâm hoạt động); (4) <strong>Nồng độ enzyme</strong>; (5) <strong>Chất ức chế / chất hoạt hóa</strong>.</li>
              <li><strong>Kĩ năng đọc đồ thị:</strong> Chỉ kết luận trên các mức đã khảo sát; không suy diễn ngoài bảng số liệu.</li>
            </ul>
          </div>
        </div>
        ${SVGS.enzymeStates}
      </div>`
  }
];

// ============================================================
// CURATED PRACTICE BANK (Scientifically verified, zero internal tags)
// ============================================================

const MATRIX_PRACTICE = [
  {
    "id": "mt26_mc1",
    "topic": "B5-6",
    "type": "mc",
    "level": "NB",
    "tag": "Vị trí I.1 · NT1",
    "stem": "Trong các thành phần của bữa ăn, nguồn nào cung cấp chủ yếu tinh bột?",
    "hints": [
      "Cây tích lũy chất gì trong củ để dùng khi nảy mầm?",
      "Hãy xếp từng món vào nhóm giàu carbohydrate, lipid hoặc protein."
    ],
    "options": [
      "Dầu lạc",
      "Lòng trắng trứng",
      "Khoai lang luộc",
      "Nước lọc"
    ],
    "answer": 2,
    "explain": "Khoai lang tích lũy tinh bột trong củ. Dầu lạc giàu lipid, lòng trắng trứng giàu protein."
  },
  {
    "id": "mt26_mc2",
    "topic": "B5-6",
    "type": "mc",
    "level": "NB",
    "tag": "Vị trí I.2 · NT2",
    "stem": "Cặp phân tử và đơn phân nào được ghép đúng?",
    "hints": [
      "Khi một chuỗi dài bị thủy phân hoàn toàn, đơn vị nào được giải phóng?",
      "Thử ghép riêng từng đơn phân với nhóm protein, carbohydrate hoặc nucleic acid."
    ],
    "options": [
      "Protein – amino acid",
      "RNA – glucose",
      "Tinh bột – nucleotide",
      "DNA – acid béo"
    ],
    "answer": 0,
    "explain": "Protein gồm các amino acid nối bằng liên kết peptide. Đơn phân của RNA và DNA là nucleotide, còn tinh bột được tạo từ glucose."
  },
  {
    "id": "mt26_mc3",
    "topic": "B5-6",
    "type": "mc",
    "level": "NB",
    "tag": "Vị trí I.3 · NT2",
    "stem": "Phân tử nào mang amino acid đến ribosome trong quá trình tổng hợp protein?",
    "hints": [
      "Quá trình này cần khuôn, nơi lắp ráp và phân tử chở nguyên liệu. Câu hỏi nhắc đến vai trò nào?",
      "Tên các loại RNA gợi chức năng thông tin, vận chuyển hoặc cấu tạo ribosome."
    ],
    "options": [
      "DNA",
      "mRNA",
      "rRNA",
      "tRNA"
    ],
    "answer": 3,
    "explain": "RNA vận chuyển (tRNA) mang amino acid đến ribosome. mRNA cung cấp khuôn, còn rRNA là một thành phần của ribosome."
  },
  {
    "id": "mt26_mc4",
    "topic": "B5-6",
    "type": "mc",
    "level": "TH",
    "tag": "Vị trí I.4 · NT4",
    "stem": "Một giọt dầu có thể chảy, còn lớp phospholipid có thể tạo thành túi kín trong nước. Đặc điểm nào giải thích vì sao phospholipid tạo được lớp kép bao quanh một khoang nước?",
    "hints": [
      "Hãy hình dung có nước ở cả ngoài lẫn trong túi. Phần nào của lớp kép tiếp xúc với hai khoang đó?",
      "Thử vẽ hai hàng phospholipid và đánh dấu phần tiếp xúc với nước ở mỗi hàng."
    ],
    "options": [
      "Cả hai đầu của phân tử đều kị nước nên phân tử xếp thành hai hàng.",
      "Đầu phân cực tiếp xúc với nước ở hai phía, các đuôi kị nước hướng vào giữa lớp kép.",
      "Các đuôi acid béo quay về hai khoang nước để hòa tan trong nước.",
      "Các đầu phân cực quay vào giữa lớp kép để tránh nước."
    ],
    "answer": 1,
    "explain": "Phospholipid có đầu ưa nước và đuôi kị nước. Hai lớp xếp đuôi đối đuôi nên các đầu có thể tiếp xúc với nước ở cả mặt trong và mặt ngoài túi."
  },
  {
    "id": "mt26_mc5",
    "topic": "B7",
    "type": "mc",
    "level": "NB",
    "tag": "Vị trí I.5 · NT2",
    "stem": "Ở vi khuẩn điển hình, cấu trúc nào trực tiếp kiểm soát các chất đi vào và ra khỏi tế bào?",
    "hints": [
      "Hãy đi từ ngoài vào trong và tìm ranh giới của tế bào chất.",
      "Phân biệt lớp nâng đỡ tế bào với lớp có tính thấm chọn lọc."
    ],
    "options": [
      "Vỏ nhầy",
      "Màng sinh chất",
      "Vùng nhân",
      "Roi"
    ],
    "answer": 1,
    "explain": "Màng sinh chất có tính thấm chọn lọc và điều hòa trao đổi chất giữa tế bào với môi trường."
  },
  {
    "id": "mt26_mc6",
    "topic": "B7",
    "type": "mc",
    "level": "NB",
    "tag": "Vị trí I.6 · NT2",
    "stem": "Ở vi khuẩn có cả roi và lông bám, chức năng điển hình của hai cấu trúc này lần lượt là gì?",
    "hints": [
      "Một tế bào cần đổi vị trí, một tế bào cần giữ vị trí trên bề mặt. Chúng dùng cấu trúc nào?",
      "Đọc lại thứ tự hai cấu trúc trong câu hỏi trước khi chọn."
    ],
    "options": [
      "Bám vào bề mặt và vận động",
      "Tổng hợp protein và vận động",
      "Vận động và bám vào bề mặt",
      "Vận động và lưu giữ DNA"
    ],
    "answer": 2,
    "explain": "Roi giúp vi khuẩn di chuyển. Lông bám giúp tế bào bám vào bề mặt."
  },
  {
    "id": "mt26_mc7",
    "topic": "B8-9",
    "type": "mc",
    "level": "VD",
    "tag": "Vị trí I.7 · TH4",
    "stem": "Trên tiêu bản biểu bì hành, một vòng tròn viền đậm che một phần dãy tế bào. Khi chạm nhẹ vào lamen, vòng tròn trượt đi còn dãy tế bào vẫn ở chỗ cũ. Khi làm tiêu bản kế tiếp, em nên làm gì để hạn chế hiện tượng này?",
    "hints": [
      "Vật thể nào trong giọt nước có thể trượt độc lập với mô?",
      "Hình dung đường thoát của không khí khi lamen chạm giọt nước từ một cạnh."
    ],
    "options": [
      "Dùng nhiều thuốc nhuộm hơn để làm nhạt viền tròn.",
      "Chọn vật kính lớn ngay từ đầu.",
      "Gấp mảnh biểu bì để cố định vật thể.",
      "Đặt nghiêng lamen, để một cạnh chạm giọt nước rồi hạ từ từ."
    ],
    "answer": 3,
    "explain": "Dấu hiệu phù hợp với bọt khí. Hạ lamen từ một cạnh giúp nước lan dần và đẩy khí ra ngoài."
  },
  {
    "id": "mt26_mc8",
    "topic": "B8-9",
    "type": "mc",
    "level": "VD",
    "tag": "Vị trí I.8 · TH4",
    "stem": "Khi quan sát một tiêu bản vi khuẩn đã cố định và nhuộm sẵn, Mai thấy nhiều chấm ở giữa trường nhìn. Mai dịch lam sang phải: nhóm chấm X di chuyển so với tâm trường nhìn, chấm Y vẫn ở tâm. Mai nên chọn cách nào để ghi nhận hình dạng vi khuẩn?",
    "hints": [
      "Khi dịch lam, ảnh của vật nằm trên lam sẽ thay đổi thế nào so với tâm trường nhìn?",
      "Ngoài chuyển động cùng mẫu, việc gặp lại hình dạng đó ở các vùng khác giúp kiểm tra điều gì?"
    ],
    "options": [
      "Theo dõi X ở vài vùng mỏng, đối chiếu các hình lặp lại rồi mới vẽ.",
      "Vẽ Y vì vật thể ở tâm luôn thuộc mẫu.",
      "Vẽ tất cả các chấm như cùng một loại tế bào.",
      "Chỉ tăng ánh sáng đến tối đa rồi dùng Y làm mẫu."
    ],
    "answer": 0,
    "explain": "X thay đổi vị trí theo mẫu nên đáng để kiểm tra tiếp. Đối chiếu hình dạng ở nhiều vùng mỏng giúp giảm khả năng vẽ nhầm cặn. Chấm Y đứng yên có thể thuộc hệ quang học."
  },
  {
    "id": "mt26_mc9",
    "topic": "B12",
    "type": "mc",
    "level": "NB",
    "tag": "Vị trí I.9 · NT1",
    "stem": "Sự kiện nào mô tả việc trao đổi thông tin giữa hai tế bào?",
    "hints": [
      "Một quá trình trao đổi thông tin cần bên phát và bên nhận. Em tìm được cả hai ở phương án nào?",
      "Tìm dấu hiệu cho thấy tế bào nhận đã đáp ứng tín hiệu."
    ],
    "options": [
      "Nước đi vào tế bào qua màng.",
      "Một giọt dầu chia thành các giọt nhỏ.",
      "Một tế bào tiết tín hiệu làm tế bào có thụ thể phù hợp thay đổi hoạt động.",
      "Tinh bột trong hạt bị thủy phân khi nảy mầm."
    ],
    "answer": 2,
    "explain": "Một tế bào phát tín hiệu, tế bào đích tiếp nhận và có thể thay đổi hoạt động. Ba sự kiện này thể hiện sự truyền thông tin giữa tế bào."
  },
  {
    "id": "mt26_mc10",
    "topic": "B12",
    "type": "mc",
    "level": "NB",
    "tag": "Vị trí I.10 · NT2",
    "stem": "Trong sơ đồ “Tín hiệu gắn thụ thể → một chuỗi protein trong tế bào lần lượt được hoạt hóa → tế bào tiết sản phẩm”, ô giữa thuộc giai đoạn nào?",
    "hints": [
      "Đặt ngón tay vào sự kiện diễn ra ngay sau khi thụ thể gắn tín hiệu.",
      "Sự kiện đó chuyển tiếp tín hiệu hay đã tạo ra thay đổi cuối cùng?"
    ],
    "options": [
      "Tiếp nhận",
      "Truyền tin nội bào",
      "Đáp ứng",
      "Phát tín hiệu ra môi trường"
    ],
    "answer": 1,
    "explain": "Sự hoạt hóa nối tiếp của các protein chuyển tín hiệu từ thụ thể đến bộ phận tạo đáp ứng. Đó là giai đoạn truyền tin nội bào."
  },
  {
    "id": "mt26_mc11",
    "topic": "B13",
    "type": "mc",
    "level": "NB",
    "tag": "Vị trí I.11 · NT1",
    "stem": "Trên phân tử enzyme, vùng có khả năng liên kết đặc hiệu với cơ chất và xúc tác phản ứng được gọi là gì?",
    "hints": [
      "Câu hỏi yêu cầu tên một vùng trên enzyme hay tên toàn bộ phân tử?",
      "Hãy nhớ mô hình enzyme gắn cơ chất trước khi tạo sản phẩm."
    ],
    "options": [
      "Nhóm phosphate tận cùng",
      "Đuôi acid béo",
      "Vị trí gắn của tRNA",
      "Trung tâm hoạt động"
    ],
    "answer": 3,
    "explain": "Trung tâm hoạt động là vùng trên enzyme gắn cơ chất và trực tiếp tham gia xúc tác."
  },
  {
    "id": "mt26_mc12",
    "topic": "B13",
    "type": "mc",
    "level": "TH",
    "tag": "Vị trí I.12 · NT4",
    "stem": "Hai mẫu cùng một enzyme được xử lí khác nhau rồi cùng đo ở 30 °C, cùng pH và nồng độ cơ chất. Mẫu giữ ở 30 °C tạo 24 đơn vị sản phẩm/phút. Mẫu từng bị đun nóng mạnh rồi để nguội chỉ tạo 2 đơn vị/phút. Cách giải thích nào phù hợp nhất?",
    "hints": [
      "Hai mẫu còn khác nhau ở điều kiện đo hay ở cách xử lí trước khi đo?",
      "Đặc điểm nào của enzyme phải được duy trì để cơ chất có thể gắn và phản ứng?"
    ],
    "options": [
      "Việc đun nóng có thể làm biến đổi cấu hình trung tâm hoạt động của nhiều phân tử enzyme.",
      "Mẫu thứ hai tạo ít sản phẩm vì khi đo nó nóng hơn mẫu thứ nhất.",
      "Mẫu thứ hai chỉ tạo ít sản phẩm vì được cung cấp ít cơ chất hơn.",
      "Kết quả chứng minh hai mẫu chứa hai loại enzyme khác nhau."
    ],
    "answer": 0,
    "explain": "Khi đo, hai mẫu có cùng điều kiện. Việc mẫu đã đun nóng vẫn có hoạt tính thấp phù hợp với sự biến tính làm thay đổi trung tâm hoạt động."
  },
  {
    "id": "mt26_tf1",
    "topic": "B8-9",
    "type": "tf",
    "level": "NB/TH/VD",
    "tag": "Vị trí II.1 · theo từng ý",
    "stem": "Một nhóm đếm số tế bào thấy rõ nhân khi quan sát biểu bì vảy hành. Mỗi lần nhóm quan sát 20 tế bào, cùng vật kính và ánh sáng. Hãy xét từng nhận định.",
    "hints": [
      "Ở ý a–b, hãy liên hệ cấu trúc với chức năng của tế bào hành. Ở ý c–d, hãy khoanh hai cột mô tả cách chuẩn bị mẫu.",
      "Muốn kiểm tra ảnh hưởng của riêng thuốc nhuộm, cặp mẫu được chọn phải giống nhau về yếu tố nào?"
    ],
    "context": "<div class=\"table-wrap\"><table><caption>Kết quả quan sát giả định</caption><thead><tr><th scope=\"col\">Mẫu</th><th scope=\"col\">Số lớp tế bào</th><th scope=\"col\">Thuốc nhuộm</th><th scope=\"col\">Số tế bào thấy rõ nhân</th></tr></thead><tbody><tr><td>M</td><td>1</td><td>Không</td><td>5/20</td></tr><tr><td>N</td><td>1</td><td>Có</td><td>17/20</td></tr><tr><td>P</td><td>3</td><td>Có</td><td>7/20</td></tr></tbody></table></div>",
    "statements": [
      {
        "id": "a",
        "level": "NB",
        "text": "Nhân tế bào hành chứa phần lớn DNA của tế bào.",
        "ans": true,
        "exp": "Phần lớn DNA của tế bào thực vật nằm trong nhân. Một phần nhỏ nằm trong các bào quan có DNA.",
        "indicator": "NT2"
      },
      {
        "id": "b",
        "level": "TH",
        "text": "Thành cellulose dễ biến dạng nên có thể thay màng sinh chất kiểm soát chọn lọc chất ra vào.",
        "ans": false,
        "exp": "Các vi sợi cellulose giúp thành chịu lực và duy trì hình dạng. Màng sinh chất điều hòa chọn lọc sự trao đổi chất.",
        "indicator": "NT4"
      },
      {
        "id": "c",
        "level": "VD",
        "text": "So sánh M với P cho phép quy toàn bộ chênh lệch số nhân nhìn rõ cho thuốc nhuộm.",
        "ans": false,
        "exp": "M và P khác cả độ dày lẫn việc nhuộm. Muốn so sánh tác dụng của nhuộm trong bảng này, cần chọn M và N.",
        "indicator": "TH4"
      },
      {
        "id": "d",
        "level": "VD",
        "text": "Nếu chỉ có tiêu bản P để đếm lại, nên tìm vùng trải mỏng một lớp và ghi rõ vùng đã chọn.",
        "ans": true,
        "exp": "Ở vùng một lớp, các tế bào ít chồng hình nên dễ xác định nhân thuộc tế bào nào. Việc ghi vùng quan sát giúp người khác hiểu cách đếm.",
        "indicator": "TH4"
      }
    ]
  },
  {
    "id": "mt26_tf2",
    "topic": "B10-11",
    "type": "tf",
    "level": "NB/TH/VD",
    "tag": "Vị trí II.2 · theo từng ý",
    "stem": "Một nhóm đánh dấu cùng 30 tế bào biểu bì hành tím còn sống và đếm số tế bào có khối nguyên sinh tách khỏi thành. Hãy đánh giá bốn nhận định.",
    "hints": [
      "Dấu hiệu được đếm thuộc về thành tế bào hay khối nguyên sinh? Hãy lần theo ba mốc.",
      "Ở bước cuối, hãy phân biệt số tế bào thay đổi với số còn giữ dấu hiệu. Đối chứng nào giúp kiểm tra tác dụng của việc đổi dung dịch?"
    ],
    "context": "<div class=\"table-wrap\"><table><caption>Cùng một vùng quan sát qua ba mốc (số liệu giả định)</caption><thead><tr><th scope=\"col\">Mốc</th><th scope=\"col\">Môi trường</th><th scope=\"col\">Số tế bào có khối nguyên sinh tách thành</th></tr></thead><tbody><tr><td>Ban đầu</td><td>Nước cất</td><td>0/30</td></tr><tr><td>Sau 5 phút</td><td>Dung dịch ưu trương</td><td>24/30</td></tr><tr><td>Sau 5 phút tiếp</td><td>Thay bằng nước cất</td><td>6/30</td></tr></tbody></table></div>",
    "statements": [
      {
        "id": "a",
        "level": "NB",
        "text": "Nước có thể di chuyển qua màng sinh chất bằng thẩm thấu.",
        "ans": true,
        "exp": "Thẩm thấu là sự di chuyển của nước qua màng có tính thấm chọn lọc.",
        "indicator": "NT1"
      },
      {
        "id": "b",
        "level": "TH",
        "text": "Khi khối nguyên sinh co trong môi trường ưu trương, tế bào phải trực tiếp tiêu tốn ATP để bơm nước ra ngoài.",
        "ans": false,
        "exp": "Trong điều kiện này, nước đi ra theo cơ chế thẩm thấu, một hình thức vận chuyển thụ động.",
        "indicator": "NT3"
      },
      {
        "id": "c",
        "level": "VD",
        "text": "Để kiểm tra tác dụng của bước thay bằng nước cất, có thể theo dõi song song mẫu tương đương được thay bằng dung dịch ưu trương cùng loại, cùng thời gian.",
        "ans": true,
        "exp": "Hai mẫu cùng trải qua thao tác thay dung dịch và cùng thời gian theo dõi. Loại môi trường ở bước cuối là yếu tố cần so sánh.",
        "indicator": "TH4"
      },
      {
        "id": "d",
        "level": "VD",
        "text": "Ở mốc cuối, dữ liệu cho thấy cả 30 tế bào đã có khối nguyên sinh áp sát thành.",
        "ans": false,
        "exp": "Vẫn có 6/30 tế bào có khối nguyên sinh tách thành ở mốc cuối.",
        "indicator": "TH4"
      }
    ]
  },
  {
    "id": "mt26_sa1",
    "topic": "B5-6",
    "type": "sa",
    "level": "TH",
    "tag": "Vị trí III.1 · NT4",
    "stem": "Có ba mô hình phân tử. Mô hình nào giải thích khả năng tạo vi sợi chịu kéo trong thành tế bào thực vật? Ghi mã mô hình.",
    "hints": [
      "Hãy tưởng tượng kéo dọc một bó sợi. Kiểu sắp xếp nào giúp nhiều chuỗi đỡ lực cùng nhau?",
      "Tìm mô hình có sự liên kết giữa các chuỗi lân cận, ngoài liên kết giữa các đơn phân trong một chuỗi."
    ],
    "answer": "2",
    "explain": "Mô hình 2. Các chuỗi cellulose thẳng xếp song song, có liên kết hydrogen giữa các chuỗi nên tạo được vi sợi chịu lực.",
    "context": "<div class=\"table-wrap\"><table><caption>Ba mô hình</caption><thead><tr><th scope=\"col\">Mã</th><th scope=\"col\">Đặc điểm</th></tr></thead><tbody><tr><td>1</td><td>Chuỗi glucose phân nhánh nhiều, có nhiều đầu mạch.</td></tr><tr><td>2</td><td>Các chuỗi glucose thẳng, song song, nối với nhau bằng liên kết hydrogen.</td></tr><tr><td>3</td><td>Một phân tử glycerol gắn ba acid béo.</td></tr></tbody></table></div>"
  },
  {
    "id": "mt26_sa2",
    "topic": "B5-6",
    "type": "sa",
    "level": "TH",
    "tag": "Vị trí III.2 · NT4",
    "stem": "DNA có thể làm khuôn để tạo mạch mới. Xét ba đặc điểm: (1) mỗi mạch có khung đường – phosphate; (2) A bắt cặp với T, G bắt cặp với C; (3) phân tử chứa bốn loại nucleotide. Đặc điểm nào trực tiếp xác định loại nucleotide cần lắp đối diện từng vị trí trên khuôn? Ghi số thứ tự.",
    "hints": [
      "Nếu biết một vị trí trên mạch khuôn là G, em cần quy tắc nào để chọn nucleotide đối diện?",
      "Phân biệt thông tin về các loại nguyên liệu với quy tắc chọn nguyên liệu cho một vị trí cụ thể."
    ],
    "answer": "2",
    "explain": "Đặc điểm 2. Quy tắc bổ sung xác định nucleotide trên mạch mới từ nucleotide đối diện trên mạch khuôn."
  },
  {
    "id": "mt26_sa3",
    "topic": "B5-6",
    "type": "sa",
    "level": "VD",
    "tag": "Vị trí III.3 · VD2",
    "stem": "Theo nhãn giả định, 100 g đậu phụ cung cấp 8 g protein và 100 g cơm cung cấp 2 g protein. Một suất gồm 150 g đậu phụ và 100 g cơm. Suất này cung cấp bao nhiêu gam protein? Chỉ nhập số.",
    "hints": [
      "Số gam ghi trên nhãn ứng với bao nhiêu gam thực phẩm?",
      "Quy đổi từng món về lượng thực tế trong suất rồi cộng. Kiểm tra xem 150 g đậu phụ có cung cấp nhiều hơn 8 g protein không."
    ],
    "answer": "14",
    "explain": "150 g đậu phụ cung cấp 150 × 8/100 = 12 g. Cơm cung cấp 2 g. Tổng cộng 14 g protein."
  },
  {
    "id": "mt26_sa4",
    "topic": "B5-6",
    "type": "sa",
    "level": "VD",
    "tag": "Vị trí III.4 · VD2",
    "stem": "Bảng ghi cặp allele tại hai vị trí DNA của một dấu vết một người và ba mẫu so sánh. Bỏ qua thứ tự hai allele trong từng cặp. Ghi mã mẫu duy nhất chưa bị loại trừ ở cả hai vị trí.",
    "hints": [
      "Trước tiên chỉ nhìn cột A. Mẫu nào còn cần kiểm tra ở cột B?",
      "Đổi thứ tự hai số trong cùng một cặp có làm thay đổi thành phần của cặp không?"
    ],
    "answer": "3",
    "explain": "Mẫu 1 khác dấu vết ở B, mẫu 2 khác ở A. Mẫu 3 phù hợp ở cả hai vị trí. Kết quả so sánh hai vị trí chỉ giúp sàng lọc mẫu.",
    "context": "<div class=\"table-wrap\"><table><caption>Hồ sơ DNA giả định</caption><thead><tr><th scope=\"col\">Mẫu</th><th scope=\"col\">Vị trí A</th><th scope=\"col\">Vị trí B</th></tr></thead><tbody><tr><td>Dấu vết</td><td>8, 11</td><td>6, 9</td></tr><tr><td>1</td><td>8, 11</td><td>6, 8</td></tr><tr><td>2</td><td>8, 12</td><td>6, 9</td></tr><tr><td>3</td><td>11, 8</td><td>9, 6</td></tr></tbody></table></div>"
  },
  {
    "id": "mt26_sa5",
    "topic": "B13",
    "type": "sa",
    "level": "NB",
    "tag": "Vị trí III.5 · NT2",
    "stem": "Trong mô hình ADP + phosphate vô cơ + năng lượng → X, chọn mã của X: (1) AMP, (2) RNA, (3) ATP. Ghi mã số.",
    "hints": [
      "So sánh số nhóm phosphate trước và sau khi gắn thêm một nhóm.",
      "Trong các tên viết tắt, chữ nào chỉ số lượng nhóm phosphate?"
    ],
    "answer": "3",
    "explain": "Mã 3. Khi được cung cấp năng lượng, ADP có thể gắn thêm một phosphate vô cơ để tạo ATP."
  },
  {
    "id": "mt26_sa6",
    "topic": "B13",
    "type": "sa",
    "level": "NB",
    "tag": "Vị trí III.6 · NT1",
    "stem": "Trong mô hình E + S ⇄ ES → E + P, người ta đánh mã (1) E, (2) S, (3) P. Mã nào chỉ chất xúc tác có thể tiếp tục tham gia một chu kì mới sau khi giải phóng sản phẩm?",
    "hints": [
      "Kí hiệu nào có mặt ở cả lúc bắt đầu và khi sản phẩm đã tách ra?",
      "Phân biệt chất được biến đổi với thành phần xúc tác cho sự biến đổi đó."
    ],
    "answer": "1",
    "explain": "Mã 1 là E (enzyme). Enzyme được giải phóng sau phản ứng và có thể tiếp tục một chu kì xúc tác mới."
  },
  {
    "id": "mt26_sa7",
    "topic": "B13",
    "type": "sa",
    "level": "TH",
    "tag": "Vị trí III.7 · NT3",
    "stem": "Xét ba biến đổi được mô tả: (1) tế bào dùng năng lượng ánh sáng để tổng hợp đường; (2) protein vận động dùng ATP làm túi tiết dịch chuyển; (3) tế bào chuyển một phần năng lượng của glucose sang ATP. Có bao nhiêu trường hợp có đầu ra được nêu là hóa năng?",
    "hints": [
      "Viết đầu ra của từng quá trình thành một từ: đường, chuyển động hay ATP.",
      "Đầu ra nào tích lũy năng lượng trong một chất hóa học?"
    ],
    "answer": "2",
    "explain": "Có 2 trường hợp, gồm (1) và (3). Năng lượng được tích lũy trong đường hoặc ATP. Đầu ra được hỏi ở (2) là chuyển động."
  },
  {
    "id": "mt26_sa8",
    "topic": "B13",
    "type": "sa",
    "level": "TH",
    "tag": "Vị trí III.8 · NT4",
    "stem": "Bốn phép đo dùng cùng lượng enzyme, cùng nhiệt độ. Muốn kiểm tra riêng ảnh hưởng của pH tại nồng độ cơ chất 4 mmol/L, em chọn phép đo số 2 và phép đo số mấy?",
    "hints": [
      "Xác định biến cần thay đổi và biến phải giữ cố định.",
      "So với hàng 2, hãy gạch bỏ các hàng có nồng độ cơ chất khác, rồi xem hàng còn lại có pH khác hay không."
    ],
    "answer": "4",
    "explain": "Chọn phép đo 4. Cả 2 và 4 đều có nồng độ cơ chất 4 mmol/L. Khi pH thay từ 5 sang 7, tốc độ trong hai phép đo tăng từ 9 lên 15 đơn vị/phút.",
    "context": "<div class=\"table-wrap\"><table><caption>Kết quả giả định</caption><thead><tr><th scope=\"col\">Phép đo</th><th scope=\"col\">pH</th><th scope=\"col\">Cơ chất (mmol/L)</th><th scope=\"col\">Tốc độ (đơn vị/phút)</th></tr></thead><tbody><tr><td>1</td><td>5</td><td>2</td><td>6</td></tr><tr><td>2</td><td>5</td><td>4</td><td>9</td></tr><tr><td>3</td><td>7</td><td>2</td><td>10</td></tr><tr><td>4</td><td>7</td><td>4</td><td>15</td></tr></tbody></table></div>"
  },
  {
    "id": "mt26_es1",
    "topic": "B7",
    "type": "es",
    "level": "NB",
    "tag": "Vị trí IV.1 · NT2",
    "stem": "Một vi khuẩn điển hình có thành peptidoglycan, màng sinh chất, vùng nhân và ribosome. Với mỗi cấu trúc, hãy viết một nhãn chú thích nêu chức năng của nó.",
    "hints": [
      "Cấu trúc nào ở ngoài màng, cấu trúc nào nằm trong tế bào chất?",
      "Hãy tự kiểm tra: cấu trúc liên quan đến thông tin di truyền và cấu trúc tổng hợp protein có được em mô tả bằng hai chức năng khác nhau chưa?"
    ],
    "rubric": [
      {
        "pts": 0.25,
        "text": "Thành peptidoglycan giúp bảo vệ và duy trì hình dạng tế bào."
      },
      {
        "pts": 0.25,
        "text": "Màng sinh chất kiểm soát có chọn lọc các chất ra vào tế bào."
      },
      {
        "pts": 0.25,
        "text": "Vùng nhân chứa DNA nhiễm sắc thể mang thông tin di truyền."
      },
      {
        "pts": 0.25,
        "text": "Ribosome là nơi tổng hợp protein."
      }
    ]
  },
  {
    "id": "mt26_es2",
    "topic": "B8-9",
    "type": "es",
    "level": "TH",
    "tag": "Vị trí IV.2 · NT4",
    "stem": "Hai tế bào có cùng thể tích, số lượng ti thể và các điều kiện hô hấp. Ở tế bào X, màng trong của mỗi ti thể có nhiều nếp gấp hơn ở Y nên có tổng diện tích lớn hơn. Biết mật độ protein hô hấp trên mỗi đơn vị diện tích màng trong như nhau. Giải thích vì sao X có khả năng tạo ATP bằng hô hấp hiếu khí cao hơn Y.",
    "hints": [
      "Vẽ hai đường màng trong cùng một khung, một đường có nhiều nếp gấp hơn. Đại lượng nào thay đổi?",
      "Nếu mỗi đơn vị diện tích chứa cùng số protein hô hấp, hãy nối diện tích màng với tổng số protein và khả năng tạo ATP."
    ],
    "rubric": [
      {
        "pts": 0.25,
        "text": "Các nếp gấp của màng trong ti thể tạo thành mào ti thể."
      },
      {
        "pts": 0.25,
        "text": "Nhiều nếp gấp ở X làm tăng tổng diện tích màng trong so với Y theo dữ kiện."
      },
      {
        "pts": 0.25,
        "text": "Màng trong mang các thành phần của chuỗi truyền electron và ATP synthase. Với cùng mật độ, X có nhiều thành phần này hơn."
      },
      {
        "pts": 0.25,
        "text": "Trong các điều kiện đã nêu, X có khả năng tổng hợp ATP bằng phosphoryl hóa oxy hóa cao hơn Y."
      }
    ]
  },
  {
    "id": "mt26_es3",
    "topic": "B10-11",
    "type": "es",
    "level": "VD",
    "tag": "Vị trí IV.3 · TH4",
    "stem": "Hai nhóm muốn kiểm tra xem chuyển biểu bì hành tím đang co nguyên sinh sang nước cất có làm giảm tỉ lệ tế bào co hay không. Dùng bảng bên dưới để chọn nhóm có thiết kế phù hợp hơn, giải thích cách chọn đối chứng và nêu dấu hiệu cần ghi ở đầu và cuối thí nghiệm. Dự đoán kết quả nếu tế bào còn sống.",
    "hints": [
      "Xác định yếu tố duy nhất cần thay đổi ở bước cuối. Mẫu đối chứng phải trải qua thao tác nào giống mẫu thử?",
      "Muốn so sánh tỉ lệ, em cần đếm gì ở cùng vùng quan sát? Sau khi đổi môi trường, nước có xu hướng đi theo chiều nào?"
    ],
    "rubric": [
      {
        "pts": 0.25,
        "text": "Chọn nhóm B. Hai mẫu đều đã co nguyên sinh và đều được thay dung dịch trong cùng thời gian."
      },
      {
        "pts": 0.25,
        "text": "Mẫu thay bằng dung dịch ưu trương cùng loại là đối chứng cho thao tác thay dung dịch. Hai mẫu chỉ khác loại môi trường cuối."
      },
      {
        "pts": 0.25,
        "text": "Đánh dấu vùng quan sát, đếm số tế bào có khối nguyên sinh tách thành trên tổng số tế bào ở đầu và cuối, tính tỉ lệ cho từng mẫu."
      },
      {
        "pts": 0.25,
        "text": "Ở mẫu nước cất, nước đi vào tế bào, khối nguyên sinh nở dần áp sát thành, dự kiến tỉ lệ tế bào còn co giảm nhiều hơn mẫu đối chứng."
      }
    ],
    "context": "<div class=\"table-wrap\"><table><caption>Hai thiết kế dùng các mảnh biểu bì tương đương</caption><thead><tr><th scope=\"col\">Nhóm</th><th scope=\"col\">Mẫu thử</th><th scope=\"col\">Mẫu đối chứng</th></tr></thead><tbody><tr><td>A</td><td>Mẫu đang co → nước cất, 5 phút</td><td>Mẫu chưa từng co → nước cất, 10 phút</td></tr><tr><td>B</td><td>Mẫu đang co → nước cất, 5 phút</td><td>Mẫu đang co → dung dịch ưu trương cùng loại, 5 phút</td></tr></tbody></table></div>"
  }
];

const PRACTICE_BANK = [
  ...MATRIX_PRACTICE,
  // -------- BÀI 5–6 --------
  {
    id: "p_b5_1", topic: "B5-6", type: "mc", level: "NB", tag: "Bài 5 • Lipid",
    stem: "Một phân tử mỡ (triglyceride) gồm các thành phần nào?",
    options: [
      "Một glycerol và một acid béo.",
      "Một glycerol và hai acid béo.",
      "Một glycerol và ba acid béo.",
      "Ba glycerol và một acid béo."
    ],
    answer: 2,
    hint: "Tiền tố 'tri-' nghĩa là ba.",
    explain: "Triglyceride (mỡ, dầu) gồm 1 phân tử glycerol liên kết với 3 phân tử acid béo."
  },
  {
    id: "p_b5_2", topic: "B5-6", type: "mc", level: "NB", tag: "Bài 5 • Lipid",
    stem: "Phospholipid là thành phần cấu tạo chủ yếu của cấu trúc nào?",
    options: ["Thành cellulose.", "Chất nhiễm sắc.", "Tiểu phần ribosome.", "Màng sinh chất."],
    answer: 3,
    hint: "Phospholipid có đầu ưa nước và 2 đuôi kị nước tạo nên lớp kép.",
    explain: "Phospholipid tạo thành lớp kép là khung cơ bản của màng sinh chất và màng các bào quan."
  },
  {
    id: "p_b5_3", topic: "B5-6", type: "mc", level: "NB", tag: "Bài 5 • Nucleic acid",
    stem: "RNA thông tin (mRNA) của tế bào thường có cấu tạo nào?",
    options: [
      "Hai chuỗi polynucleotide ngược chiều.",
      "Một chuỗi polynucleotide.",
      "Ba chuỗi polynucleotide.",
      "Hai chuỗi polynucleotide cùng chiều."
    ],
    answer: 1,
    hint: "Phân biệt số mạch của DNA (xoắn kép) và mRNA.",
    explain: "mRNA có cấu trúc gồm một chuỗi polynucleotide dạng mạch thẳng, làm khuôn tổng hợp protein."
  },
  {
    id: "p_b5_4", topic: "B5-6", type: "mc", level: "NB", tag: "Bài 5 • Carbohydrate",
    stem: "Loại carbohydrate nào dưới đây là nguồn năng lượng dự trữ chính ở động vật?",
    options: ["Tinh bột.", "Cellulose.", "Glycogen.", "Chitin."],
    answer: 2,
    hint: "Tinh bột dự trữ ở thực vật; cellulose cấu tạo thành tế bào thực vật.",
    explain: "Glycogen là đường đa dự trữ năng lượng chủ yếu ở gan và cơ của động vật."
  },
  {
    id: "p_b5_5", topic: "B5-6", type: "mc", level: "TH", tag: "Bài 5 • Protein",
    stem: "Vì sao gia nhiệt có thể làm protein (như enzyme) mất chức năng dù trình tự amino acid vẫn được giữ nguyên?",
    options: [
      "Cấu hình không gian của protein đã thay đổi.",
      "Tất cả liên kết peptide bị thủy phân.",
      "Protein mất hết các amino acid trong chuỗi.",
      "Các amino acid chuyển thành nucleotide."
    ],
    answer: 0,
    hint: "Chức năng của protein phụ thuộc trực tiếp vào cấu trúc không gian 3 chiều.",
    explain: "Nhiệt độ cao phá vỡ các liên kết yếu giữ cấu trúc bậc 2, 3, 4 làm biến đổi cấu hình không gian (biến tính) dù các liên kết peptide vẫn còn nguyên."
  },
  {
    id: "p_b5_6", topic: "B5-6", type: "mc", level: "TH", tag: "Bài 5 • Carbohydrate",
    stem: "Tinh bột và cellulose đều được cấu tạo từ các đơn phân glucose, nhưng cellulose lại tạo thành bó sợi bền chắc nâng đỡ thành tế bào thực vật vì:",
    options: [
      "Chuỗi cellulose phân nhánh dày cuộn thành hạt.",
      "Các chuỗi cellulose thẳng nằm song song và liên kết hydrogen với nhau thành bó vi sợi chịu lực.",
      "Mỗi chuỗi cellulose gồm nhiều loại đường khác nhau xen kẽ.",
      "Cellulose không có liên kết hóa học giữa các đơn phân."
    ],
    answer: 1,
    hint: "So sánh cấu trúc mạch thẳng không phân nhánh của cellulose với mạch phân nhánh của tinh bột.",
    explain: "Các chuỗi cellulose thẳng không phân nhánh, xếp song song và liên kết hydrogen với nhau tạo thành các vi sợi cellulose rất bền."
  },
  {
    id: "p_b5_7", topic: "B5-6", type: "sa", level: "TH", tag: "Bài 5 • Phân tử sinh học",
    stem: "Mẫu X ở hạt gồm các chuỗi glucose và có thể bị amylase thủy phân. Mẫu Y ở thành tế bào gồm các chuỗi glucose thẳng xếp thành vi sợi chịu lực. Mẫu nào phù hợp với vai trò dự trữ carbohydrate để huy động khi hạt nảy mầm? Ghi 1 cho X hoặc 2 cho Y.",
    answer: "1",
    hint: "Hai mẫu cùng chứa glucose. Đặc điểm nào giúp em phân biệt chức năng dự trữ và nâng đỡ?",
    explain: "Mẫu 1 (X) có đặc điểm của tinh bột, có thể được phân giải để huy động đường khi hạt nảy mầm. Y có cấu trúc vi sợi đặc trưng của cellulose."
  },
  {
    id: "p_b5_8", topic: "B5-6", type: "sa", level: "TH", tag: "Bài 5 • DNA",
    stem: "Trong phân tử DNA mạch kép, đoạn trên một mạch có trình tự A–G–T–C–G. Ở đoạn mạch bổ sung tương ứng có bao nhiêu nucleotide loại C? (Ghi 1 số)",
    answer: "2",
    hint: "Áp dụng nguyên tắc bổ sung: A liên kết với T, G liên kết với C.",
    explain: "Đáp án: 2. Mạch đã cho có 2 nucleotide loại G nên mạch bổ sung tương ứng có 2 nucleotide loại C."
  },
  {
    id: "p_b5_9", topic: "B5-6", type: "sa", level: "VD", tag: "Bài 5 • Dấu vân tay DNA",
    stem: "Ở một vị trí trên nhiễm sắc thể thường, con có cặp allele 8 và 12, mẹ có cặp allele 8 và 10. Trong ba mẫu cha giả định: (1) 9 và 11; (2) 10 và 12; (3) 8 và 13, mẫu số mấy phù hợp với dữ kiện tại vị trí này? (Ghi 1 số)",
    answer: "2",
    hint: "Con nhận 1 allele từ mẹ, allele còn lại phải nhận từ cha.",
    explain: "Đáp án: 2. Con nhận allele 8 từ mẹ nên phải nhận allele 12 từ cha. Chỉ mẫu (2) có allele 12."
  },
  {
    id: "p_b5_10", topic: "B5-6", type: "sa", level: "VD", tag: "Bài 5 • Biến tính protein",
    stem: "Có ba mẫu thịt giống nhau, ướp với: (1) nước, (2) dịch đu đủ xanh, (3) cùng dịch đu đủ đã đun sôi rồi để nguội. Để kiểm tra trực tiếp ảnh hưởng của việc đun nóng lên hoạt tính làm mềm thịt của dịch đu đủ, cần đối chiếu mẫu (2) với mẫu số mấy? (Ghi 1 số)",
    answer: "3",
    hint: "Hai mẫu đối chiếu chỉ nên khác nhau ở duy nhất yếu tố đang kiểm tra (có đun nóng vs không đun nóng).",
    explain: "Đáp án: 3. Mẫu (2) và (3) cùng dùng dịch đu đủ xanh, chỉ khác nhau ở bước đun sôi làm biến tính enzyme phân giải protein (papain)."
  },

  // -------- BÀI 7: TẾ BÀO NHÂN SƠ --------
  {
    id: "p_b7_1", topic: "B7", type: "mc", level: "NB", tag: "Bài 7 • Vùng nhân",
    stem: "Vùng nhân của vi khuẩn điển hình có đặc điểm nào?",
    options: [
      "Có màng kép bao bọc.",
      "Chỉ chứa plasmid.",
      "Chứa DNA nhiễm sắc thể, thường dạng vòng và không có màng nhân.",
      "Là nơi tập trung các bào quan có màng."
    ],
    answer: 2,
    hint: "Tế bào nhân sơ chưa có nhân hoàn chỉnh.",
    explain: "Vùng nhân tế bào nhân sơ chưa có màng nhân bao bọc, thường chứa 1 phân tử DNA xoắn kép dạng vòng."
  },
  {
    id: "p_b7_2", topic: "B7", type: "mc", level: "NB", tag: "Bài 7 • Thành tế bào",
    stem: "Thành tế bào của đa số vi khuẩn có thành phần đặc trưng nào?",
    options: ["Cellulose.", "Peptidoglycan.", "Chitin.", "Glycogen."],
    answer: 1,
    hint: "Cellulose ở thực vật, chitin ở nấm.",
    explain: "Thành tế bào đa số vi khuẩn cấu tạo từ peptidoglycan giúp bảo vệ và quy định hình dạng tế bào."
  },
  {
    id: "p_b7_3", topic: "B7", type: "mc", level: "NB", tag: "Bài 7 • Kích thước",
    stem: "Tế bào nhân sơ có kích thước nhỏ (thường 1–5 µm) đem lại ưu thế nào cho vi khuẩn?",
    options: [
      "Chứa được nhiều bào quan có màng bao bọc.",
      "Tỉ lệ diện tích bề mặt trên thể tích (S/V) lớn giúp trao đổi chất, sinh trưởng và sinh sản nhanh.",
      "Tránh bị mất nước hoàn toàn trong môi trường ưu trương.",
      "Giảm tốc độ tổng hợp protein của ribosome."
    ],
    answer: 1,
    hint: "Kích thước nhỏ kéo theo tỉ lệ S/V lớn.",
    explain: "Kích thước nhỏ giúp tỉ lệ S/V lớn, tốc độ trao đổi chất qua màng nhanh dẫn đến sinh trưởng và phân chia nhanh."
  },
  {
    id: "p_b7_4", topic: "B7", type: "mc", level: "NB", tag: "Bài 7 • Tế bào chất",
    stem: "Bào quan duy nhất có mặt trong tế bào chất của tế bào nhân sơ là gì?",
    options: ["Ti thể.", "Bộ máy Golgi.", "Ribosome (70S).", "Lục lạp."],
    answer: 2,
    hint: "Bào quan không có màng bao bọc, làm nhiệm vụ tổng hợp protein.",
    explain: "Tế bào nhân sơ không có bào quan có màng, chỉ có ribosome 70S tổng hợp protein."
  },
  {
    id: "p_b7_5", topic: "B7", type: "mc", level: "NB", tag: "Bài 7 • Cấu trúc phụ",
    stem: "Nhiều vi khuẩn gây bệnh ở người có thêm cấu trúc nào bên ngoài thành tế bào giúp bám dính và hạn chế bị bạch cầu tiêu diệt?",
    options: ["Plasmid.", "Vỏ nhầy.", "Vùng nhân.", "Lục lạp."],
    answer: 1,
    hint: "Cấu trúc ngoài cùng có bản chất polysaccharide.",
    explain: "Vỏ nhầy giúp bảo vệ vi khuẩn khỏi bị các tế bào bạch cầu tiêu diệt và hỗ trợ bám dính."
  },
  {
    id: "p_b7_6", topic: "B7", type: "sa", level: "NB", tag: "Bài 7 • Cấu trúc phụ",
    stem: "Cho các thành phần ở vi khuẩn: (1) Vỏ nhầy, (2) Plasmid, (3) Màng sinh chất, (4) Vùng nhân, (5) Lông bám, (6) Roi. Có bao nhiêu thành phần là cấu trúc phụ (chỉ có ở một số loài vi khuẩn, không có ở mọi tế bào nhân sơ)? (Ghi 1 số)",
    answer: "4",
    hint: "Màng sinh chất, tế bào chất và vùng nhân là các thành phần chính bắt buộc ở mọi tế bào nhân sơ.",
    explain: "Đáp án: 4. Gồm (1) vỏ nhầy, (2) plasmid, (5) lông bám và (6) roi. Màng sinh chất và vùng nhân là thành phần bắt buộc."
  },
  {
    id: "p_b7_es1", topic: "B7", type: "es", level: "NB", tag: "Tự luận trọng tâm • Câu 1",
    stem: "Xét một tế bào vi khuẩn điển hình: a) Nêu kích thước thường gặp và đặc điểm vùng nhân. b) Nêu thành phần đặc trưng của thành tế bào và chức năng của thành tế bào, màng sinh chất, ribosome, lông bám và roi.",
    hint: "Trình bày theo từng cặp cấu trúc – chức năng. Nhớ ghi rõ kích thước 1–5 µm và đặc điểm không có màng nhân.",
    rubric: [
      { pts: 0.25, text: "Kích thước thường gặp của vi khuẩn điển hình cỡ micromet, khoảng 1–5 µm." },
      { pts: 0.25, text: "Vùng nhân chứa DNA nhiễm sắc thể (thường dạng vòng) và không có màng nhân bao bọc." },
      { pts: 0.25, text: "Thành tế bào chứa peptidoglycan giúp bảo vệ và duy trì hình dạng; Màng sinh chất kiểm soát trao đổi chất." },
      { pts: 0.25, text: "Ribosome tổng hợp protein; Lông bám giúp bám dính vào bề mặt; Roi giúp vi khuẩn di chuyển." }
    ],
    explain: "Dạng Tự luận Câu 1 (1,0 điểm — Nhận biết). Cần nêu đủ kích thước, đặc điểm vùng nhân, peptidoglycan và ghép chính xác chức năng từng cấu trúc."
  },

  // -------- BÀI 8–9 --------
  {
    id: "p_b8_1", topic: "B8-9", type: "mc", level: "VD", tag: "Bài 9 • Thực hành",
    stem: "Một tiêu bản biểu bì hành có thành tế bào rõ nhưng nhân khó phân biệt với bào tương. Để quan sát nhân rõ hơn, nên làm gì?",
    options: [
      "Tăng độ dày của mẫu.",
      "Chọn chỗ có nhiều bọt khí.",
      "Đặt thêm một lớp biểu bì lên mẫu.",
      "Dùng thuốc nhuộm thích hợp (như xanh methylene) theo hướng dẫn."
    ],
    answer: 3,
    hint: "Nhân thường trong suốt nên cần tăng độ tương phản màu sắc.",
    explain: "Nhuộm bằng thuốc nhuộm thích hợp (xanh methylene) giúp nhân bắt màu đậm hơn bào tương nên dễ quan sát."
  },
  {
    id: "p_b8_2", topic: "B8-9", type: "mc", level: "VD", tag: "Bài 9 • Thực hành",
    stem: "Ở vật kính nhỏ (10×), cụm tế bào cần xem nằm sát rìa thị trường. Trước khi chuyển sang vật kính lớn (40×), nên làm gì?",
    options: [
      "Đưa cụm tế bào về chính giữa thị trường.",
      "Tăng độ dày của tiêu bản.",
      "Đổi vật kính ngay rồi tìm lại mẫu.",
      "Dời lam để cụm tế bào ra khỏi thị trường."
    ],
    answer: 0,
    hint: "Vật kính 40× có thị trường hẹp hơn nhiều so với 10×.",
    explain: "Đưa cụm tế bào về chính giữa thị trường ở vật kính 10× giúp giữ mẫu nằm trong vùng quan sát hẹp hơn của vật kính 40×."
  },
  {
    id: "p_b8_3", topic: "B8-9", type: "mc", level: "VD", tag: "Bài 9 • Thực hành",
    stem: "Khi làm tiêu bản tế bào thực vật (biểu bì lá thài lài tía / hành), vì sao cần tách lớp biểu bì thật mỏng (một lớp tế bào)?",
    options: [
      "Để tiết kiệm dung dịch thuốc nhuộm.",
      "Để tránh các lớp tế bào chồng lấp lên nhau gây khó quan sát riêng từng tế bào và nhân.",
      "Để phá vỡ thành cellulose của tế bào.",
      "Để tăng số lượng lục lạp trong biểu bì hành."
    ],
    answer: 1,
    hint: "Nếu mẫu dày nhiều lớp tế bào thì ánh sáng xuyên qua và hình ảnh sẽ bị chồng chéo.",
    explain: "Lớp biểu bì mỏng (1 lớp tế bào) giúp các tế bào nằm tách biệt, không chồng lấp nên dễ quan sát rõ ranh giới và nhân."
  },
  {
    id: "p_b8_4", topic: "B8-9", type: "tf", level: "NB/TH/VD", tag: "Đúng / Sai trọng tâm",
    stem: "Mẫu X là tiêu bản tế bào nhân thực, mẫu Y là tiêu bản vi khuẩn lactic dùng trong học tập. Nhóm học sinh chọn vùng quan sát ở vật kính nhỏ rồi tăng độ phóng đại. Đánh giá từng nhận định:",
    statements: [
      { id: "a", level: "NB", text: "Ở mẫu X, bào tương và các bào quan trong khoảng giữa màng sinh chất và nhân thuộc tế bào chất.", ans: true, exp: "Đúng. Tế bào chất nằm giữa màng sinh chất và nhân." },
      { id: "b", level: "TH", text: "Màng trong ti thể gấp nếp giúp tăng diện tích cho các quá trình tạo ATP.", ans: true, exp: "Đúng. Các nếp gấp (mào) làm tăng diện tích màng trong chứa hệ enzyme hô hấp và ATP synthase." },
      { id: "c", level: "VD", text: "Khi vùng mẫu ở rìa và biến mất sau khi tăng độ phóng đại, có thể quay về vật kính nhỏ, đưa mẫu về giữa rồi quan sát lại.", ans: true, exp: "Đúng. Căn giữa ở vật kính nhỏ giúp giữ vùng quan sát khi chuyển lên vật kính lớn." },
      { id: "d", level: "VD", text: "Chỉ thấy nhân và màng sinh chất ở mẫu X là đã đủ căn cứ khẳng định đó là tế bào động vật.", ans: false, exp: "Sai. Cả tế bào thực vật và động vật đều có nhân và màng sinh chất; cần kiểm tra thêm thành tế bào, lục lạp..." }
    ]
  },
  {
    id: "p_b8_es1", topic: "B8-9", type: "es", level: "TH", tag: "Tự luận trọng tâm • Câu 2",
    stem: "Mẫu X có nhân, thành cellulose, không bào trung tâm lớn và lục lạp. Mẫu Y có nhân và ti thể, không có thành tế bào và lục lạp. a) Xác định mẫu nào là tế bào mô lá, mẫu nào là tế bào động vật kèm căn cứ. b) Giải thích sự phù hợp giữa cấu tạo và chức năng của thành cellulose và lục lạp đối với tế bào mô lá.",
    hint: "Dựa vào thành cellulose, không bào trung tâm lớn và lục lạp để phân biệt tế bào thực vật và động vật.",
    rubric: [
      { pts: 0.25, text: "X là tế bào mô lá (thực vật) vì có thành cellulose, không bào trung tâm lớn và lục lạp." },
      { pts: 0.25, text: "Y là tế bào động vật vì có nhân, ti thể nhưng không có thành tế bào và lục lạp." },
      { pts: 0.25, text: "Thành cellulose gồm các vi sợi bền chắc giúp nâng đỡ, giữ hình dạng và hạn chế vỡ tế bào khi hút nước." },
      { pts: 0.25, text: "Lục lạp có màng thylakoid chứa diệp lục thu nhận ánh sáng và chất nền chứa enzyme thực hiện quang hợp tổng hợp chất hữu cơ." }
    ],
    explain: "Trọng tâm Tự luận Câu 2: nhận diện tế bào thực vật – động vật và liên hệ cấu tạo với chức năng."
  },
  {
    id: "p_b8_es2", topic: "B8-9", type: "es", level: "TH", tag: "Tự luận trọng tâm • Câu 2",
    stem: "a) Giải thích mối quan hệ về chức năng giữa ribosome, lưới nội chất hạt và bộ máy Golgi trong quá trình tạo protein tiết. b) Vì sao người thường xuyên uống nhiều rượu, bia lại có lưới nội chất trơn phát triển mạnh trong tế bào gan?",
    hint: "Protein tiết đi theo chuỗi: tổng hợp → vận chuyển → biến đổi/đóng gói → xuất bào. Lưới nội chất trơn có chức năng khử độc.",
    rubric: [
      { pts: 0.25, text: "Ribosome gắn trên lưới nội chất hạt tổng hợp chuỗi polypeptide đưa vào xoang lưới nội chất hạt." },
      { pts: 0.25, text: "Túi vận chuyển đưa protein đến bộ máy Golgi để biến đổi, hoàn thiện, phân loại và đóng gói vào túi tiết đưa ra màng sinh chất." },
      { pts: 0.25, text: "Lưới nội chất trơn có nhiều enzyme thực hiện chức năng khử độc cho tế bào." },
      { pts: 0.25, text: "Rượu, bia chứa chất độc nên tế bào gan tăng sinh lưới nội chất trơn để tăng khả năng khử độc." }
    ],
    explain: "Trọng tâm Tự luận Câu 2: phối hợp chức năng hệ thống nội màng trong tế bào nhân thực."
  },

  // -------- BÀI 10–11 --------
  {
    id: "p_b10_1", topic: "B10-11", type: "mc", level: "NB", tag: "Bài 10 • Vận chuyển thụ động",
    stem: "Các phân tử nhỏ, không phân cực (như O₂, CO₂) đi qua màng sinh chất theo phương thức nào?",
    options: [
      "Khuếch tán trực tiếp qua lớp kép phospholipid.",
      "Nhờ biến dạng màng (nhập bào).",
      "Vận chuyển chủ động tiêu tốn ATP.",
      "Chỉ qua kênh aquaporin."
    ],
    answer: 0,
    hint: "Lớp kép phospholipid có lõi đuôi acid béo kị nước.",
    explain: "Chất nhỏ, không phân cực, tan trong lipid khuếch tán trực tiếp qua lớp kép phospholipid theo chiều gradient nồng độ."
  },
  {
    id: "p_b10_2", topic: "B10-11", type: "mc", level: "VD", tag: "Bài 10 • Ứng dụng thực tiễn",
    stem: "Một người nông dân bón quá nhiều phân hóa học cho vườn rau, sáng hôm sau thấy các cây con đều bị héo. Giải thích đúng và cách khắc phục là gì?",
    options: [
      "Đất trở nên nhược trương, cây hút quá nhiều nước; cần nhổ bớt rễ.",
      "Đất trở nên ưu trương, nước từ tế bào rễ thẩm thấu ra ngoài làm cây thiếu nước; cần tưới nhiều nước để hòa loãng phân.",
      "Phân làm vỡ thành cellulose; cần phun thuốc trừ sâu.",
      "Phân ngăn chặn quá trình quang hợp; cần che nắng hoàn toàn."
    ],
    answer: 1,
    hint: "So sánh nồng độ chất tan của dung dịch đất sau khi bón nhiều phân với dịch bào rễ.",
    explain: "Bón thừa phân làm dung dịch đất ưu trương → nước thẩm thấu từ rễ ra đất → cây héo. Tưới nước làm loãng dung dịch đất thành nhược trương giúp cây hút nước tươi lại."
  },
  {
    id: "p_b10_3", topic: "B10-11", type: "tf", level: "NB/TH/VD", tag: "Đúng / Sai trọng tâm",
    stem: "Một nhóm dùng lớp biểu bì lá thài lài để quan sát hiện tượng co và phản co nguyên sinh. Đánh giá từng nhận định:",
    statements: [
      { id: "a", level: "NB", text: "Khi xuất bào, túi chứa sản phẩm hòa với màng sinh chất và giải phóng chất ra ngoài.", ans: true, exp: "Đúng. Đây là cơ chế xuất bào nhờ biến dạng màng sinh chất." },
      { id: "b", level: "TH", text: "Mô rau nhăn sau khi ngâm trong nước muối ưu trương vì tế bào mất nước và giảm sức trương.", ans: true, exp: "Đúng. Nước thẩm thấu từ tế bào ra môi trường ưu trương làm giảm sức trương." },
      { id: "c", level: "VD", text: "Để thay nước muối dưới lamen bằng nước, có thể nhỏ nước ở một mép và dùng giấy thấm ở mép đối diện.", ans: true, exp: "Đúng. Lực hút của giấy thấm kéo dung dịch cũ ra và dẫn nước mới vào dưới lamen." },
      { id: "d", level: "VD", text: "Sau khi thay bằng nước, nếu mẫu chưa phản co thì có thể kết luận ngay rằng mọi tế bào trong mẫu đã chết.", ans: false, exp: "Sai. Cần kiểm tra lại thao tác thay dung dịch đã triệt để chưa và thời gian quan sát đã đủ chưa trước khi kết luận." }
    ]
  },
  {
    id: "p_b10_es1", topic: "B10-11", type: "es", level: "VD", tag: "Tự luận trọng tâm • Câu 3",
    stem: "Hai miếng củ dền giống nhau được rửa sạch màu bề mặt. Một miếng giữ ở nhiệt độ phòng, một miếng xử lí nhiệt rồi để nguội về cùng nhiệt độ. Đặt từng miếng vào cốc nước cất giống nhau. Sau cùng thời gian, cốc chứa miếng đã xử lí nhiệt có màu đỏ đậm hơn. a) Xác định mẫu đối chứng và nêu một điều kiện cần giữ giống nhau. b) Giải thích kết quả dựa vào đặc tính màng tế bào.",
    hint: "Sắc tố màu đỏ của củ dền nằm trong không bào, được giữ lại bởi màng không bào và màng sinh chất.",
    rubric: [
      { pts: 0.25, text: "Mẫu đối chứng là miếng củ dền giữ ở nhiệt độ phòng (không xử lí nhiệt)." },
      { pts: 0.25, text: "Giữ giống nhau: kích thước/khối lượng mẫu, thể tích nước cất, thời gian ngâm hoặc nhiệt độ lúc ngâm." },
      { pts: 0.25, text: "Nước cốc xử lí nhiệt đỏ đậm hơn chứng tỏ sắc tố từ trong tế bào thoát ra ngoài nhiều hơn." },
      { pts: 0.25, text: "Nhiệt độ cao làm biến tính protein và tổn thương màng sinh chất, màng không bào → màng mất tính thấm có chọn lọc." }
    ],
    explain: "Trọng tâm Tự luận Câu 3: thiết kế đối chứng và giải thích tính thấm có chọn lọc của màng sống."
  },
  {
    id: "p_b10_es2", topic: "B10-11", type: "es", level: "VD", tag: "Tự luận trọng tâm • Câu 3",
    stem: "Trình bày các bước thực hành và giải thích cơ chế hiện tượng co nguyên sinh và phản co nguyên sinh trên tế bào biểu bì hành tím (hoặc thài lài tía) dưới kính hiển vi.",
    hint: "Nối liền 3 phần: Thao tác (nhỏ dung dịch ưu trương → thay bằng nước cất) + Dấu hiệu quan sát + Cơ chế thẩm thấu.",
    rubric: [
      { pts: 0.25, text: "Tạo tiêu bản biểu bì trong nước cất, quan sát thấy khối nguyên sinh áp sát thành tế bào." },
      { pts: 0.25, text: "Nhỏ dung dịch ưu trương (NaCl/sucrose) một bên lamen và thấm bên đối diện → nước thẩm thấu ra ngoài → khối nguyên sinh co lại, màng sinh chất tách khỏi thành (co nguyên sinh)." },
      { pts: 0.25, text: "Thay dung dịch ưu trương bằng nước cất → nước thẩm thấu vào tế bào → khối nguyên sinh trương lên, màng áp sát thành trở lại (phản co nguyên sinh)." },
      { pts: 0.25, text: "Ý nghĩa: Chỉ tế bào sống (màng còn nguyên vẹn, có tính thấm chọn lọc) mới có khả năng phản co nguyên sinh." }
    ],
    explain: "Trọng tâm Tự luận Câu 3 theo chương trình Thực hành Bài 11."
  },

  // -------- BÀI 12 --------
  {
    id: "p_b12_1", topic: "B12", type: "mc", level: "NB", tag: "Bài 12 • Khái niệm",
    stem: "Thông tin giữa các tế bào được định nghĩa chính xác là gì?",
    options: [
      "Quá trình nhân đôi DNA trong nhân tế bào.",
      "Sự truyền tín hiệu từ tế bào này sang tế bào khác thông qua các phân tử tín hiệu để tạo ra đáp ứng nhất định.",
      "Quá trình phân giải glucose thành CO₂ và nước trong ti thể.",
      "Sự di chuyển ngẫu nhiên của nước qua màng sinh chất."
    ],
    answer: 1,
    hint: "Chú ý hai yếu tố: phân tử tín hiệu từ tế bào phát và đáp ứng ở tế bào đích.",
    explain: "Thông tin giữa các tế bào là sự truyền tín hiệu từ tế bào này sang tế bào khác qua phân tử tín hiệu để tạo đáp ứng."
  },
  {
    id: "p_b12_2", topic: "B12", type: "mc", level: "NB", tag: "Bài 12 • Thụ thể",
    stem: "Yếu tố nào giúp một tế bào đích tiếp nhận được phân tử tín hiệu X?",
    options: [
      "Tế bào có nhiều ti thể.",
      "Tế bào đang ở trạng thái phân chia.",
      "Tế bào có thụ thể phù hợp với X.",
      "Tế bào có kích thước lớn."
    ],
    answer: 2,
    hint: "Liên hệ sự khớp đặc hiệu giữa phân tử tín hiệu và thụ thể.",
    explain: "Tín hiệu chỉ được tiếp nhận khi tế bào đích có thụ thể (bản chất protein) có cấu hình không gian phù hợp với phân tử tín hiệu."
  },
  {
    id: "p_b12_3", topic: "B12", type: "mc", level: "NB", tag: "Bài 12 • 3 giai đoạn",
    stem: "Quá trình truyền thông tin tại tế bào đích diễn ra theo đúng trình tự 3 giai đoạn nào?",
    options: [
      "Tiếp nhận tín hiệu → Truyền tin nội bào → Đáp ứng tế bào.",
      "Tiếp nhận tín hiệu → Đáp ứng tế bào → Truyền tin nội bào.",
      "Đáp ứng tế bào → Tiếp nhận tín hiệu → Truyền tin nội bào.",
      "Truyền tin nội bào → Tiếp nhận tín hiệu → Đáp ứng tế bào."
    ],
    answer: 0,
    hint: "Tín hiệu phải gắn vào thụ thể trước rồi mới truyền vào bên trong và gây đáp ứng.",
    explain: "Trình tự đúng: (1) Tiếp nhận tín hiệu → (2) Truyền tin nội bào → (3) Đáp ứng tế bào."
  },
  {
    id: "p_b12_4", topic: "B12", type: "mc", level: "NB", tag: "Bài 12 • 3 giai đoạn",
    stem: "Sau chuỗi truyền tin nội bào, tế bào tăng tổng hợp một loại protein. Việc tăng tổng hợp protein thuộc giai đoạn nào?",
    options: [
      "Phát tín hiệu.",
      "Tiếp nhận tín hiệu.",
      "Truyền tin nội bào.",
      "Đáp ứng tế bào."
    ],
    answer: 3,
    hint: "Đây là kết quả thay đổi hoạt động cuối cùng của tế bào đích.",
    explain: "Sự thay đổi hoạt động của tế bào (tăng tổng hợp protein, thay đổi chuyển hóa...) thuộc giai đoạn Đáp ứng tế bào."
  },

  // -------- BÀI 13 --------
  {
    id: "p_b13_1", topic: "B13", type: "mc", level: "NB", tag: "Bài 13 • Enzyme",
    stem: "Phần lớn enzyme trong tế bào có bản chất hóa học là gì?",
    options: ["Protein.", "Lipid.", "Carbohydrate.", "Steroid."],
    answer: 0,
    hint: "Nhóm phân tử sinh học có cấu trúc không gian bậc 3, 4 phức tạp.",
    explain: "Phần lớn enzyme trong tế bào có bản chất là protein (một số ít có bản chất RNA)."
  },
  {
    id: "p_b13_2", topic: "B13", type: "mc", level: "NB", tag: "Bài 13 • ATP",
    stem: "Vì sao ATP được gọi là 'đồng tiền năng lượng của tế bào'?",
    options: [
      "Vì ATP là chất hữu cơ dự trữ lâu dài nhất trong tế bào.",
      "Vì hầu hết các hoạt động sống cần năng lượng của tế bào đều sử dụng trực tiếp năng lượng từ ATP.",
      "Vì ATP có cấu tạo từ đường deoxyribose.",
      "Vì ATP rất bền vững, không thể thủy phân."
    ],
    answer: 1,
    hint: "ATP được tạo ra liên tục và cung cấp năng lượng trực tiếp cho các hoạt động sống.",
    explain: "ATP nối liền quá trình giải phóng năng lượng (dị hóa) với các quá trình cần năng lượng (sinh công, vận chuyển chủ động, tổng hợp chất)."
  },
  {
    id: "p_b13_3", topic: "B13", type: "mc", level: "TH", tag: "Bài 13 • Enzyme",
    stem: "Giữ nguyên lượng enzyme. Khi tăng dần nồng độ cơ chất, ban đầu tốc độ phản ứng tăng nhanh nhưng đến một mức thì gần như không tăng nữa. Giải thích nào phù hợp?",
    options: [
      "Cơ chất đã bị dùng hết trước khi đo.",
      "Các trung tâm hoạt động của enzyme gần như đã bão hòa cơ chất.",
      "Enzyme chuyển hoàn toàn thành cơ chất.",
      "Phản ứng luôn dừng lại khi nồng độ cơ chất tăng."
    ],
    answer: 1,
    hint: "Số phân tử enzyme là cố định nên số trung tâm hoạt động có giới hạn.",
    explain: "Khi tất cả các trung tâm hoạt động của enzyme đã bão hòa cơ chất, thêm cơ chất cũng không làm tăng tốc độ phản ứng được nữa."
  },
  {
    id: "p_b13_4", topic: "B13", type: "mc", level: "TH", tag: "Bài 13 • Nhiệt độ & Enzyme",
    stem: "Mẫu enzyme X được đun nóng mạnh rồi làm nguội. Mẫu Y của cùng enzyme được giữ ở nhiệt độ phòng. Khi thử ở cùng nhiệt độ, cùng pH và cùng lượng cơ chất, mẫu X có hoạt tính thấp hơn Y. Nguyên nhân nào hợp lí nhất?",
    options: ["Sau khi làm nguội, cơ chất của X tự biến mất trước khi được thêm vào.", "Việc đun nóng có thể làm thay đổi cấu hình không gian của trung tâm hoạt động.", "Nhiệt độ lúc đo hoạt tính ở X luôn cao hơn Y.", "Thêm cơ chất làm tất cả các liên kết peptide của Y bị thủy phân."],
    answer: 1,
    hint: "Điều kiện nào khác nhau ở giai đoạn xử lí mẫu? Enzyme cần giữ đặc điểm cấu trúc nào để nhận biết cơ chất?",
    explain: "Đun nóng mạnh có thể làm biến tính protein enzyme. Nếu cấu hình trung tâm hoạt động chưa phục hồi sau khi làm nguội, hoạt tính đo được sẽ thấp hơn."
  },
  {
    id: "p_b13_5", topic: "B13", type: "sa", level: "NB", tag: "Bài 13 • ATP",
    stem: "Trong các chất sau, chất số mấy là sản phẩm hữu cơ khi ATP thủy phân theo phản ứng: ATP + H₂O → ... + Pᵢ? (1) Glucose. (2) ADP. (3) DNA. (Ghi 1 số)",
    answer: "2",
    hint: "Adenosine Triphosphate mất 1 nhóm phosphate tạo thành Adenosine Diphosphate.",
    explain: "Đáp án: 2. Thủy phân ATP tạo ra ADP và nhóm phosphate vô cơ (Pᵢ), đồng thời giải phóng năng lượng."
  },
  {
    id: "p_b13_6", topic: "B13", type: "sa", level: "NB", tag: "Bài 13 • Enzyme",
    stem: "Enzyme làm thay đổi đại lượng trực tiếp nào để phản ứng sinh hóa xảy ra nhanh hơn? (1) Năng lượng hoạt hóa. (2) Khối lượng cơ chất ban đầu. (3) Khối lượng sản phẩm tối đa. (Ghi 1 số)",
    answer: "1",
    hint: "Enzyme đóng vai trò chất xúc tác sinh học.",
    explain: "Đáp án: 1. Enzyme làm giảm năng lượng hoạt hóa của phản ứng giúp phản ứng diễn ra nhanh ở nhiệt độ cơ thể."
  },
  {
    id: "p_b13_7", topic: "B13", type: "sa", level: "TH", tag: "Bài 13 • Năng lượng",
    stem: "Ở một tế bào cơ, ATP được thủy phân và sợi cơ co ngắn. Sự co ngắn thể hiện hóa năng chuyển chủ yếu thành dạng năng lượng số mấy? (1) Quang năng. (2) Cơ năng. (3) Điện năng. (Ghi 1 số)",
    answer: "2",
    hint: "Co cơ tạo ra lực và sự chuyển động.",
    explain: "Đáp án: 2. Co cơ thực hiện công cơ học (cơ năng), bên cạnh một phần tỏa nhiệt."
  },
  {
    id: "p_b13_8", topic: "B13", type: "sa", level: "TH", tag: "Bài 13 • Đồ thị pH",
    stem: "Cùng nhiệt độ và lượng enzyme, hoạt tính đo được ở pH 3, 5, 7, 9 lần lượt là 2, 8, 5, 1 đơn vị. Có bao nhiêu mức pH đã khảo sát cho hoạt tính bằng hoặc lớn hơn một nửa giá trị cao nhất? (Ghi 1 số)",
    answer: "2",
    hint: "Giá trị cao nhất là 8 → một nửa là 4.",
    explain: "Đáp án: 2. Giá trị cao nhất = 8, ngưỡng ≥ 4. Có 2 mức đạt ngưỡng là pH 5 (8 đơn vị) và pH 7 (5 đơn vị)."
  }
];

// ============================================================
// TWO FULL 45-MIN MOCK EXAMS (Official Bộ GD-ĐT 2025 Scoring)
// ============================================================

const MOCK_EXAMS = [
  {
    id: "de1",
    badge: "ĐỀ LUYỆN SỐ 1",
    badgeCls: "tag-topic",
    btnCls: "btn-primary",
    name: "Đề luyện chuẩn cấu trúc — Số 01",
    desc: "Gồm bảng tốc độ giải phóng glucose, sơ đồ trường nhìn 10×/40×, bảng nhuộm biểu bì hành, 3 mốc co nguyên sinh, khẩu phần dinh dưỡng, đối chiếu dấu vết DNA, đồ thị bão hòa enzyme và mặt cắt ti thể X–Y.",
    questions: [
      { id:"e1_i1", part:"I", num:1, topic:"B5-6", level:"NB", tag:"Bài 5", type:"mc",
        stem:"Thực phẩm nào sau đây thường cung cấp nhiều lipid?",
        options:["Gạo trắng.","Dầu mè.","Lòng trắng trứng.","Rau cải."], answer:1,
        explain:"Dầu mè chủ yếu chứa lipid (triglyceride). Gạo trắng giàu tinh bột, lòng trắng trứng giàu protein." },
      { id:"e1_i2", part:"I", num:2, topic:"B5-6", level:"NB", tag:"Bài 5", type:"mc",
        stem:"Liên kết trực tiếp nối các amino acid trong một chuỗi polypeptide là liên kết nào?",
        options:["Hydrogen.","Glycosidic.","Phosphodiester.","Peptide."], answer:3,
        explain:"Các amino acid trong mạch polypeptide liên kết với nhau bằng liên kết peptide." },
      { id:"e1_i3", part:"I", num:3, topic:"B5-6", level:"NB", tag:"Bài 5", type:"mc",
        stem:"Chức năng chính của DNA trong tế bào là gì?",
        options:["Lưu giữ và truyền đạt thông tin di truyền.","Tạo lớp kép của màng sinh chất.","Dự trữ năng lượng dưới dạng mỡ.","Vận chuyển amino acid tới ribosome."], answer:0,
        explain:"DNA là vật chất lưu giữ, bảo quản và truyền đạt thông tin di truyền ở tế bào." },
      { id:"e1_i4", part:"I", num:4, topic:"B5-6", level:"TH", tag:"Bài 5", type:"mc",
        stem:"Hai mẫu polysaccharide X và Y chứa cùng số đơn vị glucose. Cùng một loại enzyme tách glucose từ đầu mạch của mỗi mẫu trong cùng điều kiện. Dựa vào Bảng 1, nhận định nào giải thích phù hợp nhất kết quả thu được?",
        context:`<strong>Bảng 1. Số đầu mạch và tốc độ giải phóng glucose</strong>
          <div class="table-wrap"><table><thead><tr><th>Mẫu</th><th>Số đầu mạch enzyme có thể tiếp cận</th><th>Glucose giải phóng (đơn vị/phút)</th></tr></thead><tbody><tr><td>X</td><td>2</td><td>3</td></tr><tr><td>Y</td><td>8</td><td>12</td></tr></tbody></table></div>`,
        options:[
          "Mẫu X dễ huy động hơn vì có nhiều đầu mạch hơn Y.",
          "Mẫu Y giải phóng glucose nhanh hơn vì được tạo từ nhiều đơn vị glucose hơn mẫu X.",
          "Trong điều kiện khảo sát, mẫu Y dễ huy động hơn; nhiều đầu mạch có thể tạo nhiều vị trí để enzyme tiếp cận đồng thời.",
          "Hai mẫu phải được cắt với tốc độ như nhau vì có cùng loại đơn phân."
        ], answer:2,
        explain:"Mẫu Y có 8 đầu mạch (12 đơn vị/phút) so với X có 2 đầu mạch (3 đơn vị/phút). Nhiều đầu mạch (phân nhánh nhiều) tạo nhiều vị trí để enzyme tác động đồng thời." },
      { id:"e1_i5", part:"I", num:5, topic:"B7", level:"NB", tag:"Bài 7", type:"mc",
        stem:"Đặc điểm nào phân biệt vùng nhân ở vi khuẩn với nhân điển hình ở tế bào nhân thực?",
        options:["Vùng nhân có màng kép bao bọc.","Vùng nhân không có màng bao bọc.","Vùng nhân không chứa vật chất di truyền.","Vùng nhân chứa các túi của bộ máy Golgi."], answer:1,
        explain:"Vùng nhân của vi khuẩn chứa DNA nhưng không có màng nhân bao bọc." },
      { id:"e1_i6", part:"I", num:6, topic:"B7", level:"NB", tag:"Bài 7", type:"mc",
        stem:"Cấu trúc nào trực tiếp tổng hợp protein ở tế bào nhân sơ?",
        options:["Thành tế bào.","Màng tế bào.","Vỏ nhầy.","Ribosome."], answer:3,
        explain:"Ribosome là nơi trực tiếp tổng hợp protein ở cả tế bào nhân sơ và nhân thực." },
      { id:"e1_i7", part:"I", num:7, topic:"B8-9", level:"VD", tag:"Bài 9", type:"mc",
        stem:"Ở vật kính 10×, một nhóm nhìn thấy hai vị trí P và Q trên tiêu bản. Hình dưới biểu diễn trường nhìn khi chuyển sang vật kính 40×, giữ nguyên thị kính và vị trí lam kính. Nhận định nào đúng?",
        context: SVGS.microscopeField,
        options:[
          "P vẫn quan sát được; cần đưa Q về giữa trước nếu muốn quan sát Q.",
          "Q vẫn quan sát được; cần đưa P về giữa trước nếu muốn quan sát P.",
          "Cả P và Q vẫn quan sát được, không cần dịch lam kính.",
          "Cả P và Q đều nằm ngoài trường nhìn sau khi đổi vật kính."
        ], answer:0,
        explain:"P nằm trong vòng tròn nét đứt (trường nhìn 40×), còn Q nằm ngoài. Muốn quan sát Q ở 40×, cần đưa Q vào giữa trường nhìn ở 10× trước." },
      { id:"e1_i8", part:"I", num:8, topic:"B8-9", level:"VD", tag:"Bài 9", type:"mc",
        stem:"Một nhóm làm hai tiêu bản biểu bì hành với hai giọt nước cùng kích thước và hai mảnh biểu bì tương đương. Ở tiêu bản A, nhóm thả lamen nằm ngang và đếm được 9 bọt khí. Ở tiêu bản B, nhóm cho một cạnh lamen chạm giọt nước rồi hạ từ từ và đếm được 1 bọt khí. Nhóm nên chọn cách nào cho lần tiếp theo?",
        options:[
          "Dùng cách A vì nhiều bọt khí làm nhân dễ nhìn hơn.",
          "Dùng cách A và tăng độ phóng đại để tránh bọt khí.",
          "Dùng cách B vì dữ liệu cho thấy cách hạ lamen này hạn chế giữ không khí dưới lamen.",
          "Gấp đôi lớp biểu bì trước khi đặt lamen để ép hết bọt khí."
        ], answer:2,
        explain:"Cách B chỉ có 1 bọt khí so với 9 ở cách A vì đặt nghiêng lamen rồi hạ từ từ giúp không khí thoát dần ra ngoài." },
      { id:"e1_i9", part:"I", num:9, topic:"B12", level:"NB", tag:"Bài 12", type:"mc",
        stem:"Tế bào nào sau đây là tế bào đích đối với một tín hiệu hóa học nhất định?",
        options:[
          "Tế bào chỉ đứng gần nơi phát nhưng không nhận biết tín hiệu.",
          "Tế bào có thụ thể phù hợp và có khả năng đáp ứng với tín hiệu.",
          "Mọi tế bào trong cùng mô, bất kể có thụ thể hay không.",
          "Tế bào không có thụ thể nhưng có nhiều ribosome."
        ], answer:1,
        explain:"Tế bào đích phải có thụ thể đặc hiệu phù hợp để tiếp nhận tín hiệu và tạo đáp ứng." },
      { id:"e1_i10", part:"I", num:10, topic:"B12", level:"NB", tag:"Bài 12", type:"mc",
        stem:"Trong sơ đồ: (1) Tín hiệu gắn với thụ thể → (2) Tín hiệu được chuyển tiếp → (3) Tế bào thay đổi hoạt động. Sự kiện (1) thuộc giai đoạn nào?",
        options:["Đáp ứng của tế bào.","Truyền tin nội bào.","Phân hủy tín hiệu.","Tiếp nhận tín hiệu."], answer:3,
        explain:"Tín hiệu gắn vào thụ thể diễn ra ở giai đoạn Tiếp nhận tín hiệu." },
      { id:"e1_i11", part:"I", num:11, topic:"B13", level:"NB", tag:"Bài 13", type:"mc",
        stem:"Enzyme là gì?",
        options:[
          "Chất xúc tác sinh học làm tăng tốc độ phản ứng.",
          "Sản phẩm bị tiêu hao sau mỗi phản ứng.",
          "Chất luôn làm tăng năng lượng hoạt hóa.",
          "Nguồn năng lượng trực tiếp thay cho ATP trong mọi phản ứng."
        ], answer:0,
        explain:"Enzyme là chất xúc tác sinh học giúp tăng tốc độ phản ứng bằng cách giảm năng lượng hoạt hóa." },
      { id:"e1_i12", part:"I", num:12, topic:"B13", level:"TH", tag:"Bài 13", type:"mc",
        stem:"Hai ống có cùng lượng enzyme và cơ chất, cùng pH. Sau 1 phút, ống X ở 20 °C tạo 3 đơn vị sản phẩm, ống Y ở 35 °C tạo 7 đơn vị. Kết luận nào phù hợp với dữ liệu?",
        options:[
          "Nhiệt độ tối ưu của enzyme chắc chắn là 35 °C.",
          "Ở mọi nhiệt độ trên 35 °C, tốc độ đều cao hơn ở 35 °C.",
          "Trong hai điều kiện đã thử, enzyme tạo sản phẩm nhanh hơn ở 35 °C trong phút đo.",
          "Ở 20 °C enzyme ngừng hoạt động."
        ], answer:2,
        explain:"7 > 3 trong cùng 1 phút. Dữ liệu chỉ so sánh 2 mức nhiệt độ đã thử, chưa đủ căn cứ khẳng định nhiệt độ tối ưu." },

      { id:"e1_ii1", part:"II", num:13, topic:"B8-9", level:"NB/TH/VD", tag:"Đúng / Sai 1", type:"tf",
        stem:"Một nhóm quan sát hai tiêu bản biểu bì vảy hành có kích thước và độ dày tương đương. Ở mỗi tiêu bản, nhóm quan sát 12 tế bào với cùng vật kính 40× và cùng cách chiếu sáng (Bảng 2).",
        context:`<strong>Bảng 2. Kết quả quan sát biểu bì hành</strong>
          <div class="table-wrap"><table><thead><tr><th>Mẫu</th><th>Tế bào có ranh giới rõ</th><th>Tế bào nhìn thấy nhân rõ</th></tr></thead><tbody><tr><td>Không nhuộm</td><td>12/12</td><td>2/12</td></tr><tr><td>Nhuộm xanh methylene</td><td>12/12</td><td>11/12</td></tr></tbody></table></div>`,
        statements:[
          { id:"a", level:"NB", text:"Nhân của tế bào biểu bì hành được bao bọc bởi màng nhân.", ans:true, exp:"Đúng. Hành là sinh vật nhân thực, nhân có màng kép bao bọc." },
          { id:"b", level:"TH", text:"Các ô có đường viền giữ hình dạng tương đối ổn định phù hợp với vai trò nâng đỡ của thành tế bào giàu cellulose.", ans:true, exp:"Đúng. Thành tế bào giàu cellulose giúp duy trì hình dạng ổn định cho tế bào thực vật." },
          { id:"c", level:"VD", text:"Từ Bảng 2 có thể kết luận 10 tế bào ở mẫu không nhuộm không có nhân.", ans:false, exp:"Sai. Chỉ khó quan sát nhân khi không nhuộm (2/12), không thể kết luận chúng không có nhân." },
          { id:"d", level:"VD", text:"Nếu kiểm tra lại tác dụng của thuốc nhuộm, nên dùng hai mẫu một lớp, giữ nguyên độ phóng đại và chiếu sáng, chỉ thay đổi việc nhuộm.", ans:true, exp:"Đúng. Kiểm soát các biến khác giúp đánh giá chính xác tác dụng của thuốc nhuộm." }
        ]
      },
      { id:"e1_ii2", part:"II", num:14, topic:"B10-11", level:"NB/TH/VD", tag:"Đúng / Sai 2", type:"tf",
        stem:"Một nhóm theo dõi cùng 20 tế bào biểu bì hành qua ba giai đoạn (hình minh họa và bảng số liệu).",
        context: SVGS.plasmolysisDe1 + `<div class="table-wrap"><table><thead><tr><th>Số tế bào có màng tách khỏi thành</th><th>Giai đoạn I</th><th>Giai đoạn II</th><th>Giai đoạn III</th></tr></thead><tbody><tr><td>Trong 20 tế bào quan sát</td><td>1/20</td><td>17/20</td><td>5/20</td></tr></tbody></table></div>`,
        statements:[
          { id:"a", level:"NB", text:"Thẩm thấu là sự khuếch tán của nước qua màng có tính thấm chọn lọc.", ans:true, exp:"Đúng. Đây là định nghĩa của hiện tượng thẩm thấu." },
          { id:"b", level:"TH", text:"Ở giai đoạn II, khối nguyên sinh co lại vì tế bào dùng ATP để chủ động bơm nước ra ngoài.", ans:false, exp:"Sai. Trong môi trường ưu trương, nước đi ra ngoài theo cơ chế thẩm thấu (thụ động), không tiêu tốn ATP." },
          { id:"c", level:"VD", text:"Để kiểm tra liệu thay dung dịch sucrose bằng nước cất có làm giảm số tế bào co nguyên sinh, nên theo dõi thêm mẫu tương đương tiếp tục ở trong sucrose, trong cùng thời gian.", ans:true, exp:"Đúng. Mẫu tiếp tục ở trong sucrose đóng vai trò đối chứng khi đổi môi trường." },
          { id:"d", level:"VD", text:"Hình minh họa và số liệu ở giai đoạn III đủ để kết luận cả 20 tế bào đã phản co hoàn toàn.", ans:false, exp:"Sai. Ở giai đoạn III vẫn còn 5/20 tế bào có màng sinh chất tách khỏi thành." }
        ]
      },

      { id:"e1_iii1", part:"III", num:15, topic:"B5-6", level:"TH", tag:"Bài 5", type:"sa",
        stem:"Xét các nhận định về cấu tạo và chức năng của lipid:\n(1) Các đầu ưa nước của phospholipid tiếp xúc với môi trường nước ở hai mặt lớp kép.\n(2) Khu vực giàu đuôi kị nước ở giữa lớp kép cản nhiều chất phân cực đi trực tiếp qua màng.\n(3) Triglyceride có ba mạch acid béo nên là thành phần trực tiếp tạo lớp kép phospholipid.\n(4) Đuôi kị nước của phospholipid quay ra môi trường nước ở cả hai mặt màng.\nViết các số tương ứng với những nhận định đúng, từ nhỏ đến lớn (VD: 12).",
        answer:"12",
        explain:"Đáp án: 12. Ý (1) và (2) đúng. (3) sai vì lớp kép tạo từ phospholipid; (4) sai vì đuôi kị nước hướng vào giữa lớp kép." },
      { id:"e1_iii2", part:"III", num:16, topic:"B5-6", level:"TH", tag:"Bài 5", type:"sa",
        stem:"Xét các nhận định sau về protein:\n(1) Trình tự amino acid ảnh hưởng đến cách chuỗi protein cuộn gấp.\n(2) Hai protein có cùng số lượng amino acid luôn có cùng chức năng.\n(3) Nếu cấu trúc không gian của enzyme thay đổi, khả năng gắn cơ chất có thể giảm.\n(4) Phá vỡ cấu trúc không gian của protein luôn làm đứt mọi liên kết peptide.\nViết các số tương ứng với những nhận định đúng, từ nhỏ đến lớn.",
        answer:"13",
        explain:"Đáp án: 13. (1) và (3) đúng. Cùng số lượng nhưng khác thành phần/trình tự amino acid vẫn tạo protein khác nhau; biến tính không làm đứt các liên kết peptide." },
      { id:"e1_iii3", part:"III", num:17, topic:"B5-6", level:"VD", tag:"Bài 5", type:"sa",
        stem:"Một học sinh cần chọn khẩu phần phụ chứa ít nhất 10 g protein và không quá 8 g lipid. Dùng số liệu Bảng 3, viết các mã khẩu phần đáp ứng đồng thời hai yêu cầu, từ nhỏ đến lớn.",
        context:`<strong>Bảng 3. Thành phần dinh dưỡng trên mỗi khẩu phần</strong>
          <div class="table-wrap"><table><thead><tr><th>Mã khẩu phần</th><th>Protein (g)</th><th>Lipid (g)</th></tr></thead><tbody><tr><td>1</td><td>8</td><td>4</td></tr><tr><td>2</td><td>10</td><td>7</td></tr><tr><td>3</td><td>13</td><td>9</td></tr><tr><td>4</td><td>14</td><td>8</td></tr></tbody></table></div>`,
        answer:"24",
        explain:"Đáp án: 24. Mã 2 (10 g protein, 7 g lipid) và mã 4 (14 g protein, 8 g lipid) thỏa đồng thời ≥ 10 g protein và ≤ 8 g lipid." },
      { id:"e1_iii4", part:"III", num:18, topic:"B5-6", level:"VD", tag:"Bài 5", type:"sa",
        stem:"Bảng 4 ghi các mã DNA giả lập ở hai vị trí A và B. Để chưa bị loại trừ, một mẫu phải có cùng cặp mã với dấu vết ở từng vị trí (thứ tự hai mã trong cặp không có ý nghĩa). Ghi số của mẫu chưa bị loại trừ.",
        context:`<strong>Bảng 4. Các cặp mã DNA ở hai vị trí</strong>
          <div class="table-wrap"><table><thead><tr><th>Mẫu</th><th>Vị trí A</th><th>Vị trí B</th></tr></thead><tbody><tr><td>Dấu vết</td><td>2–5</td><td>4–7</td></tr><tr><td>1</td><td>2–5</td><td>4–6</td></tr><tr><td>2</td><td>2–6</td><td>4–7</td></tr><tr><td>3</td><td>5–2</td><td>7–4</td></tr><tr><td>4</td><td>2–4</td><td>4–7</td></tr></tbody></table></div>`,
        answer:"3",
        explain:"Đáp án: 3. Mẫu 3 trùng cả cặp 2–5 ở A (viết 5–2) và cặp 4–7 ở B (viết 7–4)." },
      { id:"e1_iii5", part:"III", num:19, topic:"B13", level:"NB", tag:"Bài 13", type:"sa",
        stem:"Cho các mô tả về ATP:\n(1) Tổng hợp ATP từ ADP và phosphate vô cơ cần cung cấp năng lượng.\n(2) ATP thủy phân thành ADP và phosphate có thể cung cấp năng lượng cho hoạt động tế bào.\n(3) Thủy phân ATP làm ATP nhận thêm một nhóm phosphate.\nViết các số tương ứng với mô tả đúng, từ nhỏ đến lớn.",
        answer:"12",
        explain:"Đáp án: 12. (1) và (2) đúng. Thủy phân ATP tách ra 1 nhóm phosphate chứ không nhận thêm." },
      { id:"e1_iii6", part:"III", num:20, topic:"B13", level:"NB", tag:"Bài 13", type:"sa",
        stem:"Hình dưới minh họa ba trạng thái của cùng một phản ứng có enzyme xúc tác. Ghi số trạng thái biểu diễn phức hợp enzyme–cơ chất.",
        context: SVGS.enzymeStates,
        answer:"2",
        explain:"Đáp án: 2. Ở trạng thái (2), cơ chất gắn khớp vào trung tâm hoạt động tạo phức hợp enzyme–cơ chất." },
      { id:"e1_iii7", part:"III", num:21, topic:"B13", level:"TH", tag:"Bài 13", type:"sa",
        stem:"Xét bốn trường hợp:\n(1) Tế bào lá chuyển năng lượng ánh sáng thành năng lượng tích lũy trong glucose.\n(2) Cơ co và làm vật dịch chuyển.\n(3) Tế bào tích lũy năng lượng trong ATP mới tổng hợp.\n(4) Cơ thể tỏa nhiệt ra môi trường.\nViết các số tương ứng với các trường hợp mà đầu ra được nêu là hóa năng tích lũy, từ nhỏ đến lớn.",
        answer:"13",
        explain:"Đáp án: 13. (1) tích lũy hóa năng trong glucose và (3) trong ATP. (2) là cơ năng, (4) là nhiệt năng." },
      { id:"e1_iii8", part:"III", num:22, topic:"B13", level:"TH", tag:"Bài 13", type:"sa",
        stem:"Biểu đồ biểu diễn tốc độ phản ứng khi thay đổi nồng độ cơ chất (lượng enzyme, nhiệt độ, pH giữ nguyên). Ở bao nhiêu mức nồng độ được khảo sát, tốc độ đạt ít nhất 90% tốc độ cao nhất đo được?",
        context: SVGS.enzymeSatGraph,
        answer:"3",
        explain:"Đáp án: 3. Tốc độ cao nhất = 10 → 90% = 9. Có 3 mức đạt ≥ 9 là mức 3 (9), mức 4 (10) và mức 5 (10)." },

      { id:"e1_iv1", part:"IV", num:23, topic:"B7", level:"NB", tag:"Tự luận • Câu 1", type:"es",
        stem:"Nêu hai đặc điểm về kích thước và vùng nhân của tế bào vi khuẩn điển hình. Nêu chức năng của thành tế bào và màng sinh chất.",
        rubric:[
          { pts:0.25, text:"Vi khuẩn điển hình có kích thước cỡ micromet, thường khoảng 1–5 µm." },
          { pts:0.25, text:"Vùng nhân chứa DNA và không có màng nhân bao bọc." },
          { pts:0.25, text:"Thành tế bào giúp bảo vệ hoặc duy trì hình dạng tế bào." },
          { pts:0.25, text:"Màng sinh chất kiểm soát sự trao đổi chất giữa tế bào và môi trường." }
        ],
        explain:"Cần trình bày ngắn gọn, đúng từ khóa sinh học cho từng ý (0,25đ/ý)."
      },
      { id:"e1_iv2", part:"IV", num:24, topic:"B8-9", level:"TH", tag:"Tự luận • Câu 2", type:"es",
        stem:"Hai tế bào X và Y cùng loại có số lượng ti thể tương đương. Hình dưới mô phỏng mặt cắt điển hình của ti thể ở hai tế bào, vẽ cùng tỉ lệ. Dựa vào cấu tạo màng trong, giải thích vì sao tế bào X có thể đáp ứng nhu cầu ATP cao hơn khi các điều kiện khác tương đương.",
        context: SVGS.mitochondriaXY,
        rubric:[
          { pts:0.25, text:"Trên hình, màng trong ti thể ở X có nhiều nếp gấp (mào) hơn ở Y." },
          { pts:0.25, text:"Với kích thước ti thể tương đương, các nếp gấp làm tăng diện tích màng trong." },
          { pts:0.25, text:"Màng trong chứa các phức hệ protein, enzyme tham gia tổng hợp ATP (ATP synthase)." },
          { pts:0.25, text:"Diện tích màng trong lớn hơn cung cấp nhiều vị trí tổng hợp ATP hơn, giúp X đáp ứng nhu cầu ATP cao hơn." }
        ],
        explain:"Liên kết chặt chẽ từ quan sát hình (số nếp gấp) → diện tích màng trong → phức hệ tổng hợp ATP → tốc độ tạo ATP."
      },
      { id:"e1_iv3", part:"IV", num:25, topic:"B10-11", level:"VD", tag:"Tự luận • Câu 3", type:"es",
        stem:"Một nhóm dự đoán rằng xử lí nhiệt làm tế bào củ dền giảm khả năng giữ sắc tố. Nhóm có các mảnh củ dền cùng kích thước đã rửa sạch sắc tố bám ngoài, nước cất, các ống nghiệm giống nhau, dụng cụ đong nước, bể cách thủy, nhiệt kế và đồng hồ.\na) Đề xuất cách bố trí mẫu xử lí nhiệt và mẫu đối chứng. Nêu hai điều kiện cần giữ như nhau.\nb) Nêu dấu hiệu quan sát được sẽ ủng hộ dự đoán. Giải thích vì sao cần mẫu đối chứng.",
        rubric:[
          { pts:0.25, text:"Chia thành hai mẫu tương đương vào 2 ống nước cất: giữ 1 ống ở nhiệt độ phòng (đối chứng), xử lí nóng ống còn lại bằng bể cách thủy." },
          { pts:0.25, text:"Nêu 2 điều kiện giữ như nhau: kích thước/khối lượng mẫu, thể tích nước cất, thời gian ngâm..." },
          { pts:0.25, text:"Dấu hiệu ủng hộ: Trong cùng thời gian, nước ngâm mẫu xử lí nhiệt có màu đỏ đậm hơn mẫu đối chứng (sắc tố thoát ra nhiều hơn)." },
          { pts:0.25, text:"Vai trò đối chứng: Cho biết lượng sắc tố thoát ra tự nhiên do cắt/thao tác, giúp tách riêng phần chênh lệch do nhiệt." }
        ],
        explain:"Chú ý chỉ rõ vai trò của mẫu đối chứng để loại trừ yếu tố gây nhiễu do cắt mẫu."
      }
    ]
  },

  {
    id: "de2",
    badge: "ĐỀ LUYỆN SỐ 2",
    badgeCls: "tag-vd",
    btnCls: "btn-accent",
    name: "Đề luyện nâng cao & Thí nghiệm — Số 02",
    desc: "Gồm cellulose vs tinh bột, hemoglobin A/S, bảng hàm lượng protein thực phẩm, 3 vị trí STR, biểu đồ pepsin 3b ở 6 mức pH, so sánh tế bào mô lá–động vật và thí nghiệm củ dền xử lí nhiệt.",
    questions: [
      { id:"e2_i1", part:"I", num:1, topic:"B5-6", level:"NB", tag:"Bài 5", type:"mc",
        stem:"Một nhóm ghi tên các nguồn thực phẩm vào bảng phân loại. Thực phẩm nào dưới đây cung cấp nhiều carbohydrate dạng tinh bột trong bữa ăn thông thường?",
        options:["Trứng luộc.","Dầu đậu nành.","Cơm trắng.","Cá hấp."], answer:2,
        explain:"Cơm trắng chứa nhiều tinh bột (carbohydrate). Trứng và cá giàu protein; dầu đậu nành giàu lipid." },
      { id:"e2_i2", part:"I", num:2, topic:"B5-6", level:"NB", tag:"Bài 5", type:"mc",
        stem:"Một mẫu thực phẩm giàu đạm cung cấp các đơn phân để cơ thể tổng hợp protein. Các đơn phân đó là",
        options:["nucleotide.","amino acid.","đường đơn.","glycerol."], answer:1,
        explain:"Đơn phân cấu tạo nên protein là amino acid." },
      { id:"e2_i3", part:"I", num:3, topic:"B5-6", level:"NB", tag:"Bài 5", type:"mc",
        stem:"Trong mô hình màng tế bào, phân tử phospholipid gồm hai phần khác nhau về tương tác với nước. Hai phần đó là",
        options:["đầu kị nước và hai đuôi ưa nước.","đầu và đuôi đều ưa nước.","đầu ưa nước và hai đuôi kị nước.","đầu và đuôi đều kị nước."], answer:2,
        explain:"Phospholipid có đầu phosphate ưa nước và hai đuôi acid béo kị nước." },
      { id:"e2_i4", part:"I", num:4, topic:"B5-6", level:"TH", tag:"Bài 5", type:"mc",
        stem:"Tinh bột và cellulose đều được tạo từ glucose. Tuy nhiên, cellulose tạo các bó sợi bền ở thành tế bào thực vật. Mô tả nào giải thích phù hợp nhất?",
        options:[
          "Các phân tử cellulose tạo bó vì mỗi chuỗi được cấu tạo từ nhiều loại đường khác nhau.",
          "Các chuỗi cellulose phân nhánh dày, giúp chúng cuộn thành hạt dự trữ.",
          "Các chuỗi cellulose tách rời nhau nên dễ trượt và làm thành tế bào cứng hơn.",
          "Các chuỗi cellulose thẳng nằm song song và liên kết với nhau, tạo sợi chịu lực."
        ], answer:3,
        explain:"Các chuỗi cellulose thẳng nằm song song, liên kết hydrogen với nhau tạo nên các vi sợi chịu lực bền chắc." },
      { id:"e2_i5", part:"I", num:5, topic:"B7", level:"NB", tag:"Bài 7", type:"mc",
        stem:"Quan sát mô hình vi khuẩn điển hình có thành tế bào, một học sinh tìm vùng chứa DNA nhiễm sắc thể. Vùng này có đặc điểm nào?",
        options:["Được bao bọc bởi màng kép.","Nằm trong ti thể.","Không được bao bọc bởi màng nhân.","Chứa nhiều nhân con."], answer:2,
        explain:"Vùng nhân của tế bào nhân sơ chứa DNA nhiễm sắc thể nhưng không có màng nhân bao bọc." },
      { id:"e2_i6", part:"I", num:6, topic:"B7", level:"NB", tag:"Bài 7", type:"mc",
        stem:"Một nhà nghiên cứu khảo sát lớp thành của vi khuẩn điển hình. Chất đặc trưng cấu tạo thành tế bào vi khuẩn là",
        options:["cellulose.","peptidoglycan.","glycogen.","tinh bột."], answer:1,
        explain:"Thành tế bào vi khuẩn điển hình có chất đặc trưng là peptidoglycan." },
      { id:"e2_i7", part:"I", num:7, topic:"B8-9", level:"VD", tag:"Bài 9", type:"mc",
        stem:"Ở vật kính 10×, học sinh đã nhìn rõ một cụm tế bào trên tiêu bản biểu bì hành. Sau khi chuyển sang 40×, cụm đó biến mất. Nhật kí cho thấy cụm nằm sát rìa thị trường ở 10×. Thao tác nào phù hợp nhất để tìm lại đúng cụm?",
        options:[
          "Giữ 40× và chỉ tăng ánh sáng.",
          "Quay về 10×, đưa cụm vào giữa rồi chuyển lại 40×.",
          "Giữ nguyên vị trí lam kính và chuyển tiếp sang vật kính lớn hơn.",
          "Làm lại tiêu bản và giữ nguyên cách chọn vùng quan sát."
        ], answer:1,
        explain:"Cần quay về vật kính nhỏ 10× (thị trường rộng), đưa cụm tế bào vào chính giữa rồi mới chuyển sang 40×." },
      { id:"e2_i8", part:"I", num:8, topic:"B8-9", level:"VD", tag:"Bài 9", type:"mc",
        stem:"Ở tiêu bản biểu bì hành đã nhuộm, một vùng cho thấy đường viền tế bào giao nhau và nhiều nhân chồng lấp; vùng khác cùng tiêu bản cho hình rõ. Nhóm cần chọn thao tác nào để quan sát nhân trong các tế bào tách biệt?",
        options:[
          "Giữ nguyên vùng chồng lấp và tăng ánh sáng.",
          "Tăng độ phóng đại tại vùng chồng lấp.",
          "Nhuộm lại toàn bộ mẫu trước khi thử vùng khác.",
          "Chuyển sang vùng mẫu chỉ có một lớp tế bào rồi lấy nét."
        ], answer:3,
        explain:"Chuyển sang vùng mỏng chỉ có một lớp tế bào để tránh chồng lấp, giúp quan sát riêng từng nhân." },
      { id:"e2_i9", part:"I", num:9, topic:"B12", level:"NB", tag:"Bài 12", type:"mc",
        stem:"Tế bào A tiết một phân tử. Phân tử này đến tế bào B và làm B thay đổi hoạt động. Quá trình đó là ví dụ của hiện tượng nào?",
        options:["Phân chia tế bào.","Truyền tin giữa các tế bào.","Thực bào.","Hô hấp tế bào."], answer:1,
        explain:"Tế bào phát gửi phân tử tín hiệu làm tế bào đích thay đổi hoạt động là truyền tin giữa các tế bào." },
      { id:"e2_i10", part:"I", num:10, topic:"B12", level:"NB", tag:"Bài 12", type:"mc",
        stem:"Sơ đồ thể hiện ba sự kiện xảy ra tại một tế bào đích. Sự kiện ở ô cuối thuộc giai đoạn nào?",
        context: SVGS.signaling3Steps,
        options:["Tiếp nhận tín hiệu.","Truyền tin nội bào.","Đáp ứng của tế bào.","Phát tín hiệu từ tế bào gửi."], answer:2,
        explain:"Ô cuối (Tế bào tăng tổng hợp protein X) thuộc giai đoạn Đáp ứng của tế bào." },
      { id:"e2_i11", part:"I", num:11, topic:"B13", level:"NB", tag:"Bài 13", type:"mc",
        stem:"Trong một sơ đồ chuyển hóa, chất X được tạo thành từ ADP và phosphate vô cơ khi có năng lượng cung cấp. Chất X là",
        options:["ATP.","glucose.","DNA.","tinh bột."], answer:0,
        explain:"ADP + Pᵢ + Năng lượng → ATP." },
      { id:"e2_i12", part:"I", num:12, topic:"B13", level:"TH", tag:"Bài 13", type:"mc",
        stem:"Trong một phép khảo sát, nhóm giữ cố định lượng enzyme, nhiệt độ và pH. Tốc độ phản ứng tăng khi thêm cơ chất ở nồng độ thấp, nhưng gần như không tăng thêm ở nồng độ cao. Giải thích nào phù hợp nhất?",
        options:[
          "Cơ chất bị dùng hết ngay khi nồng độ tăng.",
          "Lượng enzyme tự tăng thêm khi nồng độ cơ chất tăng.",
          "Mỗi phân tử enzyme chỉ xúc tác được một lần.",
          "Phần lớn trung tâm hoạt động đã có cơ chất chiếm giữ."
        ], answer:3,
        explain:"Khi nồng độ cơ chất cao, phần lớn các trung tâm hoạt động của enzyme đã bão hòa cơ chất." },

      { id:"e2_ii1", part:"II", num:13, topic:"B8-9", level:"NB/TH/VD", tag:"Đúng / Sai 1", type:"tf",
        stem:"Một nhóm quan sát các vùng của tiêu bản biểu bì hành ở cùng vật kính 40× (bảng bên dưới).",
        context:`<div class="table-wrap"><table><thead><tr><th>Vùng</th><th>Lớp tế bào</th><th>Quan sát dưới kính</th></tr></thead><tbody>
          <tr><td>X</td><td>Một lớp, có nhuộm</td><td>Các ô tương đối vuông vức. Trong nhiều ô có một thể bắt màu đậm.</td></tr>
          <tr><td>Y</td><td>Nhiều lớp, có nhuộm</td><td>Đường viền giao nhau. Các thể bắt màu đậm khó quy về từng ô.</td></tr>
          <tr><td>Z</td><td>Một lớp, chưa nhuộm</td><td>Đường viền rõ. Thể bên trong khó phân biệt với phần còn lại.</td></tr>
          </tbody></table></div>`,
        statements:[
          { id:"a", level:"NB", text:"Nhân của tế bào biểu bì hành được bao bọc bởi màng kép.", ans:true, exp:"Đúng. Tế bào nhân thực có nhân được bao bọc bởi màng kép." },
          { id:"b", level:"TH", text:"Hình dạng tương đối ổn định của các ô ở vùng X phù hợp với vai trò nâng đỡ của thành tế bào giàu cellulose.", ans:true, exp:"Đúng. Thành cellulose giúp nâng đỡ và ổn định hình dạng tế bào thực vật." },
          { id:"c", level:"VD", text:"Để vẽ từng tế bào và đặt chú thích vị trí nhân, vùng Y cho bằng chứng rõ hơn vùng X vì có nhiều lớp tế bào.", ans:false, exp:"Sai. Vùng X một lớp không bị chồng lấp nên dễ quy nhân về từng tế bào hơn vùng Y." },
          { id:"d", level:"VD", text:"Khi kiểm tra vai trò của thuốc nhuộm, nên đối chiếu vùng Y với vùng Z vì hai vùng này chỉ khác nhau ở việc nhuộm mẫu.", ans:false, exp:"Sai. Y và Z còn khác nhau về số lớp tế bào. Phải đối chiếu X với Z để cùng giữ một lớp tế bào." }
        ]
      },
      { id:"e2_ii2", part:"II", num:14, topic:"B10-11", level:"NB/TH/VD", tag:"Đúng / Sai 2", type:"tf",
        stem:"Trong một nghiên cứu trên biểu bì hành, nhóm theo dõi hình dạng màng sinh chất. Hình dưới thể hiện ba mốc của quá trình xử lí bằng NaCl 0,5 mol/L và sau khi chuyển sang môi trường phục hồi.",
        context: SVGS.plasmolysisDe2,
        statements:[
          { id:"a", level:"NB", text:"Thẩm thấu là sự di chuyển của nước qua màng có tính thấm chọn lọc.", ans:true, exp:"Đúng. Đây là biểu hiện vận chuyển thụ động của nước." },
          { id:"b", level:"TH", text:"Từ A đến B, nước đi ra khỏi tế bào. Đó là vận chuyển chủ động vì tế bào phải dùng ATP để bơm nước ra.", ans:false, exp:"Sai. Nước đi ra do thẩm thấu trong môi trường ưu trương, không tiêu tốn ATP." },
          { id:"c", level:"VD", text:"Để kiểm tra việc đổi môi trường làm tế bào phục hồi, nên theo dõi cùng một vùng từ B đến C và giữ một mẫu đối chứng tiếp tục ở trong dung dịch NaCl.", ans:true, exp:"Đúng. Giúp tách riêng ảnh hưởng của việc đổi môi trường." },
          { id:"d", level:"VD", text:"Hình C đủ để kết luận rằng mọi tế bào trong mẫu đã phục hồi hoàn toàn.", ans:false, exp:"Sai. Hình chỉ minh họa một tế bào ở vùng quan sát, chưa đủ căn cứ kết luận cho mọi tế bào trong mẫu." }
        ]
      },

      { id:"e2_iii1", part:"III", num:15, topic:"B5-6", level:"TH", tag:"Bài 5", type:"sa",
        stem:"X và Y đều chỉ gồm các đơn phân glucose (xem bảng).\nXét các nhận định: (1) X phù hợp với vai trò chịu lực của thành tế bào. (2) Y phù hợp với vai trò dự trữ carbohydrate có thể được huy động nhờ enzyme. (3) Amylase phải cắt được X và Y như nhau vì cả hai cùng gồm glucose.\nCó bao nhiêu nhận định đúng?",
        context:`<div class="table-wrap"><table><thead><tr><th>Mẫu</th><th>Đặc điểm cấu trúc</th></tr></thead><tbody>
          <tr><td>X</td><td>Các chuỗi thẳng, nằm song song và liên kết thành bó sợi.</td></tr>
          <tr><td>Y</td><td>Gồm các chuỗi có kiểu liên kết mà amylase có thể cắt.</td></tr></tbody></table></div>`,
        answer:"2",
        explain:"Đáp án: 2. Chỉ (1) và (2) đúng. Cùng gồm glucose nhưng khác kiểu liên kết hóa học nên amylase không cắt được cellulose (X)." },
      { id:"e2_iii2", part:"III", num:16, topic:"B5-6", level:"TH", tag:"Bài 5", type:"sa",
        stem:"So sánh hemoglobin A với hemoglobin S: ở cùng vị trí trên chuỗi β, hemoglobin A có glutamate còn hemoglobin S có valine. Trong điều kiện ít oxygen, hemoglobin S dễ kết thành sợi làm hồng cầu biến dạng.\nXét các nhận định: (1) Hai protein khác nhau ở trình tự amino acid. (2) Việc thay một amino acid có thể làm thay đổi cách các phân tử protein tương tác. (3) Hiện tượng kết sợi chỉ do chuỗi β của hemoglobin S có thêm một amino acid.\nCó bao nhiêu nhận định đúng?",
        answer:"2",
        explain:"Đáp án: 2. (1) và (2) đúng. (3) sai vì đây là sự thay thế 1 amino acid, không phải thêm amino acid." },
      { id:"e2_iii3", part:"III", num:17, topic:"B5-6", level:"VD", tag:"Bài 5", type:"sa",
        stem:"100 g phần ăn được của trứng luộc và đậu lăng luộc lần lượt chứa 12,58 g và 9,02 g protein.\nDựa vào khối lượng từng thành phần ở bảng dưới, xếp các khẩu phần theo lượng protein từ thấp đến cao. Viết liền các mã theo thứ tự đó (VD: 312).",
        context:`<div class="table-wrap"><table><thead><tr><th>Mã khẩu phần</th><th>Trứng luộc (g)</th><th>Đậu lăng luộc (g)</th></tr></thead><tbody>
          <tr><td>1</td><td>50</td><td>40</td></tr>
          <tr><td>2</td><td>0</td><td>100</td></tr>
          <tr><td>3</td><td>100</td><td>0</td></tr></tbody></table></div>`,
        answer:"213",
        explain:"Đáp án: 213. Mẫu 2: 9,02 g; Mẫu 1: 0,5×12,58 + 0,4×9,02 = 9,898 g; Mẫu 3: 12,58 g → Thứ tự thấp đến cao: 2, 1, 3." },
      { id:"e2_iii4", part:"III", num:18, topic:"B5-6", level:"VD", tag:"Bài 5", type:"sa",
        stem:"Phòng học thực hành đọc dấu vân tay DNA tại ba vị trí STR. Ở mỗi vị trí, con nhận một allele từ mẹ và một allele từ cha. Trong bốn mẫu (1–4), có bao nhiêu mẫu chưa bị loại trừ khi đối chiếu đồng thời cả ba vị trí?",
        context:`<div class="table-wrap"><table><thead><tr><th>Mẫu</th><th>STR A</th><th>STR B</th><th>STR C</th></tr></thead><tbody>
          <tr><td><strong>Mẹ</strong></td><td>8, 10</td><td>11, 13</td><td>14, 16</td></tr>
          <tr><td><strong>Con</strong></td><td>8, 12</td><td>13, 15</td><td>16, 17</td></tr>
          <tr><td>Mẫu 1</td><td>9, 12</td><td>12, 15</td><td>14, 17</td></tr>
          <tr><td>Mẫu 2</td><td>10, 12</td><td>13, 14</td><td>17, 18</td></tr>
          <tr><td>Mẫu 3</td><td>12, 13</td><td>11, 15</td><td>15, 17</td></tr>
          <tr><td>Mẫu 4</td><td>8, 10</td><td>10, 15</td><td>14, 17</td></tr></tbody></table></div>`,
        answer:"2",
        explain:"Đáp án: 2. Từ mẹ và con suy ra allele cần có từ cha: STR A = 12; STR B = 15; STR C = 17. Mẫu 1 và Mẫu 3 thỏa đồng thời cả 3 vị trí." },
      { id:"e2_iii5", part:"III", num:19, topic:"B13", level:"NB", tag:"Bài 13", type:"sa",
        stem:"Mô hình biểu thị hai chiều chuyển hóa: (1) ADP + phosphate vô cơ → ATP và (2) ATP + H₂O → ADP + phosphate vô cơ. Ghi mã của chiều chuyển hóa cung cấp năng lượng cho hoạt động tế bào.",
        answer:"2",
        explain:"Đáp án: 2. Thủy phân ATP thành ADP và phosphate vô cơ giải phóng năng lượng tự do cho tế bào sử dụng." },
      { id:"e2_iii6", part:"III", num:20, topic:"B13", level:"NB", tag:"Bài 13", type:"sa",
        stem:"Trong mô hình E + S ⇄ ES → E + P, ba trạng thái được đánh mã: (1) E và S đứng riêng, (2) E liên kết với S, (3) E và P đứng riêng. Ghi mã trạng thái biểu thị phức hợp enzyme – cơ chất.",
        answer:"2",
        explain:"Đáp án: 2. ES là trạng thái enzyme liên kết với cơ chất." },
      { id:"e2_iii7", part:"III", num:21, topic:"B13", level:"TH", tag:"Bài 13", type:"sa",
        stem:"Xét ba quá trình trong tế bào: (1) tế bào lá dùng ánh sáng để tổng hợp chất hữu cơ, (2) sợi cơ co ngắn nhờ năng lượng từ ATP, (3) tế bào tích lũy năng lượng khi tổng hợp ATP từ ADP và phosphate. Có bao nhiêu quá trình mà đầu ra được nêu là năng lượng tích lũy dưới dạng hóa năng?",
        answer:"2",
        explain:"Đáp án: 2. Quá trình (1) tích lũy hóa năng trong chất hữu cơ và (3) trong ATP; (2) biểu hiện cơ năng." },
      { id:"e2_iii8", part:"III", num:22, topic:"B13", level:"TH", tag:"Bài 13", type:"sa",
        stem:"Biểu đồ cho biết tốc độ thủy phân cùng một cơ chất của pepsin 3b ở người tại sáu mức pH (lượng enzyme và cơ chất cố định). Có bao nhiêu mức pH vừa có tốc độ cao hơn ở pH 5,0, vừa đạt ít nhất 65% tốc độ lớn nhất trong biểu đồ?",
        context: SVGS.pepsinBarGraph,
        answer:"3",
        explain:"Đáp án: 3. Tốc độ cao nhất = 18,5 → 65% × 18,5 = 12,025. Các mức vừa > 7,5 (ở pH 5,0) vừa ≥ 12,025 là pH 1,5 (14,5), pH 2,0 (18,5) và pH 3,0 (13,0)." },

      { id:"e2_iv1", part:"IV", num:23, topic:"B7", level:"NB", tag:"Tự luận • Câu 1", type:"es",
        stem:"Xét một vi khuẩn điển hình có thành tế bào, vùng nhân, lông bám và roi.\na) Nêu thành phần đặc trưng và chức năng của thành tế bào vi khuẩn.\nb) Mô tả vùng nhân. Nêu chức năng của lông bám và roi.",
        rubric:[
          { pts:0.25, text:"Thành tế bào đa số vi khuẩn chứa thành phần đặc trưng là peptidoglycan." },
          { pts:0.25, text:"Chức năng thành tế bào: duy trì hình dạng, bảo vệ tế bào (hạn chế vỡ khi nước đi vào)." },
          { pts:0.25, text:"Vùng nhân chứa DNA nhiễm sắc thể (thường dạng vòng) và chưa có màng nhân bao bọc." },
          { pts:0.25, text:"Lông bám hỗ trợ bám dính vào bề mặt/tế bào chủ; roi hỗ trợ vi khuẩn di chuyển." }
        ],
        explain:"Trình bày rõ ràng thành phần peptidoglycan và chức năng của từng cấu trúc."
      },
      { id:"e2_iv2", part:"IV", num:24, topic:"B8-9", level:"TH", tag:"Tự luận • Câu 2", type:"es",
        stem:"Mẫu X có nhân, thành cellulose, không bào trung tâm lớn và lục lạp. Mẫu Y có nhân và ti thể, không có thành tế bào và lục lạp. Một mẫu là tế bào mô lá, mẫu kia là tế bào động vật.\na) Xác định mẫu nào là tế bào mô lá và mẫu nào là tế bào động vật, kèm căn cứ từ cấu tạo.\nb) Giải thích vai trò của thành cellulose và lục lạp đối với tế bào mô lá.",
        rubric:[
          { pts:0.25, text:"X là tế bào mô lá vì có thành cellulose, không bào trung tâm lớn và lục lạp." },
          { pts:0.25, text:"Y là tế bào động vật vì không có thành tế bào và lục lạp (có nhân và ti thể)." },
          { pts:0.25, text:"Thành cellulose có các vi sợi bền giúp nâng đỡ hoặc giữ hình dạng tế bào." },
          { pts:0.25, text:"Lục lạp thu nhận ánh sáng và thực hiện quang hợp tổng hợp chất hữu cơ." }
        ],
        explain:"Phân biệt rõ đặc trưng tế bào thực vật và giải thích chức năng từng bào quan."
      },
      { id:"e2_iv3", part:"IV", num:25, topic:"B10-11", level:"VD", tag:"Tự luận • Câu 3", type:"es",
        stem:"Hai miếng củ dền giống nhau được rửa sạch màu ở bề mặt. Một miếng giữ ở nhiệt độ phòng, một miếng xử lí nhiệt. Khi cả hai nguội về cùng nhiệt độ, đặt từng miếng vào cốc nước như nhau. Sau cùng thời gian, nước ở cốc chứa miếng đã xử lí nhiệt đỏ đậm hơn.\na) Xác định mẫu đối chứng. Nêu một điều kiện cần giữ giống nhau để so sánh.\nb) Dựa vào màu nước, giải thích tác động có thể có của nhiệt lên các màng giữ sắc tố bên trong tế bào.",
        rubric:[
          { pts:0.25, text:"Mẫu đối chứng là miếng củ dền giữ ở nhiệt độ phòng (không xử lí nhiệt)." },
          { pts:0.25, text:"Một điều kiện hợp lí giữ giống nhau: kích thước/khối lượng mẫu, thể tích nước, hoặc thời gian ngâm." },
          { pts:0.25, text:"Cốc đỏ đậm hơn chứng tỏ sắc tố từ trong tế bào thoát ra nước nhiều hơn." },
          { pts:0.25, text:"Nhiệt độ cao làm biến tính protein màng, tổn thương màng không bào và màng sinh chất → giảm khả năng giữ sắc tố (mất tính thấm chọn lọc)." }
        ],
        explain:"Chú ý giải thích cơ chế biến tính protein và phá vỡ màng sinh chất / màng không bào."
      }
    ]
  }
];

// Unified question index (Practice + Mock Exams) so Sổ tay Câu sai covers EVERYTHING

const REVIEW_60 = [
  {
    "id": "on60_mt26_mc1",
    "topic": "B5-6",
    "type": "mc",
    "level": "NB",
    "tag": "Vị trí I.1 · NT1",
    "stem": "Trong các thành phần của bữa ăn, nguồn nào cung cấp chủ yếu tinh bột?",
    "hints": [
      "Cây tích lũy chất gì trong củ để dùng khi nảy mầm?",
      "Hãy xếp từng món vào nhóm giàu carbohydrate, lipid hoặc protein."
    ],
    "options": [
      "Dầu lạc",
      "Lòng trắng trứng",
      "Khoai lang luộc",
      "Nước lọc"
    ],
    "answer": 2,
    "explain": "Khoai lang tích lũy tinh bột trong củ. Dầu lạc giàu lipid, lòng trắng trứng giàu protein.",
    "reviewNumber": 1
  },
  {
    "id": "on60_e1_i1",
    "part": "I",
    "num": 1,
    "topic": "B5-6",
    "level": "NB",
    "tag": "Vị trí I.1 · NT1",
    "type": "mc",
    "stem": "Thực phẩm nào sau đây thường cung cấp nhiều lipid?",
    "options": [
      "Gạo trắng.",
      "Dầu mè.",
      "Lòng trắng trứng.",
      "Rau cải."
    ],
    "answer": 1,
    "explain": "Dầu mè chủ yếu chứa lipid (triglyceride). Gạo trắng giàu tinh bột, lòng trắng trứng giàu protein.",
    "reviewNumber": 2
  },
  {
    "id": "on60_mt26_mc2",
    "topic": "B5-6",
    "type": "mc",
    "level": "NB",
    "tag": "Vị trí I.2 · NT2",
    "stem": "Cặp phân tử và đơn phân nào được ghép đúng?",
    "hints": [
      "Khi một chuỗi dài bị thủy phân hoàn toàn, đơn vị nào được giải phóng?",
      "Thử ghép riêng từng đơn phân với nhóm protein, carbohydrate hoặc nucleic acid."
    ],
    "options": [
      "Protein – amino acid",
      "RNA – glucose",
      "Tinh bột – nucleotide",
      "DNA – acid béo"
    ],
    "answer": 0,
    "explain": "Protein gồm các amino acid nối bằng liên kết peptide. Đơn phân của RNA và DNA là nucleotide, còn tinh bột được tạo từ glucose.",
    "reviewNumber": 3
  },
  {
    "id": "on60_p_b5_1",
    "topic": "B5-6",
    "type": "mc",
    "level": "NB",
    "tag": "Vị trí I.2 · NT2",
    "stem": "Một phân tử mỡ (triglyceride) gồm các thành phần nào?",
    "options": [
      "Một glycerol và một acid béo.",
      "Một glycerol và hai acid béo.",
      "Một glycerol và ba acid béo.",
      "Ba glycerol và một acid béo."
    ],
    "answer": 2,
    "hint": "Tiền tố 'tri-' nghĩa là ba.",
    "explain": "Triglyceride (mỡ, dầu) gồm 1 phân tử glycerol liên kết với 3 phân tử acid béo.",
    "reviewNumber": 4
  },
  {
    "id": "on60_p_b5_3",
    "topic": "B5-6",
    "type": "mc",
    "level": "NB",
    "tag": "Vị trí I.2 · NT2",
    "stem": "RNA thông tin (mRNA) của tế bào thường có cấu tạo nào?",
    "options": [
      "Hai chuỗi polynucleotide ngược chiều.",
      "Một chuỗi polynucleotide.",
      "Ba chuỗi polynucleotide.",
      "Hai chuỗi polynucleotide cùng chiều."
    ],
    "answer": 1,
    "hint": "Phân biệt số mạch của DNA (xoắn kép) và mRNA.",
    "explain": "mRNA có cấu trúc gồm một chuỗi polynucleotide dạng mạch thẳng, làm khuôn tổng hợp protein.",
    "reviewNumber": 5
  },
  {
    "id": "on60_e1_i2",
    "part": "I",
    "num": 2,
    "topic": "B5-6",
    "level": "NB",
    "tag": "Vị trí I.2 · NT2",
    "type": "mc",
    "stem": "Liên kết trực tiếp nối các amino acid trong một chuỗi polypeptide là liên kết nào?",
    "options": [
      "Hydrogen.",
      "Glycosidic.",
      "Phosphodiester.",
      "Peptide."
    ],
    "answer": 3,
    "explain": "Các amino acid trong mạch polypeptide liên kết với nhau bằng liên kết peptide.",
    "reviewNumber": 6
  },
  {
    "id": "on60_mt26_mc3",
    "topic": "B5-6",
    "type": "mc",
    "level": "NB",
    "tag": "Vị trí I.3 · NT2",
    "stem": "Phân tử nào mang amino acid đến ribosome trong quá trình tổng hợp protein?",
    "hints": [
      "Quá trình này cần khuôn, nơi lắp ráp và phân tử chở nguyên liệu. Câu hỏi nhắc đến vai trò nào?",
      "Tên các loại RNA gợi chức năng thông tin, vận chuyển hoặc cấu tạo ribosome."
    ],
    "options": [
      "DNA",
      "mRNA",
      "rRNA",
      "tRNA"
    ],
    "answer": 3,
    "explain": "RNA vận chuyển (tRNA) mang amino acid đến ribosome. mRNA cung cấp khuôn, còn rRNA là một thành phần của ribosome.",
    "reviewNumber": 7
  },
  {
    "id": "on60_p_b5_2",
    "topic": "B5-6",
    "type": "mc",
    "level": "NB",
    "tag": "Vị trí I.3 · NT2",
    "stem": "Phospholipid là thành phần cấu tạo chủ yếu của cấu trúc nào?",
    "options": [
      "Thành cellulose.",
      "Chất nhiễm sắc.",
      "Tiểu phần ribosome.",
      "Màng sinh chất."
    ],
    "answer": 3,
    "hint": "Phospholipid có đầu ưa nước và 2 đuôi kị nước tạo nên lớp kép.",
    "explain": "Phospholipid tạo thành lớp kép là khung cơ bản của màng sinh chất và màng các bào quan.",
    "reviewNumber": 8
  },
  {
    "id": "on60_p_b5_4",
    "topic": "B5-6",
    "type": "mc",
    "level": "NB",
    "tag": "Vị trí I.3 · NT2",
    "stem": "Loại carbohydrate nào dưới đây là nguồn năng lượng dự trữ chính ở động vật?",
    "options": [
      "Tinh bột.",
      "Cellulose.",
      "Glycogen.",
      "Chitin."
    ],
    "answer": 2,
    "hint": "Tinh bột dự trữ ở thực vật; cellulose cấu tạo thành tế bào thực vật.",
    "explain": "Glycogen là đường đa dự trữ năng lượng chủ yếu ở gan và cơ của động vật.",
    "reviewNumber": 9
  },
  {
    "id": "on60_e1_i3",
    "part": "I",
    "num": 3,
    "topic": "B5-6",
    "level": "NB",
    "tag": "Vị trí I.3 · NT2",
    "type": "mc",
    "stem": "Chức năng chính của DNA trong tế bào là gì?",
    "options": [
      "Lưu giữ và truyền đạt thông tin di truyền.",
      "Tạo lớp kép của màng sinh chất.",
      "Dự trữ năng lượng dưới dạng mỡ.",
      "Vận chuyển amino acid tới ribosome."
    ],
    "answer": 0,
    "explain": "DNA là vật chất lưu giữ, bảo quản và truyền đạt thông tin di truyền ở tế bào.",
    "reviewNumber": 10
  },
  {
    "id": "on60_mt26_mc4",
    "topic": "B5-6",
    "type": "mc",
    "level": "TH",
    "tag": "Vị trí I.4 · NT4",
    "stem": "Một giọt dầu có thể chảy, còn lớp phospholipid có thể tạo thành túi kín trong nước. Đặc điểm nào giải thích vì sao phospholipid tạo được lớp kép bao quanh một khoang nước?",
    "hints": [
      "Hãy hình dung có nước ở cả ngoài lẫn trong túi. Phần nào của lớp kép tiếp xúc với hai khoang đó?",
      "Thử vẽ hai hàng phospholipid và đánh dấu phần tiếp xúc với nước ở mỗi hàng."
    ],
    "options": [
      "Cả hai đầu của phân tử đều kị nước nên phân tử xếp thành hai hàng.",
      "Đầu phân cực tiếp xúc với nước ở hai phía, các đuôi kị nước hướng vào giữa lớp kép.",
      "Các đuôi acid béo quay về hai khoang nước để hòa tan trong nước.",
      "Các đầu phân cực quay vào giữa lớp kép để tránh nước."
    ],
    "answer": 1,
    "explain": "Phospholipid có đầu ưa nước và đuôi kị nước. Hai lớp xếp đuôi đối đuôi nên các đầu có thể tiếp xúc với nước ở cả mặt trong và mặt ngoài túi.",
    "reviewNumber": 11
  },
  {
    "id": "on60_p_b5_5",
    "topic": "B5-6",
    "type": "mc",
    "level": "TH",
    "tag": "Vị trí I.4 · NT4",
    "stem": "Vì sao gia nhiệt có thể làm protein (như enzyme) mất chức năng dù trình tự amino acid vẫn được giữ nguyên?",
    "options": [
      "Cấu hình không gian của protein đã thay đổi.",
      "Tất cả liên kết peptide bị thủy phân.",
      "Protein mất hết các amino acid trong chuỗi.",
      "Các amino acid chuyển thành nucleotide."
    ],
    "answer": 0,
    "hint": "Chức năng của protein phụ thuộc trực tiếp vào cấu trúc không gian 3 chiều.",
    "explain": "Nhiệt độ cao phá vỡ các liên kết yếu giữ cấu trúc bậc 2, 3, 4 làm biến đổi cấu hình không gian (biến tính) dù các liên kết peptide vẫn còn nguyên.",
    "reviewNumber": 12
  },
  {
    "id": "on60_p_b5_6",
    "topic": "B5-6",
    "type": "mc",
    "level": "TH",
    "tag": "Vị trí I.4 · NT4",
    "stem": "Tinh bột và cellulose đều được cấu tạo từ các đơn phân glucose, nhưng cellulose lại tạo thành bó sợi bền chắc nâng đỡ thành tế bào thực vật vì:",
    "options": [
      "Chuỗi cellulose phân nhánh dày cuộn thành hạt.",
      "Các chuỗi cellulose thẳng nằm song song và liên kết hydrogen với nhau thành bó vi sợi chịu lực.",
      "Mỗi chuỗi cellulose gồm nhiều loại đường khác nhau xen kẽ.",
      "Cellulose không có liên kết hóa học giữa các đơn phân."
    ],
    "answer": 1,
    "hint": "So sánh cấu trúc mạch thẳng không phân nhánh của cellulose với mạch phân nhánh của tinh bột.",
    "explain": "Các chuỗi cellulose thẳng không phân nhánh, xếp song song và liên kết hydrogen với nhau tạo thành các vi sợi cellulose rất bền.",
    "reviewNumber": 13
  },
  {
    "id": "on60_p_b7_1",
    "topic": "B7",
    "type": "mc",
    "level": "NB",
    "tag": "Vị trí I.5 · NT2",
    "stem": "Vùng nhân của vi khuẩn điển hình có đặc điểm nào?",
    "options": [
      "Có màng kép bao bọc.",
      "Chỉ chứa plasmid.",
      "Chứa DNA nhiễm sắc thể, thường dạng vòng và không có màng nhân.",
      "Là nơi tập trung các bào quan có màng."
    ],
    "answer": 2,
    "hint": "Tế bào nhân sơ chưa có nhân hoàn chỉnh.",
    "explain": "Vùng nhân tế bào nhân sơ chưa có màng nhân bao bọc, thường chứa 1 phân tử DNA xoắn kép dạng vòng.",
    "reviewNumber": 14
  },
  {
    "id": "on60_p_b7_2",
    "topic": "B7",
    "type": "mc",
    "level": "NB",
    "tag": "Vị trí I.5 · NT2",
    "stem": "Thành tế bào của đa số vi khuẩn có thành phần đặc trưng nào?",
    "options": [
      "Cellulose.",
      "Peptidoglycan.",
      "Chitin.",
      "Glycogen."
    ],
    "answer": 1,
    "hint": "Cellulose ở thực vật, chitin ở nấm.",
    "explain": "Thành tế bào đa số vi khuẩn cấu tạo từ peptidoglycan giúp bảo vệ và quy định hình dạng tế bào.",
    "reviewNumber": 15
  },
  {
    "id": "on60_e1_i5",
    "part": "I",
    "num": 5,
    "topic": "B7",
    "level": "NB",
    "tag": "Vị trí I.5 · NT2",
    "type": "mc",
    "stem": "Đặc điểm nào phân biệt vùng nhân ở vi khuẩn với nhân điển hình ở tế bào nhân thực?",
    "options": [
      "Vùng nhân có màng kép bao bọc.",
      "Vùng nhân không có màng bao bọc.",
      "Vùng nhân không chứa vật chất di truyền.",
      "Vùng nhân chứa các túi của bộ máy Golgi."
    ],
    "answer": 1,
    "explain": "Vùng nhân của vi khuẩn chứa DNA nhưng không có màng nhân bao bọc.",
    "reviewNumber": 16
  },
  {
    "id": "on60_mt26_mc5",
    "topic": "B7",
    "type": "mc",
    "level": "NB",
    "tag": "Vị trí I.6 · NT2",
    "stem": "Ở vi khuẩn điển hình, cấu trúc nào trực tiếp kiểm soát các chất đi vào và ra khỏi tế bào?",
    "hints": [
      "Hãy đi từ ngoài vào trong và tìm ranh giới của tế bào chất.",
      "Phân biệt lớp nâng đỡ tế bào với lớp có tính thấm chọn lọc."
    ],
    "options": [
      "Vỏ nhầy",
      "Màng sinh chất",
      "Vùng nhân",
      "Roi"
    ],
    "answer": 1,
    "explain": "Màng sinh chất có tính thấm chọn lọc và điều hòa trao đổi chất giữa tế bào với môi trường.",
    "reviewNumber": 17
  },
  {
    "id": "on60_mt26_mc6",
    "topic": "B7",
    "type": "mc",
    "level": "NB",
    "tag": "Vị trí I.6 · NT2",
    "stem": "Ở vi khuẩn có cả roi và lông bám, chức năng điển hình của hai cấu trúc này lần lượt là gì?",
    "hints": [
      "Một tế bào cần đổi vị trí, một tế bào cần giữ vị trí trên bề mặt. Chúng dùng cấu trúc nào?",
      "Đọc lại thứ tự hai cấu trúc trong câu hỏi trước khi chọn."
    ],
    "options": [
      "Bám vào bề mặt và vận động",
      "Tổng hợp protein và vận động",
      "Vận động và bám vào bề mặt",
      "Vận động và lưu giữ DNA"
    ],
    "answer": 2,
    "explain": "Roi giúp vi khuẩn di chuyển. Lông bám giúp tế bào bám vào bề mặt.",
    "reviewNumber": 18
  },
  {
    "id": "on60_p_b7_4",
    "topic": "B7",
    "type": "mc",
    "level": "NB",
    "tag": "Vị trí I.6 · NT2",
    "stem": "Bào quan duy nhất có mặt trong tế bào chất của tế bào nhân sơ là gì?",
    "options": [
      "Ti thể.",
      "Bộ máy Golgi.",
      "Ribosome (70S).",
      "Lục lạp."
    ],
    "answer": 2,
    "hint": "Bào quan không có màng bao bọc, làm nhiệm vụ tổng hợp protein.",
    "explain": "Tế bào nhân sơ không có bào quan có màng, chỉ có ribosome 70S tổng hợp protein.",
    "reviewNumber": 19
  },
  {
    "id": "on60_p_b7_5",
    "topic": "B7",
    "type": "mc",
    "level": "NB",
    "tag": "Vị trí I.6 · NT2",
    "stem": "Nhiều vi khuẩn gây bệnh ở người có thêm cấu trúc nào bên ngoài thành tế bào giúp bám dính và hạn chế bị bạch cầu tiêu diệt?",
    "options": [
      "Plasmid.",
      "Vỏ nhầy.",
      "Vùng nhân.",
      "Lục lạp."
    ],
    "answer": 1,
    "hint": "Cấu trúc ngoài cùng có bản chất polysaccharide.",
    "explain": "Vỏ nhầy giúp bảo vệ vi khuẩn khỏi bị các tế bào bạch cầu tiêu diệt và hỗ trợ bám dính.",
    "reviewNumber": 20
  },
  {
    "id": "on60_mt26_mc8",
    "topic": "B8-9",
    "type": "mc",
    "level": "VD",
    "tag": "Vị trí I.7 · TH4",
    "stem": "Khi quan sát một tiêu bản vi khuẩn đã cố định và nhuộm sẵn, Mai thấy nhiều chấm ở giữa trường nhìn. Mai dịch lam sang phải: nhóm chấm X di chuyển so với tâm trường nhìn, chấm Y vẫn ở tâm. Mai nên chọn cách nào để ghi nhận hình dạng vi khuẩn?",
    "hints": [
      "Khi dịch lam, ảnh của vật nằm trên lam sẽ thay đổi thế nào so với tâm trường nhìn?",
      "Ngoài chuyển động cùng mẫu, việc gặp lại hình dạng đó ở các vùng khác giúp kiểm tra điều gì?"
    ],
    "options": [
      "Theo dõi X ở vài vùng mỏng, đối chiếu các hình lặp lại rồi mới vẽ.",
      "Vẽ Y vì vật thể ở tâm luôn thuộc mẫu.",
      "Vẽ tất cả các chấm như cùng một loại tế bào.",
      "Chỉ tăng ánh sáng đến tối đa rồi dùng Y làm mẫu."
    ],
    "answer": 0,
    "explain": "X thay đổi vị trí theo mẫu nên đáng để kiểm tra tiếp. Đối chiếu hình dạng ở nhiều vùng mỏng giúp giảm khả năng vẽ nhầm cặn. Chấm Y đứng yên có thể thuộc hệ quang học.",
    "reviewNumber": 21
  },
  {
    "id": "on60_p_b8_2",
    "topic": "B8-9",
    "type": "mc",
    "level": "VD",
    "tag": "Vị trí I.7 · TH4",
    "stem": "Ở vật kính nhỏ (10×), cụm tế bào cần xem nằm sát rìa thị trường. Trước khi chuyển sang vật kính lớn (40×), nên làm gì?",
    "options": [
      "Đưa cụm tế bào về chính giữa thị trường.",
      "Tăng độ dày của tiêu bản.",
      "Đổi vật kính ngay rồi tìm lại mẫu.",
      "Dời lam để cụm tế bào ra khỏi thị trường."
    ],
    "answer": 0,
    "hint": "Vật kính 40× có thị trường hẹp hơn nhiều so với 10×.",
    "explain": "Đưa cụm tế bào về chính giữa thị trường ở vật kính 10× giúp giữ mẫu nằm trong vùng quan sát hẹp hơn của vật kính 40×.",
    "reviewNumber": 22
  },
  {
    "id": "on60_mt26_mc7",
    "topic": "B8-9",
    "type": "mc",
    "level": "VD",
    "tag": "Vị trí I.8 · TH4",
    "stem": "Trên tiêu bản biểu bì hành, một vòng tròn viền đậm che một phần dãy tế bào. Khi chạm nhẹ vào lamen, vòng tròn trượt đi còn dãy tế bào vẫn ở chỗ cũ. Khi làm tiêu bản kế tiếp, em nên làm gì để hạn chế hiện tượng này?",
    "hints": [
      "Vật thể nào trong giọt nước có thể trượt độc lập với mô?",
      "Hình dung đường thoát của không khí khi lamen chạm giọt nước từ một cạnh."
    ],
    "options": [
      "Dùng nhiều thuốc nhuộm hơn để làm nhạt viền tròn.",
      "Chọn vật kính lớn ngay từ đầu.",
      "Gấp mảnh biểu bì để cố định vật thể.",
      "Đặt nghiêng lamen, để một cạnh chạm giọt nước rồi hạ từ từ."
    ],
    "answer": 3,
    "explain": "Dấu hiệu phù hợp với bọt khí. Hạ lamen từ một cạnh giúp nước lan dần và đẩy khí ra ngoài.",
    "reviewNumber": 23
  },
  {
    "id": "on60_p_b8_1",
    "topic": "B8-9",
    "type": "mc",
    "level": "VD",
    "tag": "Vị trí I.8 · TH4",
    "stem": "Một tiêu bản biểu bì hành có thành tế bào rõ nhưng nhân khó phân biệt với bào tương. Để quan sát nhân rõ hơn, nên làm gì?",
    "options": [
      "Tăng độ dày của mẫu.",
      "Chọn chỗ có nhiều bọt khí.",
      "Đặt thêm một lớp biểu bì lên mẫu.",
      "Dùng thuốc nhuộm thích hợp (như xanh methylene) theo hướng dẫn."
    ],
    "answer": 3,
    "hint": "Nhân thường trong suốt nên cần tăng độ tương phản màu sắc.",
    "explain": "Nhuộm bằng thuốc nhuộm thích hợp (xanh methylene) giúp nhân bắt màu đậm hơn bào tương nên dễ quan sát.",
    "reviewNumber": 24
  },
  {
    "id": "on60_e2_i8",
    "part": "I",
    "num": 8,
    "topic": "B8-9",
    "level": "VD",
    "tag": "Vị trí I.8 · TH4",
    "type": "mc",
    "stem": "Ở tiêu bản biểu bì hành đã nhuộm, một vùng cho thấy đường viền tế bào giao nhau và nhiều nhân chồng lấp; vùng khác cùng tiêu bản cho hình rõ. Nhóm cần chọn thao tác nào để quan sát nhân trong các tế bào tách biệt?",
    "options": [
      "Giữ nguyên vùng chồng lấp và tăng ánh sáng.",
      "Tăng độ phóng đại tại vùng chồng lấp.",
      "Nhuộm lại toàn bộ mẫu trước khi thử vùng khác.",
      "Chuyển sang vùng mẫu chỉ có một lớp tế bào rồi lấy nét."
    ],
    "answer": 3,
    "explain": "Chuyển sang vùng mỏng chỉ có một lớp tế bào để tránh chồng lấp, giúp quan sát riêng từng nhân.",
    "reviewNumber": 25
  },
  {
    "id": "on60_mt26_mc9",
    "topic": "B12",
    "type": "mc",
    "level": "NB",
    "tag": "Vị trí I.9 · NT1",
    "stem": "Sự kiện nào mô tả việc trao đổi thông tin giữa hai tế bào?",
    "hints": [
      "Một quá trình trao đổi thông tin cần bên phát và bên nhận. Em tìm được cả hai ở phương án nào?",
      "Tìm dấu hiệu cho thấy tế bào nhận đã đáp ứng tín hiệu."
    ],
    "options": [
      "Nước đi vào tế bào qua màng.",
      "Một giọt dầu chia thành các giọt nhỏ.",
      "Một tế bào tiết tín hiệu làm tế bào có thụ thể phù hợp thay đổi hoạt động.",
      "Tinh bột trong hạt bị thủy phân khi nảy mầm."
    ],
    "answer": 2,
    "explain": "Một tế bào phát tín hiệu, tế bào đích tiếp nhận và có thể thay đổi hoạt động. Ba sự kiện này thể hiện sự truyền thông tin giữa tế bào.",
    "reviewNumber": 26
  },
  {
    "id": "on60_p_b12_1",
    "topic": "B12",
    "type": "mc",
    "level": "NB",
    "tag": "Vị trí I.9 · NT1",
    "stem": "Thông tin giữa các tế bào được định nghĩa chính xác là gì?",
    "options": [
      "Quá trình nhân đôi DNA trong nhân tế bào.",
      "Sự truyền tín hiệu từ tế bào này sang tế bào khác thông qua các phân tử tín hiệu để tạo ra đáp ứng nhất định.",
      "Quá trình phân giải glucose thành CO₂ và nước trong ti thể.",
      "Sự di chuyển ngẫu nhiên của nước qua màng sinh chất."
    ],
    "answer": 1,
    "hint": "Chú ý hai yếu tố: phân tử tín hiệu từ tế bào phát và đáp ứng ở tế bào đích.",
    "explain": "Thông tin giữa các tế bào là sự truyền tín hiệu từ tế bào này sang tế bào khác qua phân tử tín hiệu để tạo đáp ứng.",
    "reviewNumber": 27
  },
  {
    "id": "on60_p_b12_2",
    "topic": "B12",
    "type": "mc",
    "level": "NB",
    "tag": "Vị trí I.9 · NT1",
    "stem": "Yếu tố nào giúp một tế bào đích tiếp nhận được phân tử tín hiệu X?",
    "options": [
      "Tế bào có nhiều ti thể.",
      "Tế bào đang ở trạng thái phân chia.",
      "Tế bào có thụ thể phù hợp với X.",
      "Tế bào có kích thước lớn."
    ],
    "answer": 2,
    "hint": "Liên hệ sự khớp đặc hiệu giữa phân tử tín hiệu và thụ thể.",
    "explain": "Tín hiệu chỉ được tiếp nhận khi tế bào đích có thụ thể (bản chất protein) có cấu hình không gian phù hợp với phân tử tín hiệu.",
    "reviewNumber": 28
  },
  {
    "id": "on60_mt26_mc10",
    "topic": "B12",
    "type": "mc",
    "level": "NB",
    "tag": "Vị trí I.10 · NT2",
    "stem": "Trong sơ đồ “Tín hiệu gắn thụ thể → một chuỗi protein trong tế bào lần lượt được hoạt hóa → tế bào tiết sản phẩm”, ô giữa thuộc giai đoạn nào?",
    "hints": [
      "Đặt ngón tay vào sự kiện diễn ra ngay sau khi thụ thể gắn tín hiệu.",
      "Sự kiện đó chuyển tiếp tín hiệu hay đã tạo ra thay đổi cuối cùng?"
    ],
    "options": [
      "Tiếp nhận",
      "Truyền tin nội bào",
      "Đáp ứng",
      "Phát tín hiệu ra môi trường"
    ],
    "answer": 1,
    "explain": "Sự hoạt hóa nối tiếp của các protein chuyển tín hiệu từ thụ thể đến bộ phận tạo đáp ứng. Đó là giai đoạn truyền tin nội bào.",
    "reviewNumber": 29
  },
  {
    "id": "on60_p_b12_3",
    "topic": "B12",
    "type": "mc",
    "level": "NB",
    "tag": "Vị trí I.10 · NT2",
    "stem": "Quá trình truyền thông tin tại tế bào đích diễn ra theo đúng trình tự 3 giai đoạn nào?",
    "options": [
      "Tiếp nhận tín hiệu → Truyền tin nội bào → Đáp ứng tế bào.",
      "Tiếp nhận tín hiệu → Đáp ứng tế bào → Truyền tin nội bào.",
      "Đáp ứng tế bào → Tiếp nhận tín hiệu → Truyền tin nội bào.",
      "Truyền tin nội bào → Tiếp nhận tín hiệu → Đáp ứng tế bào."
    ],
    "answer": 0,
    "hint": "Tín hiệu phải gắn vào thụ thể trước rồi mới truyền vào bên trong và gây đáp ứng.",
    "explain": "Trình tự đúng: (1) Tiếp nhận tín hiệu → (2) Truyền tin nội bào → (3) Đáp ứng tế bào.",
    "reviewNumber": 30
  },
  {
    "id": "on60_p_b12_4",
    "topic": "B12",
    "type": "mc",
    "level": "NB",
    "tag": "Vị trí I.10 · NT2",
    "stem": "Sau chuỗi truyền tin nội bào, tế bào tăng tổng hợp một loại protein. Việc tăng tổng hợp protein thuộc giai đoạn nào?",
    "options": [
      "Phát tín hiệu.",
      "Tiếp nhận tín hiệu.",
      "Truyền tin nội bào.",
      "Đáp ứng tế bào."
    ],
    "answer": 3,
    "hint": "Đây là kết quả thay đổi hoạt động cuối cùng của tế bào đích.",
    "explain": "Sự thay đổi hoạt động của tế bào (tăng tổng hợp protein, thay đổi chuyển hóa...) thuộc giai đoạn Đáp ứng tế bào.",
    "reviewNumber": 31
  },
  {
    "id": "on60_e1_i10",
    "part": "I",
    "num": 10,
    "topic": "B12",
    "level": "NB",
    "tag": "Vị trí I.10 · NT2",
    "type": "mc",
    "stem": "Trong sơ đồ: (1) Tín hiệu gắn với thụ thể → (2) Tín hiệu được chuyển tiếp → (3) Tế bào thay đổi hoạt động. Sự kiện (1) thuộc giai đoạn nào?",
    "options": [
      "Đáp ứng của tế bào.",
      "Truyền tin nội bào.",
      "Phân hủy tín hiệu.",
      "Tiếp nhận tín hiệu."
    ],
    "answer": 3,
    "explain": "Tín hiệu gắn vào thụ thể diễn ra ở giai đoạn Tiếp nhận tín hiệu.",
    "reviewNumber": 32
  },
  {
    "id": "on60_mt26_mc11",
    "topic": "B13",
    "type": "mc",
    "level": "NB",
    "tag": "Vị trí I.11 · NT1/NT2",
    "stem": "Trên phân tử enzyme, vùng có khả năng liên kết đặc hiệu với cơ chất và xúc tác phản ứng được gọi là gì?",
    "hints": [
      "Câu hỏi yêu cầu tên một vùng trên enzyme hay tên toàn bộ phân tử?",
      "Hãy nhớ mô hình enzyme gắn cơ chất trước khi tạo sản phẩm."
    ],
    "options": [
      "Nhóm phosphate tận cùng",
      "Đuôi acid béo",
      "Vị trí gắn của tRNA",
      "Trung tâm hoạt động"
    ],
    "answer": 3,
    "explain": "Trung tâm hoạt động là vùng trên enzyme gắn cơ chất và trực tiếp tham gia xúc tác.",
    "reviewNumber": 33
  },
  {
    "id": "on60_p_b13_1",
    "topic": "B13",
    "type": "mc",
    "level": "NB",
    "tag": "Vị trí I.11 · NT1/NT2",
    "stem": "Phần lớn enzyme trong tế bào có bản chất hóa học là gì?",
    "options": [
      "Protein.",
      "Lipid.",
      "Carbohydrate.",
      "Steroid."
    ],
    "answer": 0,
    "hint": "Nhóm phân tử sinh học có cấu trúc không gian bậc 3, 4 phức tạp.",
    "explain": "Phần lớn enzyme trong tế bào có bản chất là protein (một số ít có bản chất RNA).",
    "reviewNumber": 34
  },
  {
    "id": "on60_e1_i11",
    "part": "I",
    "num": 11,
    "topic": "B13",
    "level": "NB",
    "tag": "Vị trí I.11 · NT1/NT2",
    "type": "mc",
    "stem": "Enzyme là gì?",
    "options": [
      "Chất xúc tác sinh học làm tăng tốc độ phản ứng.",
      "Sản phẩm bị tiêu hao sau mỗi phản ứng.",
      "Chất luôn làm tăng năng lượng hoạt hóa.",
      "Nguồn năng lượng trực tiếp thay cho ATP trong mọi phản ứng."
    ],
    "answer": 0,
    "explain": "Enzyme là chất xúc tác sinh học giúp tăng tốc độ phản ứng bằng cách giảm năng lượng hoạt hóa.",
    "reviewNumber": 35
  },
  {
    "id": "on60_e2_i11",
    "part": "I",
    "num": 11,
    "topic": "B13",
    "level": "NB",
    "tag": "Vị trí I.11 · NT1/NT2",
    "type": "mc",
    "stem": "Trong một sơ đồ chuyển hóa, chất X được tạo thành từ ADP và phosphate vô cơ khi có năng lượng cung cấp. Chất X là",
    "options": [
      "ATP.",
      "glucose.",
      "DNA.",
      "tinh bột."
    ],
    "answer": 0,
    "explain": "ADP + Pᵢ + Năng lượng → ATP.",
    "reviewNumber": 36
  },
  {
    "id": "on60_mt26_mc12",
    "topic": "B13",
    "type": "mc",
    "level": "TH",
    "tag": "Vị trí I.12 · NT4",
    "stem": "Hai mẫu cùng một enzyme được xử lí khác nhau rồi cùng đo ở 30 °C, cùng pH và nồng độ cơ chất. Mẫu giữ ở 30 °C tạo 24 đơn vị sản phẩm/phút. Mẫu từng bị đun nóng mạnh rồi để nguội chỉ tạo 2 đơn vị/phút. Cách giải thích nào phù hợp nhất?",
    "hints": [
      "Hai mẫu còn khác nhau ở điều kiện đo hay ở cách xử lí trước khi đo?",
      "Đặc điểm nào của enzyme phải được duy trì để cơ chất có thể gắn và phản ứng?"
    ],
    "options": [
      "Việc đun nóng có thể làm biến đổi cấu hình trung tâm hoạt động của nhiều phân tử enzyme.",
      "Mẫu thứ hai tạo ít sản phẩm vì khi đo nó nóng hơn mẫu thứ nhất.",
      "Mẫu thứ hai chỉ tạo ít sản phẩm vì được cung cấp ít cơ chất hơn.",
      "Kết quả chứng minh hai mẫu chứa hai loại enzyme khác nhau."
    ],
    "answer": 0,
    "explain": "Khi đo, hai mẫu có cùng điều kiện. Việc mẫu đã đun nóng vẫn có hoạt tính thấp phù hợp với sự biến tính làm thay đổi trung tâm hoạt động.",
    "reviewNumber": 37
  },
  {
    "id": "on60_p_b13_3",
    "topic": "B13",
    "type": "mc",
    "level": "TH",
    "tag": "Vị trí I.12 · NT4",
    "stem": "Giữ nguyên lượng enzyme. Khi tăng dần nồng độ cơ chất, ban đầu tốc độ phản ứng tăng nhanh nhưng đến một mức thì gần như không tăng nữa. Giải thích nào phù hợp?",
    "options": [
      "Cơ chất đã bị dùng hết trước khi đo.",
      "Các trung tâm hoạt động của enzyme gần như đã bão hòa cơ chất.",
      "Enzyme chuyển hoàn toàn thành cơ chất.",
      "Phản ứng luôn dừng lại khi nồng độ cơ chất tăng."
    ],
    "answer": 1,
    "hint": "Số phân tử enzyme là cố định nên số trung tâm hoạt động có giới hạn.",
    "explain": "Khi tất cả các trung tâm hoạt động của enzyme đã bão hòa cơ chất, thêm cơ chất cũng không làm tăng tốc độ phản ứng được nữa.",
    "reviewNumber": 38
  },
  {
    "id": "on60_p_b13_2",
    "topic": "B13",
    "type": "mc",
    "level": "TH",
    "tag": "Vị trí I.12 · NT4",
    "stem": "Vì sao ATP được gọi là 'đồng tiền năng lượng của tế bào'?",
    "options": [
      "Vì ATP là chất hữu cơ dự trữ lâu dài nhất trong tế bào.",
      "Vì hầu hết các hoạt động sống cần năng lượng của tế bào đều sử dụng trực tiếp năng lượng từ ATP.",
      "Vì ATP có cấu tạo từ đường deoxyribose.",
      "Vì ATP rất bền vững, không thể thủy phân."
    ],
    "answer": 1,
    "hint": "ATP được tạo ra liên tục và cung cấp năng lượng trực tiếp cho các hoạt động sống.",
    "explain": "ATP nối liền quá trình giải phóng năng lượng (dị hóa) với các quá trình cần năng lượng (sinh công, vận chuyển chủ động, tổng hợp chất).",
    "reviewNumber": 39
  },
  {
    "id": "on60_e1_i12",
    "part": "I",
    "num": 12,
    "topic": "B13",
    "level": "TH",
    "tag": "Vị trí I.12 · NT4",
    "type": "mc",
    "stem": "Hai ống có cùng lượng enzyme và cơ chất, cùng pH. Sau 1 phút, ống X ở 20 °C tạo 3 đơn vị sản phẩm, ống Y ở 35 °C tạo 7 đơn vị. Kết luận nào phù hợp với dữ liệu?",
    "options": [
      "Nhiệt độ tối ưu của enzyme chắc chắn là 35 °C.",
      "Ở mọi nhiệt độ trên 35 °C, tốc độ đều cao hơn ở 35 °C.",
      "Trong hai điều kiện đã thử, enzyme tạo sản phẩm nhanh hơn ở 35 °C trong phút đo.",
      "Ở 20 °C enzyme ngừng hoạt động."
    ],
    "answer": 2,
    "explain": "7 > 3 trong cùng 1 phút. Dữ liệu chỉ so sánh 2 mức nhiệt độ đã thử, chưa đủ căn cứ khẳng định nhiệt độ tối ưu.",
    "reviewNumber": 40
  },
  {
    "stem": "Phân tử sinh học được định nghĩa chính xác là gì?",
    "options": [
      "Chỉ bao gồm các phân tử chứa nguyên tố kim loại nặng giúp cấu tạo nên bộ xương động vật.",
      "Những phân tử hữu cơ được tổng hợp và tồn tại trong các tế bào sống, đảm nhận các chức năng cấu trúc, năng lượng và điều hòa hoạt động sống.",
      "Những hợp chất hóa học chỉ có thể tổng hợp nhân tạo trong phòng thí nghiệm hóa hữu cơ.",
      "Tất cả các hợp chất vô cơ như nước, muối khoáng và khí oxygen có mặt trong cơ thể sinh vật."
    ],
    "id": "on60_bank_5_1",
    "answer": 1,
    "explain": "Phân tử sinh học là các phân tử hữu cơ có vai trò cấu trúc hoặc tham gia các hoạt động sống của tế bào.",
    "topic": "B5-6",
    "type": "mc",
    "level": "NB",
    "tag": "Vị trí I.1 · NT1",
    "reviewNumber": 41
  },
  {
    "stem": "Bốn nhóm phân tử sinh học chính cấu tạo nên tế bào sống bao gồm:",
    "options": [
      "Glucose, amino acid, nước và muối sodium chloride.",
      "Nước, muối khoáng, vitamin và khí oxygen.",
      "Carbohydrate, nước, lipid và các nguyên tố vi lượng.",
      "Carbohydrate, lipid, protein và nucleic acid."
    ],
    "id": "on60_bank_5_2",
    "answer": 3,
    "explain": "Bốn nhóm chính là carbohydrate, lipid, protein và nucleic acid.",
    "topic": "B5-6",
    "type": "mc",
    "level": "NB",
    "tag": "Vị trí I.1 · NT1",
    "reviewNumber": 42
  },
  {
    "stem": "Nhóm thực phẩm nào sau đây giàu PROTEIN (chất đạm) nhất, cung cấp nguồn amino acid dồi dào cho cơ thể xây dựng tế bào và mô cơ?",
    "options": [
      "Dầu đậu nành, dầu lạc và mỡ động vật tinh luyện.",
      "Rau xanh có nhiều nước và chất xơ như dưa chuột, bầu bí.",
      "Thịt nạc, cá, trứng, sữa, đậu nành và các loại hạt họ đậu.",
      "Đường mía tinh luyện, mật ong nguyên chất và nước mía."
    ],
    "id": "on60_bank_5_4",
    "answer": 2,
    "explain": "Thịt nạc, cá, trứng, sữa và các loại hạt họ đậu là các nguồn cung cấp protein.",
    "topic": "B5-6",
    "type": "mc",
    "level": "NB",
    "tag": "Vị trí I.1 · NT1",
    "reviewNumber": 43
  },
  {
    "stem": "Thành phần nguyên tố hóa học cơ bản cấu tạo nên phân tử NUCLEIC ACID (DNA và RNA) và đơn phân cấu tạo nên chúng lần lượt là gì?",
    "options": [
      "Các nguyên tố C, H, O, N (có thể có S); đơn phân là các amino acid.",
      "Các nguyên tố C, H, O, P; đơn phân là glycerol và acid béo.",
      "Các nguyên tố C, H, O, N, P; đơn phân là các nucleotide.",
      "Các nguyên tố C, H, O; đơn phân là các đường đơn glucose."
    ],
    "id": "on60_bank_5_10",
    "answer": 2,
    "explain": "Nucleic acid gồm các nguyên tố C, H, O, N và P. Đơn phân là nucleotide.",
    "topic": "B5-6",
    "type": "mc",
    "level": "NB",
    "tag": "Vị trí I.2 · NT2",
    "reviewNumber": 44
  },
  {
    "stem": "Kháng thể (immunoglobulin) giúp nhận diện và tiêu diệt mầm bệnh xâm nhập vào cơ thể động vật thuộc nhóm chức năng nào của protein?",
    "options": [
      "Protein dự trữ amino acid.",
      "Protein vận chuyển oxygen trong máu.",
      "Protein bảo vệ cơ thể.",
      "Protein xúc tác (enzyme)."
    ],
    "id": "on60_bank_5_13",
    "answer": 2,
    "explain": "Kháng thể nhận diện đặc hiệu kháng nguyên và góp phần bảo vệ cơ thể.",
    "topic": "B5-6",
    "type": "mc",
    "level": "NB",
    "tag": "Vị trí I.3 · NT2",
    "reviewNumber": 45
  },
  {
    "stem": "Quan sát hình gốc mô tả cấu trúc của ba loại polysaccharide A, B, C (Hình 1) đều được cấu tạo từ đơn phân glucose. Mối quan hệ giữa cấu tạo và vai trò của ba phân tử này được phân tích ĐÚNG ở phương án nào?",
    "options": [
      "A là cellulose (cấu tạo thành tế bào), B là tinh bột (dự trữ ở động vật), C là glycogen (dự trữ ở thực vật).",
      "Cả A, B và C đều có liên kết β-1,4-glycosidic nên con người đều có enzyme tiêu hóa hoàn toàn cả ba chất thành glucose.",
      "Chất C có cấu trúc phân nhánh nhiều nhất nên hòa tan rất nhanh trong nước để cung cấp năng lượng tức thời cho tế bào cơ.",
      "A là tinh bột (dự trữ ở thực vật), B là glycogen (phân nhánh dày đặc giúp giải phóng nhanh glucose ở động vật), C là cellulose (mạch thẳng liên kết hydrogen song song tạo vi sợi bền chắc cấu tạo thành tế bào thực vật)."
    ],
    "context": "<figure style=\"margin:0 0 12px\"><img src=\"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAyAAAAD/CAYAAAAJ8LIPAAAABHNCSVQICAgIfAhkiAAAIABJREFUeJzsnXecFOX9x9/PtN3b6w3uDrg77uhVmoJSNBpAjb2X2JKY/DQxxSTGJEbTjbHElsQaWzTWxBiNsaKAIL0qSC8HHO36bZny/P6Ymb09BIIRBfF5v14Ld3u7s888Mzvz/TzfJqSUvwR+ikKhUCgOWeQuv4sDMgqFQqFQKEA70ANQKBQKhUKhUCgUnx+MAz0AhUKhUHx6KM+HQqFQKA40ygOiUCgUCoVCoVAoPjWUB0ShUCg+B/zPng+VPKJQKBSK/YzygCgUCoVCoVAoFIpPDSVAFAqF4nOGlLu6NTL+Frg8pJQf9n4oFAqFQrEfUAJEoVAoPieEwsPzPLxAakjAlV7Hz57/F8/z8KQHSKTnIT3vwA1coVAoFIcUKgdEoVAoPicIIfA8D13XkWSkcwiBADwkmqYhJWi6BhI86T+nUCgUCsX+QgkQhUKhOMTIDLESQiClTD/nui6aprF9x3bq6+tp2NlAYUkxxcXFlJV2QQBSgOM6CAS6piGRCJV9rlAoFIr9hBIgCoVCcYghxO7Fgut66IbJ+g0beeyxR5k1axbP/+MfnHTaafTv148hQwaTX1BAz5411PaswdQDb4gQOK6HoStPiEKhUCg+PkqAKBQKxSGOEAIhBI7r8uabU3jppRe59Zabueq73+OJp5+hT98+rFu/niVLlvDyvffTq2dPbrn5ZgryCwBwXM8XNcoJolAoFIr9gBIgCoVCcQiSGXYlETiOw4033sgjDz3M6jWreGvGDLp160Z+Xh6O61LRrRujR4/mpC99iYcffpjtO3YQjUbIzsryc0SE8D0oyguiUCgUio+JupMoFArFIYaUQRUrzwMhmDd3Dpdeehk3XP8z8ouLWfze+wwYMIC8vDw8z8O2bRzbxjRNTMtC13U0TUMIzU9Ol77rQ4kPhUKhUOwP1N1EoVAoDlLCXHLPk3ie79FwXTf4my8yOvX08CR4fsK4hsDQdKTjsmXzFp54/DHuuO9+Zs5+l/LqalriCVoTSeKOi25GcaROKukQsbKwzAh2IolnOwBoQgIeSBcXSLlOUK43HGjGw5MdA8942vFsPOnieQ6e5/jbOxiRu3ns48s6P4I56/RQKBQKBSgBolAoFActYS55mMMR/hz+75fMlb4Hw3FAE6CJoH8HoAl00yAvLw9RU0tRcTEpV9Lc3IxpmhiaDp7//qhpEovFWLpkCRs3bkTXdYQIK2qFzQn93iBG4CEhCPNyHScd8iWFAARSQiqVwvVcv4qWEL54kntOkj/kkLLTw5+jAz0ohUKhOPCoHBCFQqE4SAlL5oYGe6bx6ji+d0IIgabrCCCRTNDY0Ejd5k1UlJWjGTrZ2dmYUYt+XYpx7RS6JohFsmhta8OyTEzTRHoemoBnn32WRx96hHPPO4selT3IikRwHAfDMPCVg+avWnkSoQVjcj10w8BOOUiBL4r8kWFaFh5+7rrr+VW4bNdG1zUikcinNY2fCP9dQgnkbtb4Pi/aS6FQKPaGEiAKhUJxkKLrOgAyCL8SoYEvQwEgAuPeoz0e59//fonzzjnXf3PE4JIvX8yQIUPwpCSi6aTiCVpbWtEF5ObEMA0DPMm8efN54IEH6d6tjNtuvYW+fWvJyor6wkTTkJ6H0IX/P7q/kh/2BhEC1/YwIx23EwmkbJe1GzbR1NRIQUEh1d27Y+oGnut7SzzHRTM+A074/yoY9uTSEJ8fT49CoVB8RISU8pfATw/0QBQKhULRGRmWvw0JvA4dXgnYtnMH9z/wAD/+4TXU9uvPWWefxXXXXUfKdWhubqatrY15c+by6sv/4dFnnmX4oIHE29vp06sWITS279jBF445hq985StUdO0KgOs4uK6NrhsYhoHjOAg8DNMEzxcNnuPnomiWnh7e6tXrefxvf2Pp+0tZuHQRBaUlHDvhaB545DGOGNifSy66mMmTJhOJRujciv0zQqbWCMYuZUdOTuaxktLP3ckMmcsMpVMoFIrPM0qAKBQKxcFKmMuBBAFeEMZkmAaO6/Lss8/y2quv8sD9D3DBpZfw/WuuoW/fvmzfthNXepiWRSwWY+Padbzywr8oLCrksksvZtPmehYvXkRbWzt5+Xl84QtHpxPcLcPEkxJNCDzPw3XdoJu6i65rCEzslN1RKUuHm353G9f86BcMGdWfU049mSFDh9C7Tx969eqFEJJUMsmD99zH3DlzKMzJYfLkyZxwwglohr6XnT+I+JCTQ4IIngxzOz70CoGkw2MFoGUoLiVEFArF5xkVgqVQKA4pdl2J/qTes7/Y62cHxq3QRDp52zAM2tramfL2W/zsZz8j4bj865VXGDhoEDl5uWzZsgU0A9MwSCQTSCSO5xCJWNTXbwGgrKwrFeVfTH+MF1TUCvM3pOeBriM0DSMYW1tbO1JKsrPz0Q0d3dBobm7mgxWruPOePzN95quUV/agoKgQV3rYjsO2HdvxpIuG4HtXfYtVa9fx8+uvZ/kHy5k8eTIanxEBsjuk/4+vLQRShs0aBUKAa7skkjaOY2NGLLKzYh1vlPglkvEFikKhUHzeUAJEoVB8Zvlw2ItvSOu6nk7gTq8+h7kTQqSfC38O33Mgxh9+dlhSt3OYjsSTHjo6hOMWAqFpmJZFQUEBF116GSNGjCAajdLQ0uy/DomHRNd1TNPCNEwEkEomg8166e7mIvB0CAjyOvzck3gyQSKRIBFPULepjunvvMOa1au56MuXUFpaQvfu3WhpbeOxx57goosu5MgjRlLf3EJjc5MvaKTEsixwfYHTJj02bN6E7ToUlZRgWGbnEsIBB9oz0FFaWHY6HlL6OS8yKD/sz5fAQ/pVwQLvxs6GnbS2trJs2XKmTH2HzZs2M2jQICZPPI6yruXk5GQTjVidzsU97XM4FuUrUSgUhxpKgCgUis8s4ap9SFiaNvzZ87xOBmSm0MjsFH4gxEfmmMEXSK7rpvfJcRwMU0c3LBobG0imksSyc4jFYlgRiz59+lLapSumaWDbdtqQ9bfjYek60jBobWli6ttv89RTT3Pdz64D/BwSXdc75iCYH1M32LBxI03NTaxevZq1a9eyaPESupaXU1NTw5ix47j9j3dRWlTMKSefTHsizvOvvMzfHn2ULY3NpBw73fww3B/d0ImaFo5ts27dOkpLiqnoVnHA5vujku4mH8xveE5JEeR46BqO47Jm/VrqNm5k4cIFrFq1ioruVQwdOoSJE7/Iyg9W8Nubfs+wwUM47LAh1NbW0rO6Gtt2MD4rYWgKhUKxH1ECRKFQfGbZXfhKaCBmejzC5zPFSeZrP21kZshThhcg/F1K33uhCZ3N9fW88MIL1NVtpKy8nPKKCsq6lmFYEVzXI5lMEY1GycnOZnvDTpCSWFaUZCLBkiVLmDd/PqYn+M2Nv2HkyFHB/uvouo7jOHienysigGUfLOOOO+5EMwz69utPWUV3BgweSs/aGnJzc4lEIgwcNIj6LVv465N/Y868eax9bzGWZRHLzkZPJBB2Ck3X0A0TkKRSCeo3b+K9JUt4a8qbTPzCF+jVq9du5+VAez9CwoyOTA9R6PYQmgZIv8eKrlNfv40ZM2bw5DPPMHjIIGpraxk2chTV1TVk52QjhGDwkCGMGzeWfzz3Dx599K+UFBdxyy03o3wbCoXi84oSIAqF4jONlDJtuIddwjMN2TDWPnwus4LUgaxKtKfPzvTi/Pu1V5n17rvc8NPrOPmMMxiqG0yf+S4NDQ3k5+ax5L33qKquZs6s2ZSWlpJfUEBhYQFr1q3nn889x/aGBgb27885Z55FaXFRukm5put+6FAwD7bnYmo6f/7zPSQcm8svuZQe1VUYholhGiRSNinHIZGy6VpeRnVNT7bU17Njxw7mTp/Ob37za84460z69e1H9x49aG1rZfPOOlasWMHmjRtYtGgxD997L2SZ/OA736VHt+7YqRSmZX2qc75v+I0XNRFU+wqEou/Z8ft4+IFqGrbtMHvOHE4/7RSmTHuH6l61RCwLXdexbZu29ji60PCkpKamF/369aNh505a21o7fxzsQYuoICyFQnFoogSIQqH4zNLRoK9zOJUTdOY2DCNtzGf+fVeh8mknoWeGhWmaRiKRQAiRbs73wQcf8Prrr3PFFVfQo18/Xnz9NWpra8nLziWeiNPS3IzQNMSNgi319Tz/z38CkJ2VRdeyrrw7azajR47irLPOokePHhTm5gLgOC4LFy5k4cIFtLY1U15WTmVVFcNHjsQFpkyfxp133EF1bQ1SCJK2TTyZQjcMUraNEBpt8TielGzfsYPSkhIeefwJ+vTuzehRI/nyxZfRr18/GpsaWLlmJX9/8mkArvv5L5jx7kzycvOoqa7GMq30MTjYcFwbXdOxXRvpSXTdSHvKXDfI28CviJxKpZgxaxaTvnQqRxw5mvrtO7Bdj5Tj+DlIQsOVEl1oJFI28xcuoLG5marKSgAMQ0sX09o9SoAoFIpDEyVAFArFZ5rMRN4wd8LzPCzLoqGhgR07dhCPxxk8eDAAyWSSSCSSUV5WYtv2AenM7bouuq5jGAZCCOrr61m3bh3XXXcdr7zyCl//7nc4+6yzGDxkCEiJY9tk5WSTk5dLQV4+XcvK6F9YyBmnnU5paQk7tu1g9erVHHvM0fTt3YfsnBwEsKOhkfeWLefvzzzD4qVLOOHEEyku6cqceQt45K+PM2TwIIqLixl22HCGDh1G0k7R0NiI0HWsSBTbdXAk6JqgW5dSNtdv4YPl71OYX8CYMWOora5ix44Gnn/+eS677BJGjzmKMWPG8O6s2dTW1qAJnYKCPH++XQ95gJL+9wVd8wsCeJ4LUuK6EtO0EELQ2tpCdnY2RtBAUdc1GhubOfnkk0imHITQ8PA9JELzu9Obpkl+di6GqbFk6VLyc/PoUloKBCWVVRUshULxOUQJEIVC8Zkl9GpkJptrmoZhGDQ1NfGTH/+Yd2e8Q92aFfzohl8z+fjJ9OvXv1MSNnBAxAd0JJ5Lz8OwLObPn89tt91GXm4u991zD2dfdimO49Dc1IzrOpiWhR6ILDcILXNdl5zcHIoLC8nPK6CmpgYzMJDXrl3L4kWLuPvuP7GjoYXv//B7fOs73yY/Px+A4ydPJh6P8/rrr3LZxZdwzpe/jGVZeEIQjcVwHBfHdcjLyycajZK0HZa+v5TpU6fyxz/fzZ233EWv6ipcD2KxGBecfz7nn3uuv24vBJGIiZQCTQsaF2pakENx8OKX0vV/1nUNz4OWlhYuveQSHNslJyeHrFg2ZeUV/mulx4ABA4hETPS4QdK2caVHTixGTiRKPB5nyltTmDZtGs899SQ/+el1VFVXB592cM+FQqFQfFKoq59CoTiokHt8hMVlPTxcPFyQ/kPXND9m35OAxqKF73PxRZfR1Jbi17feyczl61i5qZ7+/Udw/Kln0dDSSnsi6TfSExqeI9ldSdhO4/ovfw/xAMeTuJ6/TTfl+M/KzIcLeGgaYGi4usQFHCR6NMJpZ5zBVy+/nLrG7WxrbsSzdPSsKJ70SNk2ebFssjQNQ4KXtBG2h/AA20Hz/BTq16e8wS9/82vuf+hBfvLbX/PS9DcZd+Lx6Lm5NNo2O1rbaHVcovn5fGHiZH7+m9/x5KOPkqXr3H3LbRRFsqksLqUsO4/lc+Zxy/U/p8wyGTFgMFd9/Qq+d8W36du7FgBNSDQNNF1gWAZWxAzEhwSC8sK65vczEXQ8PkWCkfjnUlAEICx9nBnC59mgYxKxohhGhOnvziY/P58BIw/nlnvv4evfv5pTLzyPHn17YuVl8ac7/8AxY8dw1Tcux2tupCInm5qiIrYsX86TjzxC1/xcTpx4LL/9xfVc/f0fcuKJX2LMmCNxXA/dEH4s1x7mQqAh1G1aoVAcgigPiEKhOKjYs10a5GsQNKEW4Ek/Qdj1XBzHL2H7rau+zQP338e/X32dEYcfgSc9HM/lZz+7jt/97re8/O+X6VJUyMJFixk8eJBf+tZ1MXVzr7kg+5ojIvBDlQjGqZuGn/ktZbALgfErQQp8Q1Q3EEBObi79+vajoamZtngCU9PRNIHnOAhNIzuWja5pvPrKq9x5+51sra/nB1dfTXFpMWhgRP1+H56U3HfPA9T26cX551/AsCFD2LyzgSzLIpmIYxoGaBpaEBK1ffsOrv/xNTz+1DOMHzuWuXPnkpsbS+/TiBGjOO+883jz7Wl061ZOfn4+xcXFAOlQtjChPTPnJpyzg6K6Vbr3C+myw5m5OGEJZCtIjH9nxkymTp2GblksXraCbpU9aG1vo1dtLbqucdSY0bS0tDBt2nQmHDWWk088gcsvv5wFCxf6zSCBSy65hClTptCjRw+6dO1KTna2PxQCQRs2FFEoFIrPGUqAKBSKzxAiaADn/xPmfID/fzyR4IH772PSSScxaMgQbNfGcV3QBJ6TQiQ1Bg4aBMCOHTtxHRdd19JN5GD/JqSny7lKQGh40gEpEbqBgcAFsjJSIYqKiqiuqcGTHslUiuK8At9ADsrArli+nKlTp/LDa66ltGsXTp18PPMWLmTrtnqKi0vo138ANT170q2ijOWrVnPyaadSUFhEc1MzuB6e46IB0pPk5mQTMS0c2+H9pUsBiEWjdCvvSumkL7Jo8RLa2+NIz6OqqoqcnBi5ubnpvBXbttPiw7KsdEJ9+kgdDKIjAz9cqnPJY+jwhgghME2TlCeZN3cut/3hdgYNGcRXLrkYK5JFe3s7pm4QTySQeOh5OZimSVYkwuw5c7nmB1fzyGOPsXHjRtpaWykrK0sLNU3T8GRGo8n0mA7ARCgUCsVBgBIgCoXiM0u48u56EjNikZXtr9q/PWsmbYk4MTMHx3PxHA/TNEgk4hQVFyC6dmHb9u2k7BRZWhQpPQT7Lyk63X097DcSdmX3/BK4TY1NrN+4gQcfepisrCxs189J2Vq/lXXr1qMhWLNmHdG8GOXl5VRXVdPY2MiD99/PlP+8wr0PPcTkyZOJRiLYjsvSJe/x/nvv8Yc770LzPAYMGsiC2TPJyc6lsLCY/Lx8tHg7qWSKgtx8siJRli5dygfLl7Nk0SL+8tBfAOjXt296H/r364emiQwvgYdt2xiGkS5NGz4ySwqHZY9316PlQLO7qmnhz+E+LH1vKVPefosLL7mIwUOGYGVFaW1pRdM0UqkUpqaDpmHqBkKXfLByJe/Pn4/92MPk5uUyaNAghBYGTwlSdgrTtPzwwHT4mQi6zisFolAoPp8oAaJQKD6zOI6NpvlN9fTAnOsxaBAblixhZ0MDeQUFIASu50f/JxJx8nJyOO2YY6nbtIlUKkUsGvVLpgYdqT/uyr3AzzXwQ650P/cgyDXQTf+SO2/BfM449wIa6zfz1au+SU52PrGsHMZOGMjhqRRT33qLmtpeFBXm8/77y7jj9j+ycvECbr/7bv549x+prq6mpaUlbewPHTqUUaNGcf4FF9Dc3Mz9998PwDe/+U0GDx7MRZdewsDBg+lZWcWKlSv51z//yXXX/jA95t/ffCsnnXQStTV+TocZVOXyPF90hN4BwxCdjPfMuQpDmMKKXgcjodBwXRfHcdL7lVmRK7+wgNyCfHLy8jAsk1TKb/Topmx008TQNHLycli6dAnPPfMM78+fz9DRR5JKpcjLyaXDx+LH2FmWX+BA6DpeWP4Zf+5sx8Y0zE91DhQKheJgQAkQhUJxcLG3XO9d7Fpd98ujetIXGLrQuPicc/jVkiWsW7ua6p6VaDq40sOxbTRNI2ZaVFd2Z+2alcTb2ijIzcMyzb1+7EdFCzrWhYnOaAJN17Adl5UrV/H7391CY/1mXnjtVU449jgS+D06LEOnsbGJJUveY83GOr759a8C8Ivrr2PhwoX841//YufOnZSWltLS3oZpmniexBMaTjKB4zgUdSnl2mt/zKuvT+HE4yfhui633nwzs96Z1mmMl33la5x22mkMHTqEHt27AQTjlenGe2F4lef5yf8IOjXoyxQiuq6nK4t92n1V9pVwTLpuoGlGOgTKdSUIga5BdUU3ysvL2bRhA6VFRVRUdMNOueBJNCBqRVg8bwFf+7/LWTxvHo88+le+fOH56QT3jE/z/wvKPBumiRYKHSkREkxdiQ+FQvH5RAkQhUJxULM7Y3bXTud+ioX/XHUPv8nbpk2byIrFSKVSpOJJYpEs2lvbcPC3194eRwjNFwq2jbDMPRrNu1vx35ORnVkSOHxfmKC94oNlzJg5k8VrVvKda65h7LhxbGlqxk6lcF2PSCSClJJxY4/ivNNP4cff+SY52dlEolGikQhzZs/G0A2OGDWKeCrph0LpOq7nknJdhITWlhYihsVpp5yE4ziMG3sk3/rW/7FwwUIeefhhcmLZXHbZVxg1clh6zLbt4Tg2Qkii0eiHKn5pmsDxHHTNb+IYhl5lEj5/oJo77iu2bQMapqmTStnUbdpMe3s70WiUvLw8tKwIdtJm/YYNlJWVUdWjEk+XRI0Ypmlw73338sILL1BV0Z3LL/uKLz6kH26XcmwM3cjIN/H337QskBLPdf0GkqJDnOwtEeRgnUOFQqH4uCgBolAoDk4CI9ivEuUHz0sPmpubSdkpDEPHMEw0ITAMHYRfUveIw48A4KFHHmb8+PHk5eVjRSxMwyAnN4dXXvo306ZP47vf+ja5ublI1w2S2jtERtilOzSyXddN5z6EoUnha8NeHmEYj6Zpuw1Tam5u5eGHH+amm27knoceZsLRx+C4HvFkAk0IhCZwHAfLtOjZsydEy5k3ew5Dhw6lS3kZsViMwvw8/vPyy1z21a+kPRPh50OQxyIEuq4xfvw4nnryb7z075cRQW+Uk085hS11m2hra6W1tZ1IxELXdTzPxTRNwpK54bj9ofv7amg6SLnHBoK7Pv9pGs5hqeYwxSLTcO84Vv6xNANv186GBubOm8fDjz5GcUkxumaybft2cnJibNywgffeX8ZTTz5Ft249iFgRRhx2GLNnz2b2u7M59tgJ/OSnP6Vfvz7+tsEP6ZL4BQOE6KiUIAQySNbXNC0tOKQIPEVy93MlpUz3qzkY82kUCoXi46AEiEKhOCiRCDwvSN6W0Nrayvbt23ny6afYsX0nuXm5dCktRTcM8nJzfS+BZVHapQuvvDGFlStWcPY5FzJ+7GiGDx/GyJGj2LBhPc889TR/uvtP9KqtJTuWjee66IaBIyVGEHoEHUIC6FRiNjT6d13pz/QadEpsDp6bOm0a9z34Fy6/4kqOHHMkZWVl7GxswHFsYrEYnuthagbJRJy5s2bRf1A1QwYPJjc3FyQU5Ocz7qixPPbI1/n61y7ni188jgGDB5Gbl0eXLl2IZmWh6wapRJJl77/PY489yuKFC6msrGTlipWYpoFu6HSvruTP993LhPfHcewXjqFnz57pOdZ1sYsx3LlOrJ84ffDRacS76dfieRIhPN/7AGzfvoMbb7qJlO3wzauuoqq6mva2OPF4HB2XmTNmYqeeZvjwYYwbO5a21jZaW1pYuiSLk085mVNO+RI1tTW4roeuawjhC5BokE/kOI7vJdI1hCdBF3iuRM8Qp1rYFyU9Rq9TZS4ZiL197T+jUCgUnyWUAFEoFAcnAhA6ug6b67eyYMECprw5haranowZOxYpPRoaW3A9F10IHMelobmZW2+/i9/97recc845jBgxnO07tlO/dStHjRgBwHevuQYhBOvXb6AgP5/sWIzs7GzMIEE8XdEpw/ALPR9SynQORKZhmClWwt+ho0eGBKLRKN27VdCnd19KSktpa29Pl651HQfLitDe3MKqVatYvmwZf7r1Frp2q0C6HnYqRTSaxaRJk3j11VeZ8e5Mnn7yCaZdOQ2yovzm57+gumdPzEiEjevW8fDjj9OttBTN0Dn2uGM56+xzSNkOQoAVNek/YADf/s63aWtvY8SIERw9YTyeJ3E9F+iofLVr0o0Q+69S2KdF2IJF0zQ0AXPnL+S55/5OcUkXxo4bR68+fUmmUlhZUXIL8+mSk03jjp0UFxbSp1cvjp80EYD5Cxcze/Y88gryWLBoMY1NTeTl5VFaWoymGRQV5VNeVo5lWRiGgeO6wSmsARLd0HBcByCj+pUv8HYnMnb1rCkUCsWhhBIgCoXi4CLDNtMENDY18/Ajj9DU3EJpeTmnnXkW2bEYjuOQcj0/PErT0TUNQ9cxdIuRw4Ywa+48Dh8xnJVr11O/dRsnn3E2Z559FvF4nD/c/SdysrLIy86mqLCQ0tJSqqq6c/jhR2BaJoZu+OJBE+haZwNQCj80RiDQwhVq6aWFhsAXL6FR6ToOhmUxcuQIJk78IosWL+TY+np61taQTCWxDANd09AFzJs7h9dffY2zTj+d8ePG4NiOn/ht6CChsrKSqqoqhgwdwllnnkVLawsbN27k0Uce4cc//CFdulfwpcnH89e//IVrf/xj+vSqoTA/DyEgYafwpEfcTlJWXsHvfvt7pkx5k/sf/Au5ebmMHDYMT+rpA/AhozgjpOhgzEvINOlDwkR5TdNoaNjJmrVrOeKEE/ndtT/mzLPPJhrLoj0Rx/U8dE2nta2dLASFhUUUFuSzbes21m+oY/WaVdx+15859fRTqa2pRWiwZcsmNu3YyvSZM9i6dSuFBXnU9Kxh0qRJdOtWga7pfuVdQbrPTNhwEkJh5P/mh/jpOI4bJPRreF4Q7qaaFSoUikMQIaX8JfDTAz0QhUKhyCTMz330scd56PHH+N53v8voMWOwHY+29nY/9CUSwU6l0CS++DAMhO3x7DPPsG1bPRUVFaxes4YNG+u4/obrKSoppr29nbZ4O67j0NzcSDweJ5VK8fNrr+Xyr3+dM888k5zsHHRNo6Gxka3btrJ+3XpKSkqoqa0hKysLa5fSqRJwXD/sBun3d8gMpyEIxXrplVd4/Y03OHbiJI79wjE0t7XheS5IyfLly3nogQep7NaNa37wA7Ki0bTnpWNOgv4iGTnRKd/PAAAgAElEQVQBKTvF1q3baI/HAUl+Xj5WJEJRQQG3/eE2xo4bR9+Bg6hvbEJDIoTfeDEnFqNxZwOrV6/isUcfZuJxEznv3HOQQDByv65TkKMgZOAJ0g/eZoMhYQiTL0D8ELolS5dwzbU/YcIxEzj19DPJK8jHdl0czw1EioEEKgsKWLNmDb/97W/44IMPOGrceNas38jVP7ia7pWVoIVNDT0816Wtrc3/LNdmYG0f7vzznxh9xBGMPMxP8t+4pZ4Xnn8e3dApLCqiqLCQgoJCelZVU1SYD4Dr+UJV00QQ0iXwvHTLECVAFArFIYfygCgU+4HdLVL6OQB7e1dmbL2yMfbEwMEDSaVSrFu/gYruPehWWYkRMdE1jQQgDQPX9SBo/GZaBn379eWNN17jxZde4Sc/+SHfGTMGoekkU0l0wyA3Pw+EoLCk2J97Ibj99ts578IL6N2rF7379GH9+vXMnjULgK5lXamv38J77y3Fk16wzC4oKCyguLiYwYMHE4lE/JVs3WBzXR0rVq7ktVdfIzs7RlZ2LqZhsKOpkR07d/LUk39j+QfLKSktxbFTaELQ3tbG1y67lJqePcmKRgAvaFjXcW6IIFzHc/xqSq7roiGoKO8alCP2Q8Q2bFhPZY8Kpk6biqYJisrKyMovIJVM4DoOQtNpibeTU5BH/0EDGTFqFBeefy7nnXcOWvrzROdGeQLELsnQB1uVps4J9P7D9fzvoabpFJd2IT+/ENO08LzAk2UYfshUIET+9eK/mDNrNrkF+Rw+Zgxbd+5gxKgRDBgymK07tiO8sImgn1OSU5CP9DyiEZPXp7/N9GnTmTZ9GlmxGHUb65g1ezZVVVXk5uWRjCfYvHkLGzZsZNmyZSAlba2tVFZWcdjQoXTt2oWwhYwmwHOlnydy8EyxQqFQ7Bf0G2644QvA+AM9EIXis4pM1//vyBsQQgLh6rVEeh0/+6vawevDcJeO4B1FgG9MC8rLyrB0ndmzZvGPf77AxGOPJSsSQToOmmZgCg1LN7B0nYhpMW3q25w06Tgu/crXWL9uHf3696NL167EsrOJJxJIKUnaKf8zPInjOqRsm95VVZR3LeeNN9/gjTffZM3a9Yw+aixHjB7DYcOH06tPH4q7dKFLWTlWNItoLMaCRYv483330bVLF3r0qCQ7msX2hp3c8+d7uPTSSzn6i8cxdsJ4yiq6U1RaQnXPnnTt0pWVK1chkZx95hnUVFdT27OWUSNG0Ku6J9nZsXRIl1/ZS3SUahUECfBauiKVX9bVP/Vcx0UIKCws5sgjj2JT3WZ+9rPrKavsQUFBIT26dSPZHgcPDF3DNEzsVIrZc2ZT2qUrZ51+OvX1W9m0qY5NmzYRb48jPUlWLMv3hABoIsgV8ceTWXYYdl+y+OOw6/YyPUqezOi94Xp+R/ugQEBDQwNtbW04rgtCEE8kiCcSzJo9h2OOOZqcnBiGYRAxTTRgw8aNPP3001z5lcuo7N6DH17zIyZMmMCmujp+dN3PufLKb5CTk4Pj2EjPw/U8v0iCEDi2QyqVZHi/gWxvbODf/3mZl19+habWdk497TTGT5hAVXVPampqqe3dm169e1PRvTsFxcVkZWcz8QvHcMToMdT2qsE0DaQXFjYI9ltdGBQKxSGG8oAoFB8TkV4vJt31WtME4MdxQ9i8TSC9cD1b2+02FB1ognQ53FNPOYXC/Hx++9vfcMdNN9KvX3+klOTmFmIYBrFYLJh7lzNOPYkHHn6MU045iXXr1vLSyy+zcfMmvv/9qzEtE9u2MYMu2Ck7hSk0cmJZtLXF0XWDBfMW0qf/QCZOOp6hw4eRTKWo39mEbuhY2blk5RVQUlaBZRpU9ayhtk9vTj/lFD5Ys5b6bdt4++23ueGGG/jqlVfy5UsvpaysjGTCBiGIRaJsrd/CmtVraWpspLJrWYcBLcOSsf6KfVgBLE2mQS9Ih0L5544OAkyzIxn+iCNGU1rahVGjRnHuuefyxRNO4s677qCyew9StoNt22RFotiJBBvWrqV3797MmPkuL/7rJZqa/NC0wiA/5uijx1PWtYLKqu7p81xKX1jbtk0smvWJeUMyq4yF4gPwm0+GlcYkSNevXpayk6z44ANeff01PCnJy88jJzeXZDLJxg3rmT37Xd6dMY2i4hIsyyI3N5dEPMGDD9zPA/fey3333s8Rhx9BTXU1mi44cvRoaG/i+Wee4bQzzkBzXUzDwDSzwsOGsHyh8PbMd1m4YBEz58zlvDPP5YvHH0//QQPZWLeZiGX5Hivdz1fSIhalZWX07NWLX914M/954w2OOsqvjiaFX3Ja0wQy9IIoFArFIYTygCgU+wEZdLzuKM/qPzpCQfwypzLj+cxlTRXm/WHClXXXdYlGo+Tm5TFixEhmzJzJmrVrmf7OO9x62y0888xTPPHEX3niib/yt789wX33P8gFF5xHXnYMKxqlpamJu+66m5rqauq31tPW2kJWNIpAkpuX6/f3cBwe/ctfuPYn1zPp+Im0tbUxePBgysrKsO0UEr8Ltuu6SM8lkUyQTCbJycmmR4/utLa109rSwpNPPskTTz7Jb35/E6eefhplZWU0NzfT3h7HsW0810V6kq3btjFz5kxOOPFETMPMKNvr96tIi1rx3/s/pBOtM4z/UAgUFhZSWVlJjx49uPP220gkUliWwbJly1iwYD7Lli1j0aKFPP/P52lsaqShuYnxR49nwtHHMHbceKprarGiUf7+/D+ZO2c227Zvx4yYRKPRTn1ItF3GuT+FSKZ3RQjh90zBFya6pmGnbCSgmya24/DSyy/zza//H+OOO5aaXr3o0rUMXTeor99K/datvPHW28SiUWbNmcMbb77Jc88+x4MPPYyQLr/45S84+4yzKC8vD77Lfh+anjW1XHXlFRimyapVq1izZjU7d+xk586d/vlpRXjzjdc5aeJEzj3/fE6YOIkVK1eyqW4TRx89gXh7HATomo6u+fvjOA6e65FKxhk5YjhbNm+icWejn79TVOgnrgfTqgSIQqE41FAeEIXi4yKDaPkMIylzNbhzQ7E9GBLhMriyM9KEYi5MJi4tLaWoqIiamhp03e/InUo56R4MEt9rUlhYTMQ0cV0Yd9SRGEKw7P33Of/sMwGYcNxxDOjfn+zsbLp1745t22zbupV/Pf8iC+fPJpaTzYUXXsDrr79Gr969KS0tpT2ZJB5vxwia9kVMv7N11IwQy89n6JChvPjCC7z0wj/55U2/Y+KkSeTl5dHc3IwQAsMw0ANhEbEscnOyWbduPZvqNtO3dw2uFISRVqH4kJ5gH/QH0HHOOY6DaQZeHtPE8zxyc3M588yzGHrYcMYeNYbHn/oHE48bR7eKCkpLS5FSUlZeTkW3bnz/6qvB0NGEX5GpqKwLfQb2Z9CwoWzatIk33niTf//7RU459VQmT55MTnZOkA/R+dzf396QXbvLh+ID/AaIumFQt2ULixYt5u///Ce/uOUmjjzySD9nRYKua/Qb0J8VK1dy5223csnFF1Pbsyeu69DW2kYikSSaZVFdVU3UiuI5XuBR0ehWXsGXL/wysawYC5Ys5sln/87aZe8BUFJZybHjx1PWpQu333orb055mwED+2NaFm3NLXzj8q9x4YUXUltbg+M4tMfjuK6L57pBGSyPoqJCNqxbT1NjI5s31FFRXkafXrUAOCk7KMOrLgwKheLQQgkQheLjkmk0ZsSr27btrw5rIt1QbK9GWUZ4iaJjFd0wjHQpVcMwqKioAOhk+GaSjCf9/ADPIWpZHDlmNIcNHcLtt93C5votvP/++0ybNo0ZCxcw/e2p6fc1NDRQUFAAwOjDRzP9nRlMHTCFwYOHUFRaTE52NrGsHN8LgocAVnzwATNmzuCW39/M6tVrOfvs8zhyzJHk5+fT1taGG4RU5USzsFMpTMuibsMGXnzxRYYOHUTP6qp0F3ahiSD0yvM7olvWPs2Tpmn+arrnBd3M/TlzHCc9j6WlJZSUlLBt+3ak66GZOqZhouk6jc3NtCfivDllCrkF+WzbsQPH9TBME8/xcFyX3MICehXkMXjYYdx142+ZNm0ao48YTW5OLolEgqgVwfM8PyflEzyHQzGq67qfQB6Iu0319fz5/gd4b+lSfvijH9GrVy/a2toQwgPpobkC07Korq4GYGNdHaNGjCQaCaqZyY6iEdLxyy+HXodIxMSy8rng/PM41zubX91wPZ702LJlC3V1dcybN4/58+fz7uxZDD9sWFBGV2fEML8K1i+v/xlHH3MM3bt3p7pXDTmxbLJjMUpKihFSMuOd6Vz7g2soLCnirj/cTvdu3f0xCdANQ4VnKhSKQxIlQBSKj4skXcbKc7104zAhRHoV35Pgen4WryYCY8d/Vcd2lPjoRLjqHXo7QsM2zAvRdT1dDSpsHCilJBLxDXfTMHBtB8s0iRQWUlhYSNeyrgwfNozzzjkXKSXxeBwhBJFIhEgkQnt7O1mxGBdddBFdunThovPPA2DgkCGUlZVx2PBRdO3ShZEjh9PS3Mwdf7id1197hfkLFjNv3lzuvutumpqbiSfiQY5FBOl6uI5DYUEBr732Gi//5z986YQTOPGEEzBNPVihF2mDWtf1fRYfIb7Q1ToZ/2H3dj9XQyIklBQXp/9uOx6G4b+vpmcNv//1r2lsbgbAsiwcKRGGjmWZNLW1EolFMTUYOWoU06ZN9Y9JcBzCzw+PU2bY1P4gMxcmszGfpmksXLiQd2bMIKcgj6uu/h61fXqTSvpiz7Ztv+O4EGTFIpSUlAAwZ9YsJh/3RUwjFxGUJk57MHU/wV96fhWyMMk/FstCio7aYAX5BfSu7cVxXzgW13X9OUvZfs8WoLy8gude+Denn3Q8Tz/+VwDKKntQ1qUrpaWlDB46lLycXG746U+48rvf5pvf+D9qa2rS++Z5nh/aJlWNPIVCceihBIhC8XHZ1TYQ+KvC0SgS2L6jkXXr1jJw4EA0TeAJAOk7PDh4eykcaDRNI5lMYllW2oMU5hyEIiQ09sLVfl3X00JOuh66YUBQtta2bT8UCg3Pc5GeR15uni8Qg/dHIhE86VFdXcl555/DgIH9WL16NTOmv8uKlSu45cZfdxrj7XfcxR133EG/vn2pquzB008+SV3dRjQxhuLiYtpbWmlPJqnq0YPp77zDzTffxJmnnc6XTjyBaMQikbT9nIZAeGhaR1fs0Ovz38h8Xab3JFMMaHpQgc31K4chIOyvqOs6ZV27AjB71iwmT5xEWzJJU3Mzrut75SzDRLiQaE8wbNgw6urqWLN2DTm5OZQWl6Q7dofHaX/TOaTRr14WCqz331vGqrXrOfO88zhs6GA2128LQh6DKl/JFJZl0dYeZ9a77wIw5c23ue4nPw7mxBdiwYYhXEAIutuHzSDDY+QPIug7E3hiDKHj2g6GYWDbNgLo1q2c07qVYzsedXV11NXV8dobr7Fh4wbWrFnDrTfeCMDNt/+Bq6/6NgCu9HPJ8KQfSpdKYJgmAtUNXaFQHFooAaJQfFz8kkDBaqmfNG1FojS1tPHCv17gqWeeYdvWrcycNpV/PP8Cxx57LFlRf4U7ZafQNA0ryClQXpAOfG9GJO0JCWP/w1Cs0Cj1PA/d0DuFwQkRuJoIShwLiEQj6VwbXdcxLQvXdfwcnuC46bru9/kACvLymTBuPBPGjefSiy8BYGdDE83NTSxauAgrEmH06CMoyM9DSklhYT69+/Rm7py51PTqRdcuXXGSSUq7dOHRRx/jrbfe4je//CX9+w8gGrFwPbBMPwFd1/398LwOMbGvwjTzdUKIdHJ4aCynPSBCoul+ToTfC0TD9fxwo6rKSo4aN45TJ03m5HPP5ssXXswRo0djWRZCE6RSNqZhoWka25s309jQwObNm+nevTslxSWdhNL+FtSu56W9hX7Z5NDz4t++ampr2bx1K407G2hvS2IIjUg0CzuZRNoORXn5tLa28uC99/HL669jwoRj+NG115KVlY2m6QgtELeui24a6fPNC/qCGGbHbTLzHJFBhbswFwUPEH6oF/ihXG7QkLKqsjuVld05cswR6W21trfR3t5Ol5JSJP5+6ZqOoRug+ds2rQie6yB0JUAUCsWhheqErlDsDzzfOA5XMFesXMWggQO46ntXc9RRR3HYsGHMX7iAB+65j+lLFvPsAw/Qp1cvevTojmmaSNfvX6AiLT4aEm+3z/8v0yjlf39XpnHtui7btu8gkUiyYcMG3nnnHaZNm8aqlasoKCmlT5/eVFX3IN7ejp2yGT9+PJMmTiQWjRwArenHCYYeJADbdtPhU00tzWzdupUXXniRaVOn8vfnnqVHn9587eLLGHX4EdTW1tLc3MwzzzzLjOlvMmrU4XzjG99IV4sKc0B2FUP7QqbABN/zFSbUu66L0EyEkOmQuWXLllO3qY7+/fqTl59LY0MLs2bPori4hNFjjsQ0TH9/hS9EV65cydy5c/nOVVdx4YUX8NOf/pSuXUuxgnyZMMzJCxLbpSbSpYb3xm73btc3hd6s3bxYeT4PXg6mBpsH01hCdvVyHmzjU3w2UAJEofi4yI6bRFt7G7NmzeIbV3yTm2+7hUGDhlBUXILt2GTFYqxY/gGPPfoQd95zL5eefRY/+tGPqKqq8hODdV0JkI+I3IuZ+NGnsuMduwsjEkAylcI0TTbWbWLpkqX8/Be/ZMOWrZx8wmT69u3LiBHDWL9hIwsXL2HgwAGcc87ZtLa0YJomUSuCoWtI6cf277Ei2ieApKNUr+/hEWjCz63xPA/N0NGEhgCWL1/B2rVrmTZ9GosX+iV6TasELZXgVzf9nC9OPo6qqiry8/JxXF8kGJqe9kqFgmJfwsdCJRZ6FjIraNmOg52yycqOEY8nmDd3LgsXLmL+wkX0H9CfDRs24Dge2dkxtmzeQk1VFQMHDaKmZw2mZRGLRdi0aTO33norz//jWZ7425OMHTuW7t0qsB0nmH9fbGia5ns0pAR9H0uPBexViOxFgKTfr4w3Bfu/geehzMEoyhQfHRWCpVB8XIRE+PEXJJNJFi5ZxFFjj+LEyZPZ2tDIjsYGNENjZ1MjPWt68qUvfYm6jRvZtn0bbe3t/oVUB9dJohl++Ia6uO4re56nva1g7+5dmZWQPzT/QQNJwzDQNI1pU6fy+BN/Y8IxR3P00ccwYOBAsrNziMUi9B80mNb2dt6ZPp3Dhgxm4KCB6Pj9JPzmgsI3fvdSevmTqMosg7ph4IsQQUaolyeRwi8727dvb/r27c2I4cOp31LPlf93JfF4nJLiEkYePgorauJKj2Qq6Yd8mRaObfvTlBH6tU9jkiAyGg36z/kixDJNLNNk8XvvsWTJUubMnU+3bt343ve/T0VFBXWbNtHW3kZbawuLFy3i+SefY8P6DWRlRVmzZg3xRJzFi5Zw/AmTuP+BB5k4cSIFBQW4nkQ3/NwNLejRE+bLeHjo7F6A7Ho+iV2eF7v7466lJtTX+oCzr8brfxMEu12k+AjX7Y/7/n3Z9u6293GEzifZbBT+9/n7pO6X+1sUfhzP0Z5y6/Z2fh7sdoQSIArFxyQzN0Hofvx5ezJOChC6gW74q8SRSISkY1NQWkIsO5ul7y2lvb09vQ3dNMMFU7Uato98arMTeCs0dBLJJCtWrODFf/2Hr19xBeMnTKA9mSRl27RsbyM7FmP8+AkUFxXz97//nezcXHpVVfq5AkHhgU7W7KfSA0YghB54QcKqYXTKE/E8DxF4JKQnKSkppqS0mIGDB4ArQRfggRec736oE3h4nZoSfrRRBYSfG9w0XddjZ+NO3lv6Ho8//SR9evXi/AsvoKS0C7FYFolkkoKSIkr0LmTnZONJaNq2gzFHHUWfPr1pbm5k2QfLqa/fyojhw+nZsyf5Bfl+uWLpYZlm+nj4FemC2lYSpPTSo8v8+nWWEjIdRrfXMrnq6/up898Mr/8lt+p/3c5HKciwv5t3fhKfk7lQsL+2mcm+zteexrG/2d/3371tb3/vz2fBdlACRKH4mISdzsG/KCYSCSKRCLbtYjs2npQYppVOMjZ0C03oiIxFcNKhKyrZ9GBGAEuXvsfUqdO47GuX0r2qmrZUivZEHNM0EYaO4wVhTbpOUUEhJfl+bxGRTizYw43hE6226pvJnvT87inCzzcKxXMoHsJ7VthjxQu8NoZh4qRsDNP0u8JrWifDO7MSV+hN+G9iJNNQ1LSO6llC04i3tfG7W27h7bff5s033sCTkrZ4HMd1aUsm/M/QNRzPw3Si2K5Lu5PExqGpvZmbb78Nz/MoLCxgxuyZxOMJjh43nr79+jJm1BGkEgny8vKC5HMv6MEi/ATwfTkGMjiYqkLuQcneRMi+eAf29PeP8vmfFAc6/+JgMGwzvaVw4Mf0cbwNn+a5Agd+rjJRAkSxF8K7q2rTvTf877jfxEzTDcorujNr7tygwpWOYYh0Qq2elYWUHhJJxLSCsBjpJ6ArPjr789qdNr47/doJT8L77y/j9ddf5eaTTqasvAxPemiGQSLloOsG0awYGzYs4M0pUzju6HEUFOThSs/vLeH6QVCarnV0OZfanj9wX5B7z4VJvyxc6Q8qh6X7XmT0q5EQnMf+mDRdQ9P9pHDdMtM3WoHodPMPO7ADewzB2t3NMGz+RzCutAtQgCYExx5zNLbjh3slU3ZHOVzDRGqCSDTKlq1bqN9Wz6NPP8bMue8yYMBARo0+nEkTJ5FfUOBX7Nq0iYVz5/PWlLf4y333U11VxUUXXUy3bt3Iy8nFCTrHd3J5hN5Iz/+l8/DFh3N41OXxoGFXI2tXg7Wz+N21gtuuxzrwEAaeMU10hC5mivd99bzsOpbdjTGzj07HNv378Z62k7m9cJ/2ZoDuq+H7SRixu9uHdBSByLy20PmCLDPTq2QQSio+NPf/q1G/u7ncXU+jPf2+6/5kHsPM10gp04s8me9Pb1fKjvuR3PMxSG8r41q8+3Pnw/vmef61d3/3bPoofKICZF9OgoNJjSkykf6dd9cL+T7cZTvCKnb35Mcf1p6291EvOWJ3b/gfxymlFnyZNfLz82loasJxbTQtuBm4fg+BLMOkramRZLyd5qYmhPTXpm3PxdBV1+MDSaf7XGgHB4fDCxK4t27bxpYtmxk5bjzdq3qQFcuiqbEJoWmYul/W1kkm2bZlM23NTfTt29d/f9CgUjdDt1dwM/A8OtkXoejf5TTwm+LtYdVWyE4nf1pgaBpCpqOb/LK7YdL5Lk0DQ4Mlnkyyc+dO4m3tuK5LSUkxxcXFSCmx7RS65vdZEZpIG2Ig0QMPxi4ZD53izUSGxyUcp5TgOh7127bi2jbRWIyC4iIQgmgsi2QigRW1cDwHL+khJFjRKFYkQns8zoply/jVr37Fq/95laL8HEoKirnyiiuoramlsaUZ23HIyy+guKSEQYMGE08kWL9mLatWreIH117LVy+9jJNPPhnDNEkmk9Rv20YymSQ7O4f8/AJM08KyfO8mHniu65cuFhpC6GnRJMN5z/CmpI9PhnGl+OTpNPdehyGH9HOU0jlGYbnkXb7rMuP7J2XHApOu6UjXb1DpLxh1fO9c1033pfHLRAeiHtLb8oIFgFDlhz1/bNvuXDI7MFx1XU9/l32BI4KS4oFwChYMXMcNmm36/Y3Su+v61wzPlf74DSM8jYNxiQ/dokN7PzM00nX9BqnS8xckvOBcDs9nx3PRgrwpLV36PLyc+WJOeh6GoeO5MvD8ZyqJYP7MsHHqLte5zEtecGgcx++5I53geiIyDqKU4Ml0Q1HHcdENAyFCo1t0ODADIaAHxyqsvqfrBkgP6XlIIdB0I7hWBufDLnZIGLUpNOF/nu7PTxj1oOudc9z84+cXvvCkRA8WedLnYcb++3l1QZ+nwCONEOhBtT7bdtB0HV3Tg8/358brOFXSeY2u679XEwJd14Jjq6c/JxzzrteqTyqfRAkQxR4QILQPhRhkLkjsyyb2e4jCRxrA3jfzoW3+zyvQHVejaMRiQP/+dOtaxuN//StDhxxGj8pKSotLkVIyffp0/vjHOzGEzte+djk9enRPXwCl9IJQLsU+sx/PLVeCRmfNHRosHhKhG1hZEbpXdic7K8K27VuJt7USNS2SySSmISjKy2XH1nrWrlxBj4oyamv9ztbhdc4LbzIQ3KVFxy8d8Xgd75EEN3Hfg0J6hdD3onX8HAiC9GqZLwY8LzA3gqVEIfwEdM/xMAyDeDxBc0szGzfWkUwmWLV+PYuXLKGttZUtm7Yw9sjRDB92GMMOG0Zudg5OKoVmmb5wTs/TLt6LXb+gIhx/aJjI4Cao09DUyOuvv86cOXMAKC4tobZ3bwzDYP3GDbiuy/p1a4lEI+Rk52IYJi0tLWxat54333yTRx56mMOGDuWBP95FU1Mjs+bMARfaW9tpb42j6RopHNqTSQxdRzcM+g4cSJ8BA1iwcBEr162lsbmJooICXnnjDZ556mlc06Kmupranj3Jzc2ltKSYiGVQVFhIeXkZlmnhm4JeYPRlfG/lLheS3axypw2Qvaya73qJU3fJfSQ8/6VvDCL9Lve7Cl/DMFm1ajU7GxrYsWMnCP6fvfeOs6q6+v/fp902fZiBofcOCiggUcAWgw17bDGWxKCxJZYYW2KMRsRu1KixG6MRERSxg6BBQQVB6b3X6eWWU/b6/bHPvTOD6PPkl2iefMPydWVuOfvss8vaq36WBpgwTHzfD+dEC7C6ho6iqLCQAw8YjoGJCpQWtkPl3Q8CtmzdxrZt26msrMQwDBzLyXkcscB13dw8mqZBr9496dK5SyuLv/5Or6Wdu3ayZvVa6us1ih6iQcclVFwcx0EphZdxcSyLHj26U15eRlFhkRbAVcgvlGCYFpWVVaxeu5rahsac0aGVMUApoo5FoBSB59OlcxfKy8toU1qM8nwwLK3UmPrabTt2sGHTRmqqa4iYtg7NDAX1QFQuV0z8AKd/dlMAACAASURBVM916dKlM0OHDNFzFIieHwgLgTps37adZcuX5wTorDCcZTRZJV4pRTrdREW7CoYPH47vemRDWwM/QERhRxx279rNl198QTKVIhqLY9s2GU8XflVGs6FGKUUsEqW4qIgDhg3Rikbo2UIFGKaF5/s0NSVZvGgRQRCEtlkjNEQY+L6nDT4YuF6GaNShvLyMvv3649h2C6U1a6gISKbTzPt4Hp4fEIlE8IIA02hWfrPw4J7nEXFs+vXrR1FREYlEQisOloXyNX+3bZtMJsP8+fOpr68jFs/X/QwVXc3+Va6AL0Dvnj0ob1tOYUFRq/2R20rfYmhYlr5VGN59Csh/OEnLP/dYnMbX2+r/Y2b0G7wp/3BTSgtZChPTMli/cRNvvPkGGzdtJhqLc8jBB+OmM1x15dVce82VHHDAAXTu1JE2ZW0IfB/HCS3I+3JA/m0UoOu/KVFY2gylFZBciJygDIO6ujoeeuhhFixexCUXXcLw4SNwHIea6mpqa6tZ8sUXzJ/3ESNGjOCsM88CwA18DMMMUZcILaHNLvjWpK1iYqARmVq445VSun+WBYYunmcYRosQPiNnQdyzbQU565ltmLz73iw2bdrExk0bqWtooLC4iIEDBtCmbTllZWX4rsfK5ct5++03GTV8JKNHj6Zv7z5EYtGvCs57Y/VZVz971gcxSaVTbN22hZf+9gqLlyzjggvOo6ioiGQySXV1DdU11dz3wH2IAUOHDqVb5y4M6NefRCKPzZs388477/DGa9O4feIkTjn1FDp27MhHH83lqmuu5Te/vYmTxo9nZ20NnufhKxUewrqQoQEUFhQw9eUpbNq8mR5duhCLRJk9ew4/PPVUitpXkEom2b5tO/V19WzauIHKqt0YgTBgQF/OOvNsCgoKAO0V048vuK5PNOLsZTYl5wFrHWbTnHPz1Wta038MT/23k+Ss7rquixUKsfpbpcC2TXbvruTKq66mY+fOdOveHdtxUIEik8kQj8dRoggClVvDycZG7r7tHv789J849rijQUJPh2limQZVtbX87re/Q5kwZMgwDAx8z9OeRt9HDCO0SgfEIhF27d5NTWUlI0YM58QTTkCJwvc1Qp5t2SRTae6+9x4++HAu5/zobHw/wM24GgzDNAk8Hytq4WVcCvLz2bZtG421dQzZfz9OO+20nOIFgAG1NXU8+fRTvDz1VS68aAKpVCpn8DIM7QWwLS1oR22Hzxd+hoXJyBEjOOWkk4g4jhZ4lcKybT5duJAPPpjDe++/z6knnwoShhmHnmLJhScKyvcQJbz/3kz+cNutdGjfnoLCAoJAcsLx6tVrmTFjBo3JFEXFxdi23QzLTeg9MnTbWa/Ss08+xV1330m/vv3Iz8sHtGIXBAGe6/HU00+zev16unbtSkFBQThfVijQR/B9HyyTaCTC6pUr+XTBZ9x28+84aORwRCkCFWBiYJoWq9avZ9orU3n/gw/5wVFHUVBQgOf7+J7O8UwkEqRTKaKxGLFolC+++IKdO3dy8YQLGXXQSJSS3FyYhsHatWuZNet93p89m2OOP55kUxMKExUE4VzYoTfGpbioiCVLlkAQcPz44xk2bBjRSASlAgI/IBqLsXbtOhYsWMA7773L6DFj8VVAJuO28KxkvTdCQUEBa9esZcWyL7jwZxM45HsH5wBFWvL17yK/Zl8dkH309SR7vm1hLeGrzoj/6kMyLEToBdrl6sQcXN/n008+Y86cD/jN9dcC8Oprb3D00d8HMbQ7O2RisXhEb/R9Csi/jZTSB5zv+9iW1SKEQPACH9txcmEVNY0NfL7wc5586hkOGnkQ3bp3Z8mXX7B02QratW3Dj84+ky6du+AFuuJ4YVEhEdP+CsCrCgIteIRhTUbWwxEeFlYLL2Q2fMqyLFzXxTR1voVSOg5ahxmErnqE7dt3snnLFqqrqujctTO9evcmZjsECNVV1Rx25FFc/LMLGTR4EB06dcJ0bKKRCLF4XLvhDRPfzZBKNvHOW2/zwvPPc/ttf+B7Bx+c63/ukArDSvYkEcH1XKLRKKlMmng0xoqVK1n4+UJefuklRh81jpNPPhnHtjFNvfYt06SxsZEH7r+H7dt2cMvNv2XVylW88MKLzPn7XLZuWMsxxxzPXXfdSbt2bSkqLMKyTT76+GOefvpZikqKOefHP6ZT1y6YlkmgFK7nkQwhryOOQ3mbMubPm8dHH33E9Fenc9CIEVw0YQJty8rJ2EZO+AwCRSaVxLAMKnfsZOSwYUx77XUG7z+IHl26Eojw4d8/ZOFnn2GYDm3KSigsLKKgsJBOHTtSmJ9P+4oKgNCyrsO5srHX7H3Y9ikg/79J+9iCIMA0tTU+nUljmKYGGMDAF+HuSXdS01jHySeeSuduXbVl2NQhTLZl43puq/h8x7ZZsXQZ119/HQ/cew99+/SmsKQEAAu4deIdvD9nDrfcegvduvVAKSHwff29pb0KpmWhlI+JXgsfzJ7N9dffxNNPPsaIEcPJy8vHMi1WrV7D3LlzWbl6Feeddx4lbcrJpDPh+aANCY5j4/kukTDsS5TwzltvMvXll7nm6msYM3o06UyaWDTGqtVrmT9vHus2beDoY4+lS4+eWgHJneIKEYWJoRUxPyARcXjt1Vf5ZP4nnPvjc/jeqO8RiMIyTLZu38H5P/kJR/7g+wwZOpRBgwbjub72FFmaf6msrICBaShs02LWe+/x3lvv8JOf/IRhw4YST8QxgLrGJs48/QwOGnUQp515FgWFhQChpyEMpdIPCaKNGZFIhE/nzWf8scdooXv0GK20mAbpdIY7b5/Izvparrr6Gh2qRVYh02GyBiEUuamNQk0NDWzbvpU/P/wIF1/8cw4aMRzHtrEsk/r6eibdex+3P/og6z/7Uvcn9J4QGjZc18W2bJQIEdvGTWdYu3YNLzz/F4484gjOOuP03GjvrKriT3/6E3PnfsSfHn2EgqJCmhpTui9hMeIgUIAQizpYpoXvedwxcSIRx2bQwIGcd86Pc6FSS5YuY8aMGSxfsZLLrriMzl27kkynwvWmcp4j0zB1PbJYDBHh4T89RG11DVdechmdO3fGcRyampqIRqO5ELtvWwnZp4Dso6+n/0WOxL/QifCfTdL8j2FAXVOSJ598gnVr12OYFv369WPevPk4BkyYcCH7778f0WgUCUIGkdU79ikg/xT9MwxTlI6ntixtmRalhVDDNFGhK3v9xg1s276dzxctYs2atdx/990AHHL4Ufz2xhvoP6A/efl5rFmzmoULFzJ//jwKi4uIx+NEnSiRaATTNEnE4pQUF3Pm6WdgGjqOl9BKKiKk3Ay2bROzvz5KVlpYTZPJFHV1dXy5dAmbt2xl44YNbNm+HREhnXGJRiN06FDBRRMuonunzjz34otMmTqV6669lgEDB1IXhmX4SmGZJoHoWHLHtnFsmwWffMq4I45gwcIFDBs6rNVYiwhmlgO0CDUTpbDs5uKCyhCWfLmEe++9l0RePt8/8giGH3EEFrrooJtO49g2BXkFpJJJ/nj/vbw7cxYLP5qL7/s0NDTiZjL4fkAiEae4uBgVBJimhWEZrN+wkUWfL+Lkk0/k8CO/z+D99qNz1y4c/v0jqWjfnpLiEgShrr6eLxcv5tmnn+HDDz/kql/8koMPOYR+vftQV1tLE+jwlkCvhVgshuu6RB2Hl6e8xPyP5/PjH/2IHj178vcPP+T16dP53iGH0LFzJ5YsXcqunbupqq7BVAGJaIS+ffowZMgwhg8fTnFRAUplIXyzsfzhhP7XM9F/nnRSuK/DopS2JAfZvArTINWU5PZJk1jw2SL+8sLzeIEfejm1AcIOw5oQwXC0ABf4Po5lUZjI54M573PDtddx5113csQRh7O7spI33nyTX95yMwvnfEA8kSBQWrQXpZWhSCSC6/m4nkcsGgGlsC2bpvpG1q5ezbgjD+OVV1/j+PHHU1lZyUMPP8yKFSu5deJE2rZtS1MqFYbc2BhA4Hu5nCPL1B4My7Roamxk08aNPPzAHznttNM4/ZRTqKyp5aEHH2L7rp1ceNFFdO/Rg/rGRm0ZN7RyboQeXp2nYeOm0yRiUYIgYO2aNTz9+BMcOOwAfn7RBHZW13DfvfeQX1TCuGOOpmevXtTX1+fC3LLgFb4Kcpb3iG1hCMSiEe6cOJFkUxN9+/Tl5xN+BsCvrr+ejZu3cN2vr6VDl274QYASwff0c9phkVSFgqyxxbKwDJNnnnua5UuWcPXV19C9WzfWrF7NGzNe59fX/IoFy5fTrqIi9C75iGg0SsdxcFOZFl5jwbFtQHhj+gx+es7ZLFj0Bb169WTTxo18MGcOVQ2NnHzKyXTu3IXGpkZczwvzYbQnLBKNaK+X72OZJjEngudmeO/dtznvzLP4+NPPOOjAA1i2dg0ff/wxO3ftZszYMfTrP5CGxgbtQUmncyFdIlpJtWyt6CSicTzP44M5c7jhlt/y6P0PcNTYQ6lpaOAHR/6Ak049iaEHHMDIUQeTyqTwPB+Fns9sjpBl2VrRDF1Ijm0zbepUFs//hJNOPJEjjjiCVCpFPB4HwAs9eHsDa/hX0T4FZB/tlUQECUKEiTBp7OvQFb7TfoX/7vXu3xTx9w1Wxn/2SXJKhG2RTGXYtnUrd9w5iV011VxwwU8ZMGAAHSsqiEZszv/xT3juuSe55577GDtmNMMOGKahlUylhSkr8k/25r+T/iVILdnkQp08oeNvw4MrEo8xadIknnn2GZYtXca48eM55uijGT58BNVVtRz7gyOYv3AxI4bux7LVq/jV9dfTprSUy6+4At8PqKquIvADdu7aSTqVZu2aNXzw4Yf87NzzmXDhT/ADwbYMli1fzty5H/PKtGmUl5draF/DIBqJkJeXoF25rntx8oknUd62DMMw2Lp1C0888RTvzZpF+04dad+hA4cdeig9e/cjryCPWDzOurVrePOt11kw/1POOutHvPDCC1xxxRV07dqVkpJSvHAN+ypAocMJbdMkL5EgGo1y5RW/4Lnpk9mxbC0lBYVfiRlupYCEYRPNibzaAre7qpKpU6cSjccYNuwAunXtSo0oGuvqcRwHGx3bXpTIRwLF3178K1defyMN27dhGgZ2Fl1LCVgGyvNygpMYugaP67nMmfMh06dP56EHHwCge+/e9Ovfn0PGjKFTl868+JfnefO113hh8svU1tYyd+5chg0dyqU/v4SdO3bgRSJh+IfKhbiZloVtWRQV5nP/ffexfPlyqqqqSSTi3HDjjXTu3BklQiaTIRKJAgaN9fVkmpp49dVXuf5X17Bx02Y6d+5ENo84G97eIpVmH/3TpDex53nYTlTnXdg6QdfzPSZOupPf3XADy9aup01ZGWk3E4LQGbieFh6diC6sqaxsc4JtmCjXo31FO2684Xrqa+s4+HsHk2xq4ucTfsbKTRspbdOGhqZGMO1mq7NpkkmnMSMRHMvGDzwcU+dS2IZJfn4+f3vhL8yZPYdTTzuNdWvX0pTKcNCoUQwbfgB19fUYoQcl65G1wz56rqsVCNEJ3rZl43secz/8kLNPOZW3Zs1iwYIF1Dc2MHrMWEYcNIqq6ioS+To/wAs0mIJlGmGamIHys2AoAfGotpTPnjmT0088iecnT2bBggVs31XJHx94gLSbIZlOYVs2lmVrD20YXioaXUXLDApEBVgG5Ofl8c5bb/PYY49x8kknYZom9/7xQebP+4hMJkPKy8KEG4D2VBhh3ochkkvcd12X4oIiojGHV6ZM4eO5H9Gvb1+qq6pY9PkCHn7oYaKlpdTXN+jk+9DfY5phjo/SEQi2aYV5PjpM08u4THvlZT777DMOHTOWtWvWUF1Xxy+uvIqOHTtS39hAoAIsx0EBgVIhMIdOXs8uQQuIOA6ZZBOrV67ixutv4M477+TFl/6GYVv87KKL6NmrN7t27SaeFyeZTBENx1uvRsAwSKdT5Ofn46bTRCIRkk2N7Ni2jZtv+g3XXvMrZsyYQXVdLVdc8Ut69Oyp1x86tdC2ba0omVrR1EAJFkGooCciUQzT5NE/Psj6FasYvN9grrrqKl2gtQXIwLdJ+xSQfbRXCoJAM+8QjSPrjmsJEdgSPee7om9DAfna9v4RCgXX3ZXVPPrE48z7ZD6vTZlCQzpDKp0hlUximxblZWXcf8/dTJ48mcGDBnDdr6+jV6+emFYuPfGf7cl/Jf0rFJDA87FsW1tEVQi5aWnBZffu3Rx55BH06j+Qm266kf6DB+GF1b9N0+S+u+9hyZdLGTFiJMuXL+fIcUdy4PDhlJaWksrow8Ox7FyCZcSyqa2p4YTxJ3DB+efz05/+hM2bNnH7xDuoq6/jqquvpk2bUqpqGmhsbGR35W68TIZN6zew8PPPGdC7N3/4w+8BmDlrNrNnz+bQww5l7GGHks74NLppDNMg47ooEfLjCRKxCB988AFHH3oYADVNTfq5A0VjMhWGoejwhlgsQiwWw/M86uvqOHDYgdxxx0ROP/VU8qLRr4z3V+AeQ0HEdV2cSAQD2LZrN69Om0bffv3o27cvEceh0vcwlCIajeCYFqaAY1o01tVz4XnnMXPWu9TXNhCPxzTKUDYZ3zAIPA8zYmOYoAIQFSIPWbmfsHbDRp5+Rns65sx8D4AfHHc8d95xB4MH9KemvoHHH3+cqS9P4cmnnqJf395sq63X4R8htI0KAlSgyMvLw3ZM7pw0iTsm3c7TTz7L6LFjKCktpaqqikgsnktslVBojZk2tuNwyqmn0a9XbyZNmkgsFtVjxh4KSPMI8lWIvn184X9FIogEoXW7Ocl/+66dLFu+nAf++CAT77iD9h06tRLulTSHD2VcX3stlItp6vNPPF8rDl5At4q2TJ3+OiePP56fX345p5x2GgceNJLKyhoiUYeU6+r7h2GTEcfBDb2Ege9jhZ4LUwQjgK4V5Ux59XVOPfF4TjvjbG69/Ta6devKxq3bwTCIxGNggKeUXjNK56okEonQs6O9IrahPauZTIaZM2dy7g9PZ+CI4bw6dSpt27ajqqaWaCxKXUMDkVgUy9K8zvO80DugPSzKDzQYh6ALjPoBO3bsYMR+g8AoYs3m5cTjcW2cMQws28ILghz/aLaah6GGIkgQIEFAQX4evuexa/sOhgwcCMCGbZspbtOGhoYGUr6BYVqtjJ3ZsFgJc/Ms08R2LBrD5Px2bdty18SJ3HzD9dz/0EOMPfxw+vbuzfaGuhzKVA4MAHJJ/6ZhIl4Ij29ZOJaNZRi0Ly3i+t/ewptvvslJJxzPmEMPY9jw4VRVVWFYJpZjk8pkNES5beP6QU5hSESjuJkMlmFgAlHbol1RMb+/fSK/uf46zrv0Un542mmMPOgg6urqMAwjDNtWxPMSuK6b648SIRGN0djYSMSxsUyTvLw8otEor736Kj866SRo0wWp3Eh1U4rGZDKH0BeLx6lrbMCJRkJULwvL0qFcnusSj8dJJpOUlJbi1tTwxcKFjB8/nvXr19OtWzdAgyZkr/u2ULCsm2+++XBgzL+85X30f5qy6A97KhDZzw3TxLIdIo7NsuUrWbpsGSLQpqysGc2hxXXftUfkf7qbUqH10jSbofdCJSGbu5JNbjMNHfPdEhc7K0TkEnm/QYGREKXIMEyaUkn+Nnky/Qb0Z9To0dQ1NJDOZLBtRzNQ0yLjZdiwYT2+7zFm7Fjatm2L0NzGPvrX0D+6JrNKdtb6k90b1dXVPP7UE0x+aTKPPPFnunTvRsZ1aWpqwvM9MhmXY8aNo7KmmqsuvYSLLruE48aPJz8/n9r6Oh3SpBTJdApEcDMZPN8jkZ9Hrx49mXD5LyjKy+Ptt99h1KhRnH322fTp1wfHiVBcXk6Hjh3p268vAwYOYMzoMZx80kk88+yzLFm+HDfj8sWXXzD60LEMPeAAqmvrSbkZMr5LKp1BTBMFZNIp/EyGspJS3p0zh0MPGc2Pzz6L3v36kZeXR1mbcpxIhIgdIZ1Ks2vXTt56801eeOEFzj75FM4880wuu/QyEtFYDv7xm8ZZJBuHbyJhYqgfKNasWUM8HqNNmzbkJRIEBhrCUwkxJ0Lgekx5aTLjjvwB69ev5qorr+bo7/+AsPKI5j3hvJhOiLgTwp5q2NLQoWhoK2BpcTGHHzqWc845h3POO5+fTZjAlZdfRrvycjwR8mJR0qkU0159jR3bt+vkVAAl5OXlEXEixKNxCgsLWLVsOX27daVP37707N4TwzJxbJuuXbviBz7iiw4RCdGR8BWBr/N2xowezVvvvs3I4cOJRiPEog5BoEJgs72s0698tM898r+ikH9LoLTXIAyhNE2TWDTK1GmvsW7DOg4acVAu3MoIlQzHskmHEMyBH2A4OtY/CAJM0Rbtgrx8PvpoHp/Mn09xSQkGBm+88QannXoqmKYWIMM2zazhDq3kW5aFbdvakydgGwbxeJydO3Yx/bXX6Nq1O/X19VS0b09eXiGFRYVaOUJDyRpoYd40IBqN6qRvPyAIdM6aHcb8b1i/nit/fS0njT+BqqoqevbsSTyeoLCoWAuz0SiB5+f0XDMbyiXg+R7R0GBgWRaxSISN69dz71330H/gQHZWV9Knd0/6DxiAGQqmOtxHJ//bto2JGYZgBho1SzTwQ8SxiUdjLFu6lLffegvTtunctQupdJpR3xuF62YQ0bkKhqGVNZQOnbNDZcY0DRBw3QyObdOuXTu+WPwFr706jfYdO5JxXXbu2MHI4SNIZcPrWhhLDAAlIXoUOc9qVmFAKZavWs2TTzxBWWkJO3fuAtNgv/2HEI/HaUomUUoRjcVC5cHHNK1cbqDneSCChYFlmEjgU1tbz7lnnMtPL/wJny1eRMf2HejTpy/RWIxMOqPhc63Qhyw6B840TcTX3lc7BKuI2Jpn1NbUcN2vr2fcUeNYt24NQ/YfQjQWIz8/HwlR4NKZjC4aq4RoJBJ68z0MDBKJOBIE2I5DPBZj1ttvM3vWLDzP45JLLsnBU2eRyODbk+/2KSD/xZS1MrQsSpb9XIngieKRhx9h+ozXefrZ51i+bBkFBflEIhFKiou+Ah+YvfY76fvePsz2xcjimxsYlhEKJAaYsHNXJbsrK/EDn7QbCmmAZVohFK4WnLLhHrnn+YbHysGlAnWNjbz62msMGDiQ/fbfn2Qy2QrjPGI7zJ//MZ99+hkDB/RnzJgx5OXna8EJhbkvB+RfRv/oWhQEP/ByyZ4AmFBbV8/4Y48DYNJ99+KHUIamZaHQCks8kWD7ju1M/usLDNx/PwYMGEAsKyQEWdx2nYCsQmuhaZh07NCeDWvWcNfE2xl3zNH88IenU1FRQWVVFYiQDEEKMm6aZCpJOp1GgMGDBvHc88/yyBNP0LdPXw49/FDy8vNpTKbwRRsWzGwivWFQkIiTF3F48a8v8OzjjzNr1my69+rJe2+/wyN/epSysjKqKyu5//77ueBHZ/LoQw/x7sz3Kc0v4PAjv88J48ez/6CBBH52fFqPbXNRLELPqNGsyGHgKUUymWLN6tUECMUlxeTl5yEYFOQliEejLPzkUyb/7W9c/6urOeOM07npppu45JJLcBxTCx5mi6RtMwfoGybum82lALLzKc1FugwD2pSU0La8DCUaVjkbdmFaFoMHD+Svf32eOyfdwZ8ffoiH7r+Pu++YyNLlK2moq2XlymWceOwxXP/b33Lr729l1KiDeOWVqaxavpxx48YRjUY17KphYJuW5jdKx+ZHo1HK2hQzb9481q5ZS4cOFbQtLw/7qELoTQ2DamQfoEX4Wuunah7vlnz7u0Cs+c8grXlmoWdROjQm4jgUF5XQqWNHLpkwga7dezB0mA5/9TwX0AKyFnoVJnqNoBSGEhKRGPnxPLZu2sCoA4cxcsRIbrv1VobuP4RrrroSTynGHT1Oe8tEexEMQyNaqUAbngwlWAIS5pRELJuG2jp6detM9+69ePihhxk8aBC33vYHtm7ZxMEHH0IsESOTSWuFwLRCAVrlatJEIxFU4GObFtFIlNraWi6+6GIKonFefXkyAwcO4ueXXoqbyjB8+HASiUTO4+FYttbWQ7ALQ7TQKSF/y4sn2L27kgceeIDPF37Oy1OmcMCQ/Tjz1JM54ZRTyYvHSSQSZNKZ8DrdVjZs0TKMHEqcZVjkJxJ88P77TH/1NRZ89hkPPfggxx53DKccfwL7Dx1KRdt2WHYECQTLsAir72CECFhZAT2LdNampJRFny/i0YcfZuzYMVw0YQLtK9pz5eVXE4s49N9/MNFItDmXDzBEQ+waaJ+iaWjkKdu0iMairFm1iu8NH8Z5557PFZdfRof2FUz+20vE8+P06dMbE61seJ6rQUJME0M0LzIN9LoTRcyJEItEWblsOeMO/wEXXfxT7rxrEvFogqmvvUZ+XoLu3boRi8XIeNpjIoHK9S0b+meFKGGWYZEfT/Dl4sU88Mc/ctCQodx1x+107dSZk8cfy5gxh1LWpg15+Xm4notjaeXaMsIQ1XAMrDDMLBqJUFBQwJLFX3D3XXcxZPBgbrnlFioqKnLrI1ubRoXRAN8KbxGR38s++q8jpZQEQSBKqVbvRUR8z5PZc2bL+RMmyPdPHC+z538sqzZukGkzZsjYI4+U48afIK9OnyENjUnxfV9835cgCFq19631O3zt+SxKKZFAv1SgxPf1K+P5EoiIp0Q++OhjOeWMM+S4E0+SC342QX5+2eVy/k8vlAk/v0TWbdwsadcTP1Diur6+SfA1N9yjL7n7i8iWbTtk5Ogx8tdXXpGaTFq219XJ5soq2bhzt2zaVSlV9U1y5bXXyoDB+8ltt/9Bqmqqw7YCURJ8G0P2X0HZOWj5+kcpyO4FEVHhpC9bvlKeee4vAsjNd0yUOs+VzdWVsq5yp2yo3i2ba6pkY3WlLFm3Vi6+8pfy8aLP5YFHH5HLr75a3pg5UzwRqfdcafA9qWxqlNpMWlJKSX0qJWs3b5bRhx4mk0zDFgAAIABJREFUEy69XO66+1657PJfyNszZ8r23ZWyu65ONu/cKet275bVO3bI+srdsnbnTlm3Y4fsqKuTNVu3yImnnSaA9OjXT16aOlWWrVkjjSqQnY0NUplMSa3vS2UmIxtramTOJ5/I5Ckvy/5D9pe//PV5SaZSIiKSybiyfv1GuebqX8mJJ5wkL02eIlVVNbK7pkZq6hokmc7k1ngQBOJ7er/vOc5KKXFdN/ydknTGldq6Bpl0511yxVVXy/EnnSznXnixnHb2j6Vzz95SWNFeRh56mAw/eLRcfPkVcvRx4wWQyy+/Qtav2yBu2hURES/jS+D5ojxfVNBifiUQXwLxwlfQcpOqPdZDyBd8z5d0Oh3OdRC+mq9LpdNS11AvVbW1sruqWpavWi1z/j5X7rzrbrnm2mukoaFBREQ/v4i8/sYbgpUvp/7wdPnNLbfIY08+I+++/4F8vmS5rN+yQ2obk1KfTMlvbvm9APLkU89IYzIpmYwrrutL7tZKcnyr5XrO8lXf93K8WSklyWQy1w8R+U747n8UKREJ10t2XD3Xk0w6I0EgUlvXIAMHDJQfnXeBLF66TFwRSXpKGtKeNGR8qXN9SSqRJhFpEiVJUVLV0CAvvvyKADJlylTZvn2HiOg58HxfANn/wAPl86VLpUkpaQwCSYqSlIgkRaQxEGnwAql3PfFFpK6pSf702OMCyFVX/yrXnojIm2++JWNGHyrX3XiTLF+zVjwRyYhIQ8aXhrQnTW4gTZ6SjIjUe554ItLguvL4M89IQYd28vAjj0jKzeTamz3nQ7n++hvl+t/8VuZ+8qmIiDQpkSZPScoXafJF6jKe1KYzkgzvlQqUPP7Ms9Jz4GB56ulnJJlubu+LL5cKIJf94iqZ/sbbIiKS8kXqU640KZGUiDQpJU1BIMkgED+87olnnhVA/jb5JdldVZlrb+v2bQLIKaeeIlt3VUoqEEkHek5qGlNSn3Il6YnUJTPS6AaS7clfXnxJAHn2uecllfFERCSdzsi2bdsFkANHj5adDfW6P4GSeteXlNLtZkSkMeNLylPiicjajVvkpVemyYABg+SBBx+WIOQ1nufJunXrpKBTFzHicdlZVSMN6YykAj1ujYFIY6CkwQukwQ+kwdftbd9dKe/NniO9e/eT4447IbculYisXLtWfnjmWXLgyFGyZNUqERGpTqWl0Ve6PV+3lxSROlfz34aMKxdfdrn0HjBITjz1NEl5vqRSmpdNnvyKnHfe+XLwmMNk8dLlIiJSn/bC631pUrrNeteXdCCSUlrS+OlFPxdA5s6dK7W1tSIikslkmuXAkP98m7QvB+S/nCSM7fM8D9u2qa+vZ+XKldz1wB8ZsN9+XHbZZTphLeMSi0bYsG4ds2fN4s47JnHUUT/gz4/9SWNI53JQW1YBbpnV+6/RnvdmD5S9WAmzuNtWmFtxw82/Y96nn3DTTTfSp29f6mpr8TIu6XSakUOH8uAjj3LwqO+x/+BB+H4ASnCi9jcige0th2T5ilUM6N+XxatWUlRUhE7PNQhUAAId2pVx9NHH8v47s/jzE3/i/PPPxzJMPC8T5tp8q7VB/58n+ScswTr5OowNRsdsT3/9de6++z7mzJ7J6o0bKSwtIZlK5pJCE7E40UiEZ55+mo/mz+PpR//M2jVrueHa65gx4zVOOeMMLNumd58+xGIxSktKKMjPZ+uWLTz2+BMcfeSRPPTgHwF4+513uPWOSZz743P46bnnkvR9VBgPretImIgKqKmr4aTxJ/LZ3Lls3b2bVatWccUvf0lxQQE33HQj++8/hHdmvsfyZStZtXIF69at4/OPPwLgzDPP4qGHHqSosAjTMpFA9F4x9LNbdng/aZ2fkKue7vlYjp0Lr8p6PrIFrnQ4gsGyZSt4afJklq9YwYUTfkbXLl3o1q0rTakM999/Px/MncuYsWO54MyzuO2221i9ejXXXfdr+vfvR8eOHUBlw1bCAp0YYbIwZE2EKjvn4VyZe8mTEJHmdIow6SIbZpqrNB22QtZTijYM63Wk0dAkRPjRKGn6ui1btrF8xQqO+v4Re9zVpP/AgXTs2JFAFMu/XMYrU6cwcNAg8uIJDENyYVdKgZlLmrabC1WGfDSVSukidJAb71wM+77K6l+l0HKc9dD5nqfhqQnXQojS9MknnzFy5HAOHDGSHr166URq28LzAgLlEXGiKHTVaaUE5QdM+duLHH/8CUyZMkWHyYTVrcWADRs20LN7D/oP3o+hBwzLhRDpiugGSmnYV0SRiMVobGjgrXdm0adXDz77dF7ovNd7USlh165ddOrUgYGDBnPAAQdqNK5AYZiWXidKkXY1dGs8Hqe+ro5pkydz1o/O5pFHHqEgrIuRHYrVq1fTp08fikvbcOzxJ+AHARbhmjJ1yFQ6k86Fd+3auYN33nyTSy65jBtvupGKdm3xvHDtm/D739/GvHnzefPNtzjn3HPwXBfLtDEjOgwsk0ljGqYG0QAyqTSTX3qRxx57giOOOIwePbrjedqbats2zzz3LDNef51dVTVUtK0gHovjBi7KU5i2CYbmfVnvtGHA8888w6WXXcEVV1xBr57dc6HWSgV8/vkXXH/9dSTdDO3atdO1XZQOebQtWyfxZ1yUCnBsm23bt/Lu228xadJdXHPNVa14GobBRx/NY+yYQxj1vUNo16GCRDyBHwTYdoRoVIMdeJ6HIEQdh+3btzLznXd49NE/c8EFP0ECD8eJoAzdx7feeodjjv4BQ4cPZ//99ieZShFLxAl8XbA1y2syXorCvAK2bd/G2zNm8Mijf+aoo46ie7cuSKDzNKLxCFOmTOX++x+gtqGBIUOHEAQKP/DDApbN56Jpat7SUFfHtFem8MADD3H++T8mP1+vF9d1iUQi310iuuzzgPzXUdZbISLieV7uc6WUbN++Xd5991156IknpNrzZHNNTWh53Skbd++W2nRKKuvqspqFpN2MBF9reW7pRvjX0Dd5QJSSVi8RkS07d8p5EybI2KPHyVtzZsvOhnrZUl0l22qqZXtVlTR5npxy+ply7IknyavTp4uItgqLEnHTXgs3x1dv3soD4vmi/EA2bNgkB406RC698kpJi8jOunrZsrtKdlbXya6aetm+qzo3ds8880wLz1P2tY/+fRRIEHgSBH5uHX/yyafyh9snCiBPPPecJJXIjroG2VpTLVtrqmVnQ73saqiXXoMHy5/+/LgkXVcCEZk+fbqcffbZMuzAA2TQ/vtJ2/btxLLN3NwDcsKJJ0gq9ESIiGzavFkuv+JyAaSgXRs57PtHyClnnikXXHSR/H7iRHngkUfkhptvloqeXeTSyy+T2sYG8cIFuXDxIrnn/vtatQ/IkGHD5LQzzpRnn/+LfDR/rjQ01eubKZFkY5P4ricSiChfiZv2cpZ5Pwhaez58X1qu0ZaeD8/zxPM8aWpqkozrSSrtysxZs6Vf/0GyZOkK8URkR1WtbNixS3Y1NMkHn3wmdz/4sACyePHiVjPg+75k3IwEqpk/NXs99r4dv+6Vo+wHgRLlB+KlM9o6rkQCv5kXBiLiq0DfM/QqZD0R6XRaWzD9QHtk/NZ71feVrFmzTl5//Q25//4H5bLLfiljxx4uIw4aIStWrcw9S65LSkkmtNq2NDJ6XiCeF4ivsitSxPWCVp5mfU2Q61fQoq/7KCQlray3LddxdbX2Ot96661yWuhFjEQcKSzMl1gslts7kWhCErF8yU8USEVFO+nRo4fs2LG9VXtZD1ogSv7y4oty5o/OFkBs25T8WELyonm59tqUlknEcXLvH3vsMdm0aZOIiKRSKUmnk+L7nigVSFNTk7z0krbwxyK6TyUFxRJ3ornrS0vKJNai/T/+6WFZuHiRiGhLtijJrVUv48lbb70j7dp3yv2+KL9QbNNu0b82ksiLS5i2Ir+5+bfywYcfiojmFcoPxG3hCXn77bdl9KFjBJ1uJUUFha14TyRiSyLRPJ5nn31W83z4Qe6Qzq7bqdOmSdduXXO/LyzIl3gsnntvmabEE7EcHx17+KGtrhcR8b1AvIz2ucx44w3p0qVL7vp4LLIHfzTEtiwBpEuXLnLuuee28ASkxPMy4vuuKBVIZXWV/P2juQJIcXGx2KYjBXkFrdorKyuXMPVMALn00ktl48aNOd7peRkR5YuIkvr6elmxYkWLvsUkv7D1+BXkF0ks1jzfTz75pKxZs1pERNxUWpQfaP4tmresWbNGYkV6PSRiCSnILxTLsJrnw7YlYlvihPGrN910k6xdvUYCP2jFm1rum5ay4rdB+zwg/4Uke+RtZK2BIsKOHTtYumQJyzZs4KQf/pAgi/QTJoFFHZt0MkXX9u0ByHhurormXtFcvgMPSPNzNf8mCAKampq47Y47eGPG60yeNpWS0lIEcD1XFw70fIqLi3n37Xd49tlnGX/scZx/3rk4jo3vKwwBy96LBWBvHpDwTcb1qK6pYeKkO8gEHueecx49e/Rid+VuVq9ezUnHHc3RxxzLKSefwsiRIxg0aCCB52PaOgbctL5aSXkffVcUALpatmlaBL7Csk0aGhp49LHHuebqK/l8yXLK27XN2d9raqpZtXwFp55wAstXrKJf397NSz4kXwU0NDQQ+D71jY2k02kSsTilJSXkJfJIpVNEI1GciMOnn33GzFmzWLN2Db7nk2pswvVcmhqbaGpsxFcBvfv04Z7776O8tA2uryvxxpwInufy5ptvsvTLJRwyegy9e/ehoqJdq3QNX3kEvoYAtWwH5fs69yAbMxyxEAXNWAjaM2AY4Hsutm2BERY/a2GtT4cwkaZpMv31N1i0aBGbNm/m3gfup76+CdfNYEUcRISysjZs3ryZYYcdSXL9alSYqJ3LlbF17LHneUSj0eY8hz1mq5UXdC+zaXzdlwZIiDxj7lFUzDR05fmWPNJA55n4nodtO7kY9yAEunAiUYxswfqvYXOe62JaFmDmvLJAzmrreT62rZOY/TBHqLa2nk2bNrFixQo+mf8xlZW7KSws4te//jW9evXCcZxWnqh91ExZj13LeRSR3JrKWrcbGhp0gUpTF+FrbGygR7ceTJ8xnf0GDyUSFh9NJRtpU1ZGXjxBJpPGiUSwwgJ3SgSlFI5ls6u6ilQyiWWYOKZNbW0d1137aw4eO5pzzz0X101rq7sToaSkhEgkQhDoHJQsKpUgWKZNECiqKyvxQqSmvFgeW7dt5fFnnqJ9RXvOv+ACfN/HVz6WZVJaUqKLzKnQOyaEXgMTTAM349HQ2Eg6kyEIfOLRGLt27uKll14inUlz9TVX4yt9L9/z6NihI47j4Hu6CKKBRRBkq7pb+Erhui5VlZUYCuLxGJ8vXsx7773HqT88jYqKCiKRCKlkEgS6du6CaVu5vSeh98gwDP25CDu3b8N1XUAjPjU0NHDnnXdy+umn06lzJ/Ly83N5dRUVFZhYrfKgLMvEMk0818eJ2mzfug3P9yD0tKxbt46HH36Yww8/nIMOGkVxcZGus5FIEItFyc8vQCTA873cGCqlMG0H27TYtWtXyKt05fjPFy1i2rRpjBp5EMePP56GxkZMA5yIQzwep6ioCM/zcBwr51XIRYmIsHt3NZ7vaZ5nGCxftoLPP19EQX4+4084Ad/PkE6lyM/Lp23bdgSBh+e5xOJxfFcnkquwOKMg1NbXUV1dTUFeEb7vs2PHDibdOYlTTj6J740ape8dekQqKtqFNZQ0zLHv+znY9++K9sV77I32lHKzAsVepN9vOnT+r1IWOUYpheM4ulJrForOcXCcCJlMhnQ6RV5ePr7r4mU0JKETLta90TcpB/86ktz/jezdRIdh5GD2gJVr1zBn9gcoFFNenUZZu3akUilSmTSGZRI1bSKxGAbQoX0HCvLy+PTTTznyiMPp0aM7gVJEnL1sj695OAmFFifi0L6iLRPvuIOjxx/HQw8/TDQSxTSgrraG5/7yPIceehgd2ldgmgaB5zeH2HxD0bl99O2TFlosDQQQVkUPPEVeXgFXX/VLYvE4Qwf15+Vpr2GYFqtWrWLVihWUl5UybdqrOrE4GwIi5BKLbcuiqKAQ0zQpa1PW+qaCdn+HuvrwAw9k+IEHauQqz8VLpvF8XcU7mUziBwFFxUW0LW0DKJwQOlSUj22ZnDD+BE4Yf0LzBlFoZdsQMMNEVkujyWRR4kxLH345d7uh+6+RbVSuQJntNCvH8hVYRu2u9wPh73//O040wjHHHYvnuhiGLuznK8FxbHbtrmTjps0k16/mmHHjcsK/40RRSiuBpmliikIZzQC0X9l6eygWysj25BsohMIzDCO335RkYXO14iOGDpfR5RF0NXTLsLAdCxV4YAhKtLJiOU6I9iP4YViUCvS/ttPcEycSIQgCGhvrQ3Q9SOTl6YRWVxGNOWzevJVXprzCuvXrqampIZGIU15eTll5OccffzxKKerr6rj7rrs54MADOOWUUygvL2+lhPy3KyK5CCzTRCFh2FNzSFskGsVXAWa43ouKCigu1pW3lVK0KSkGoG1ZGV06dwDR+8QsL8uF/jkRC53f7ocgDyZiCj4+5aWlSGlpri5OPB6jIC9Gh3ZtKSstCRenFiZEFEp5iCEhWlaAhHKGUgGWZVDeri34AVg2GJBMJyksKKKgoIB2bcv29vQYhpCtbm5kNeNAsG2L4uLCXHIxgCGKkqJCmtIO5eVltGQcOlTRz+17FQQ40Ui4RxWObROxHfK75OWu69unF5/M/5hu3brRtqy8lS1GI2LpubGyQDE5Y55+8A4d2tNssBTKy8uJRSP07NmdsrIy4vFEtuchv9bollqR11XNEXAiNqJ82nfs0GqEGhvqsAyDduVt6VDRntKyUn3/UIjXc6oNT0ZodLVwAAsFtG3btlV7ZW1KiTlR2rdrR2mbEkrblLSeEQmwbe1SMm0LU3dWo4QB5W3L0Exaz8nWgi3EYxHatSunbXmb3DyYpgWi14RlRSHwQ+h+XYg2CPRaLCkqoaSopEXorE8sHqF9+/Z06tRJ90n5zWibSoHovZBFv8rC9n4XABf7JB74ykGWG/BwGiWLE05YDVK0tolhIPLVhrIxuv/jhLUyof9TT/APkYQHZWt8ZxMRiEbjFBQUEvg+qaYkUdvBICwCpgcAaWHB8ySspBqOVsvHaPXJ15gv92a53MvPWnQ+WwcgvDZ0eoqIFlbCg3hn5S7e/WAmp595Nt27dWd7TSW+CiBio0wDDJOEGWXrpi384fe/Z/EXX3LOOT/SgoIiJ0zZtrH3fuiBbP6TrKwnpJIptu/cQc9evShK5FFXW4vr+hxx5JGcffZZubaCQBd9M40sJsd/t/Dw7ybTsHPKg4SCqmWbeJ7Pll3b6d+vPwCnnjiek884i7GjR3PDjddTXl5GYSKB7wcEgT4UjRAuElMX98pa+LLIRaaRrVGAXsNoJTorLIGuQh4v0sJRaWlpK36SzRkIlEbTssyw/UBb9UVrENozF8ZNS7hPLUuzfcPSVrickBAKBUYogGuhzdJoQi0Z3V6WqRUKKStXrqSyqopxx4zjkNGjaWxqyh12BpCXSLDoo7nMnDkTgIt/fqnOKQk9MWaL30ZsB8lqZtnnaEGteGyoLLTqYPhgrQ5QM0SbydY1yo2J1apN27TCOiCGzkNBdJaJ1ZrLiQi+FyAqIBKNkkqmiURsXDfFxk07CJTSho9kksbGJrZt20ZVdTWe53LsscfSr/8ATBsam5LMeGMGjakUow87lI6dO1FcVESbNm2IxWKgtJKhRNGhaxdmvPUWN998Mzf99rcUFhSQl0iwd/pG39D/m9TCYJhFjlIhVLppWLr4HOT2Ynavm6ZNKpUEdP5R4Icw9VnFPMyVsqzsugxzhNAoUnql6vUkIYR7EASk0y719fV67SmFEOQUIsOwUKFgnosVMPQaExUqE6G1nLC9TDqNH0YmZCF/9ZGofy8iGk0ptOAT8hqU5OpLiIBlGvh+QCaTyXmEgnCd+Z6nCxKaZm7vS1YeCveIKJXLw7IMExCaGptwXY9MJoOvghxfMgxD599IOEGG5J4zCHxdpdswUb6rjSGW9sS6bkobQzMZPSdK81gDo9kDaJhYYW5PWLon5wVSvo9hhoq5oWvDeJ5LQ0MDfuDnnic3foS/kxZTrv/KjUEW5tmwTO299b0ckhpBtrqo0cxfQh5lZhelaWBkeb7o3B4kwHYieK5HU0ND7pogUBo9MeuVNbK8WiP/YWg5InumZHe274dFB4MAN+XiuV7uWVWIhpWF+c1+niW7hSE0u0e+LcPGPgVkL5SDlFR6kQVKEaru2mVIuBhylhVyCU7ZSp1ZmMRvTOLJelW+4/Ngz8WkFRIjB6FpGEYOPtKxbFzX0/B1BsQiUZwWFhQ9DmH9DDSW9lce6X/SMr6un1/zqcqOPdnDQ3IF5LLPVlhYxJDBQ6itribje5r5EoY5GbqfDQ2N/O6WW3jzzRk88cRTjBg5gg4dOiKitNXiH+i3GQp5Xy5dxifz5vHW+zM564wz6NmzJ4l4nHfffoeLfvoTivLyGTN2NOVl5aGVoTmZ9H9cL/vo2yUdDwCAYZnU1dWzavVqNm/ZwmNPP0V+fh7vfDCH6upq5s+bh2kZFBUVUphI4HoBhhEqFK2EYgPDboZ0bmV93GMftqyukYWIhGbvWvYFGqMfAScM2dPWRAOsED40JydnlZvc8dp6fxqta3poKOIgFNxaCBwtxiZbLyfIFmsMa30IsHDR5/hKUVJaSmFxEZldmVDAsLBNE9/LsHLpl7w8+a8AHH7E4bpN0IXZWhx2vp/BtuxQMRIQs5USYrSon2HsMX6aF4QQlBIajrLTYpk5xd/Yk8uIQRC4OjTB1Ad4ZVUVmUwmV9MnW1U4HdZ16d2rF106dsL1PBJ5cdauWcMXixcx5bXplHTsRF48TllpKfFYnPI2ZXQtbUOyqYk777mf4487jqOPHse06W+weMkyfnHllbStaIendBhM0vdIJpuQMCTEtm0GDR1K1x496X/AARx82GEcOmaMLkrXwhDUrIt9CwrIv8lw9r8hg1B+zIImhJ590zCQFoUJc7/fo+5SVjm3bScXCiiqWahEwnA9A7KFKnXonkWrFRj+YZoWthPFicf0x6YZnpKgvRQShjyarfakFjhDYbgFMrvlWEQikVw/LdMkCO8n4X+mqZUXFQSYhpVTzE1T76PsWQVgOhZ21MHTrWCFICiOE22+qegx0EqGkVOSskqYZTSLkZFIDMeO4Ni2Vj5yBrYWzYk21xmh0qLlKT9UPCLN+9SEaCyO7USIRGMYlo1p2hhmc30uI8eTWkDFGtmqQUCYZN9yvgWDRF5ejhfngB1C5AlRmvfmWJ6Aketv8/kAOlk8GovoUM7wfrn+5/plhrXGmgV+rTDo9WTbVm5P2ZZFxImEYx2ux5whReUMMdrApQELRJQel9D7g4FuE30+xKPx3Ht9BoVnRtYAnRubFvXPviNP6j4FBJqZ6J6eELTb0Q90ZdSWTCIrcAdBFtHECF2fzQrMP3Tv75iywkwWNSIbQmHbGiHiy8VfkF9QwInjTyQvFieTzhCJ2OzYvo2lXywBYOT3Rmnc69BMkBW+9nrmZel/eN6v/Vqaf2GYlq6sKlrxwIDGxkY2b95MYVERBYWFVLRrz+hDRvPh3L9jChTl5euwClPXRvjyiy94d9rr/O3Fv/L8X19k3LgfUFJSHBYkVDmLyv9menQsq676/OILL7Bzxw5uvOEGunXvnosXHz9+PPvttx+XXXo5H8+bx08uOJ8uXTqHSFn76P8CSS5cwySVSrNg4UJ+dP4FDB8+jJ9ffBFdunene7du+L5PUVERCxYs4Pm/PM8hhxzM0P2HoCT4ipX+X0UtD669fk8L42L2ecIv9rzim3qYUzqyFt7Q4qdEaXx+ywz5XItWRDABhcGBw4fzzrvvsm7tOjp37kK7dm2pr68jGnEoKipizZo1LFywkIMOHMFvbrqJRCIOgGnb1NfWkUomSWcyRKNROnZoD0holbWoq69n585dLF2yFNM0iMRiYYE2A0WAEkXUiTJ48GA6dehAxvWwQ4SfXZWVfPrJJ5oHWBaBCrBNm6yHxDJMevXsSZ++fRClecyWrdtYt3Yts2bPAsOguqaBlNtEIiwSV1xQSDqVZu7f/86xxxzLkKFDaUqmmPX+bBYtWMiFP/0ZFV07k3E9EokEEcchGomGBcoCiotLuOLqa6mrq+O555/nnHN/TH5hAa7r6qKVaJ1YC0qhxRxIpVJsWL+eoLKSI/4/9t46Tssq//9/XnXHzD0JM3SnKF0CEkqIIhICKqgo5a5rLrbuuuoqtp+1sBUDBZUSFMk1kAZBQmJoBpiOu684vz/Odd8zYKzud131t57HY2DmjivPdc55v9+v6NePtLS0avfrlCYSq6F/Mwv03Z3kV92ESKATRNXf1f43bQtNlc7SlZUhKiorUFUVw+shXBkEoKCwiPzjJ07KPgcCaQQCKdIEz+NBUWRyUtgOqqu0VVJeTmVFpYS06AZlpeVUhkJUBIMcLypC2AlIo0Z6eprLm9LcLDjuHCXnYUc4VJaXEY5IHxDD46GwqITSsjK8Ph9FRSXEXQ6IqqrUyM7G7/G4gaisMgjAskx34Q2hUIhQOJyEoJ0oKKC0vIJYLEpJeTmWZWHG4uiGTo2sbHRdc816VeLxGIqqSV6kG9zHTZPiohPgQEpKCvnHjlNWUcGxEwUIRaIsorEYuqpRM7sGHo+e5HupiuOaGUJCLbK4pAQzHsdxhDTSUyAYDpN/7DiWEKSmpEqvFdN2+W1yMW653hWyYiUTqKqicKKwMLnIVjWNgqIiwtEYxSUlHC8owLJtHCHwGB48Xg9pgVTi0Qi6bqAqbrITVx0QhcKiIhxbwkR1Xae4tJTisnKKS8soKS4lGo0C4PF6XHNAmRiIxaJSBSuZZJHjUmlxMZF4DEWo+Hw+ThQWUViU+7p0AAAgAElEQVRcQo3ccsrKyjFNE9uyQRXUyq2FIyRXIwGt0zQNgbwfjoCyslJisXiyvxQUFREMhzh+ooCjR4+h6Rpx2wLboWGD+jiAZSfU2qpMB5NVq58Z1vl7AFKtiVMjEPe6a4ZOcWkJBQUF2I4gMzOLOrVrYSScd52qIASqspS/djxulZyjHASEEHi9Bk2bNuGKsWPZsHkzCxcsoG7dujRo0ICSkmJWf7mKcCjEkqVLadWyJboqB6KqLMP3nPNPe/nbVRP370TgpLqmbuUVlYTCIWa9+y5evw+f34/f7wdFpay0lA3r1vHerFkoriut1+MlEg6zfPky3pkxk48Xf0Lfvn3dbJnjrh+VHz627zgLSXC0OHb8OOecfTZNmjQh7LqmCiFIDQTo3bMngwYN5PGHH2LAgAFkZmaSmZGBZUuIzu8u6L9scxy33K3C8eMn2LtnL7169+SCoUPpP2gQoVCIktJSdE2jS7du1K1fnxmvvsaMN96k8xMdsGwhCcb/wcf+X2Wjqr+fyEwmWvVvKae+9j3rUSGkQZntOAjl5EyjooJjCxwsN5Omy4qBY2O7EpmtWjRnwIAB7N27l7fefJPbbruNjPR0SktL2LplCxvWr2fxJx8zfPgwcmrWZNbcucSjUaLRKIUnCghHIpQUl5CZkcF5QwbTuXNnvF4fpm2xdPlyPvvsc3Jr16FVq5YcOXSIFL9fVmw0jXBITrTbt+3goosuon6D+miayupVq1m2fDnlwUp69upJwbET+P1+TNN0K0mC0uISlixbzqhRo+jZ40wcAStWrGTNunWcP+QCGjdpjKMopPh9xOMS/ubxejFjcT777FMuv3ISzz33NLt37mTnzm/o2LkzXbp2JWSbWJadXCBZlkXchbuceWZ3vlixmCvGT+CfSxfzxz9dQ4oLpYpbpktIlkGgz+/D0A08hsHhklLuuvMuxl15FbVzcrCcKp7Dt9vJ9a3/lXYqtCSx6NUM6e6sqQrvz53Hgf37OXbsOIaho+o68WgMgBlvvsk/P/vMhVzLBXhGejpXjL+cOrVrYblyzJqmSWgvsGjJErZt3cqx48dRVQ1D1YlEo3z40SJCTozC4mIs08KKx1FVlb59e9OuXTsa1G8gIZWahrDleiIcjrB23XqWL1tKJBpHURX8/hTKysr4eOkKMjPSicQiWI7tkrIdevXswWltTuOM09pgCxvLtGQlwjCIx+KsW7+BFSuWUxmUQZZhGFRWVrJh40Zs4eB98kmEgGgoBEDnzl1o2/YM2p5xunT4dqGltstj2Lx5M59/9jkHDhzAo3sIBALs2rObbTt3UhqsJCsrC6/XSzAUQtg2p7U6jcmTJrrVEwXTsnHiJj6vD1VRWb12DQs/XEQsKknvumEQt00+WrkCSwiysrLw+/3YpkWoMkjrVq247vprsVx5YCEEpmUhbIHh01m9YQOzZ76LqqlJcnVhYSFrN27CtGw2b9lCIBCQzuZeL3Vq12Hc5eNIC6S6ZnxIxJSmUlJaTl5eHu/MfBu/P8WFumocOXyEVWvXUFxWxs5vvsGyLZcMr9GgYQOGDbuQunXqomqGlFgGdFWjorKS/Px8XnvlNUzbRFV0vD4veXl57Nqzh+3f7GRPXh5m3CQWi2Kacfr370+79u1o1KAhkVjUhXQ56IZBJBIlP/8Yr894jXAoguHx4PN5KSgsZMUXnxM1Y3y5ejWGYeAAkWCIvmf3pW+fPtTKzZXVMlUlHA4nx6CTIYr8LOiM31Ww3FYd3iDcTgdQVl7OkaNHOX/EcPr17g2KQlogjbFjLqZls2bk5uZUq4JUBR6J0u+vsVUPkE49zsS5JOayhYuXsWD+PF56/lkAPv/iS87q1cP9rO1G4xIzLRcp39NJf8qiTHzP7+A6T8vjLi+v4IM5c5kyeSKz585l5PDhFJWVEQqFqCgvJ1hRydSpU/GnpHD52EsRNoTDIcx4nJo1c2nYuCFn9+tDNGa6HhwKmpqYuP51Mrt6f7Edh8rKIH++7RYmTJhAsxbNk+oojhCk+HzkZGRyydhxvPfOTDZ/tZVmzZoSSE1JLqASGc7f2y/TEhwNTdNYs3Y9K1Ysp6C8lLPPOYeBgwZRUFSIbdnomobP56O0pIS5c+ZwcN9+nn/6aZlZ1bQqGMwvchLf8/qpByRIYruTH1DAxsWjK9LJWPoSOC7OWpEYa0UuuJJ8llO8a4rKyvhy1RdMuPpq/nz9DZjxGHv35rFi1Urq165LeVkZ6enptGzZgnpNWpKZlkG9evVo3LgxWVkZxKIR9uftY8yIEfzjuWe5/o/X8MXatTz11FP07tuX0RdfTDxmIoR0mLZdl98UvxcrHmf68y+xad06Zs6axd69e3jyiSdp0rQpk6++GlVXiZnWSThnXdcx43E+nL+A66ZM5OiJIvbl5fHGG2/Q5vTTuXz8FZiWhVMt0HMSiRBFIRaLc3D/fp58/FEWf7qKpfPn0KpFK9AUIsKU5F1NT+LwJSZdRVgW4XCYq668ipxauUQjUSZPnsxpp7ehcZMmgKx2KIrC8fx8ghUVlJWWsXz5Mh6dNo2vtm3njNNOgySs5vfxA75d8UhwIQSyUq0B//z8c87u14+335lNu44dZD/WNCorKkhNTcW2bWyXB6VpGtFQmNtuvYMWTRsw/bnpOLabxVcVDENn9foN9OzWledfm0HXbt3QNa0aLEgFTcG0TAzdwNA0Ck6cYMGcOcQiYaZNexi/34sQCpqmEKwMcvDQIR578kk6dOzA0OEjsWyLSDSKcBy8Hh+GrhOOhBAC0tICFBcWM+e92QSDFdxzzz3UqlmTaMzEcIVU8vLyeOSJJ6lVty6XXXE5jmNjhmMyi25Irkc8Hse2bdLS08nPP8qCufNwTJObbrqBJo0aEYnGJPxLVXjq2WfZvnMngUCAa6+9jpLiUtLS0qiMRSRfFDehK+TzZZsWjzz8MN27dGHIeYNp1rQJli2z+T6vh9den8HixYu5atIU6tSpI53VVQkJ0gwd05QQROEINEUhMz2DcZddxnkDBzI+ERTaNgLJY/n008/5v6f+wc233kFaehoeQ3qVKS73NRyN4PV6cWwbj+Ehb+9eli1fyuktWjFx0kRUhPT8UTVM22LJihXcesttTJv2ALk5tchwFTUty3Jhb6q8v5qB1+Nh544dbNq4kXq1cxl6wVDq1a1DOBLD4zWwHcHKlSt484036DdgAAPOHUQoGKYyGCQQCKDrOrFYTK4dLJu0tDSKCk/wt7/8hRHDR3BW7960O72NVOpUZJ9Zsmw5Hy5cSJsz2jJo4CAiZpxoJIJm6PL6W1JZz2MY8rhjMTq3O4OHHn2cP0yeSHp6OjG38iz77Mk85p8LlvV7AMLJGGuQGYjiklKOHTvG/IUfMnf+fP489Sbad+iA4fFw8OBBFi/6iHB5JXfccRu5ObmkpQVOws/9mrH8J5Fhk1KFVWQ827Y4fCSfE0VFvPzKKzRt3JgGDRqwf/8+0gOp9OjRg/bt2uL3+YnFY8lBWlV+QA7yR2GZ/vVrjgLRWIyvNm9my5atHD6RT4+ePTnnnP6Ulpe5pV2F9PR0HMvm6slTSEtL4+Xnp598CEKiE2zbllhblyymJe/bv37gkjA7RSESiVJYWMT90x7gz1Onkp1Tk3Akgq7rqIok8QdSUjmrV2+2bFjH7j15NGrUEMOQpXbhEgR/X0D8ci1hxqkoCgs/XsyKFStIy86kR69edOnShWA4lOReBFJTyT96lJdfehkNeGzaNOK2hYLEZau/VDXrx8AfE59J9F8h5TATOHfLkRCVhDZL4muxuIXXoxMJBzE8HnTdQygcZPuOnXzzzTfs23+AsvIyyspKKSwsZPPWLRw7cJj+5w7igQceoGOH9mzcuIHHnniMPr37MmnyRIIxUSXBCwjHxus1UBSV/Px8nnzyCTRF5XhBAXfcfjtNmjYDJBlb0zTMuCkX9G7Qp6kqpUUlPP3M00TCYfKPHeNP1/yJ1m3akFUjm3BUGvtFolH8fn9yLDQMg2g4zMeLPuazFcs5dPgwD057kGZNm6HqOqqhE3MlcsGdoN0xNDMzExxBn7POYsdXG3nx1dfp3v1MGjZpRHFFKYamJ3kIIPliHl1mn68YP54jhUXs3rSRBQsXMuKqqxh2dj96ndWbmjVrsnXrVvLy8ti8aRNH9u1L3srRY8by9ttvYLhEU4m1/y8Yh/1GWvUFk2lbSV5jOBYnLy+PkSNG8PyrL9OkcVMCaemYloS6qIbm9qs4qq4nuaBew4Mi4Napf6Zpw0aMH385jRs1ImaalFcGad2xPY8/9Cj9zjmb1NRUyZtUpSSsZVrYmqwmOraNVzfwe71s37qFaQ9OQ1dUXnjhhaSq1SdLlvLIY48zcfIUho0cQXFJiaxGuskNYcvAxuvzYLnBtKqofP3VZj777FMyUgJcc801sqqjwLwFH/L+nLmcN/QCzj3vPCKxqOQqWDaaO//btoOma6i6hm1KOdY9u3azft06sEyGDR9O04YNAFj48WKGnn8es+bP48wePVzjOnfdY0hFPdtxsC0LyzTxGAaB1AD5R45yRvOWPPTYw/Tr24fuXboAsPKfn3LO2f14993ZDB4+DEcIKiorUXUpXZtYZ0jIkY7m3st4JEqD2jncNPVW7r/vHlJTUiirqGTfgQN0bt+Ol99+h2HDh0upYpeMbjsySNE8hpS/VyU/QwNCoSATrxhPi+YtmP7Ms+iagmna7Nu3j5v/cicdO3bg9tvuojJYSdyU447jJh89Xg+WaWK4wZbX8FBaUsJDD97Plq++ZtO6Ncm++c2ePdxx9920aXM6t91xJ6FIiLhp4vP7iZsmtqucqLgVU13TSfF7+eSjj1izeg2HDx7ijTfeINUng4VpjzzK+g0badW6NVNvvRXLtqRJoqETM028Ho+kElgWipBGk4ZusHPHDt5//336dO9Kly5dqF+/PuFwOKmMWl3G+udC8/zPBSDfFclVDz5AKg8s+uhjHnvsMVat+YKPPllC9549iUQiaLqcTPZ8s4t1n69i/oIPee3Vl2ncqCFAMgj5tVY/Eq36ccrfpWOrZVnk5+fz7PTnOVJQwJVXXEH9+g2oW6cOJcXFvP76Kzz3/ItMf+pJOnfqTP0G9ZOBR0KJoQqQ7rYf23dFNVJ7YiJNkinlT8yWpd+33nqb+g0aMPqSi8nIyiAYCgGuq7MQpKWloQL3/+0+/vHYo0SiMXweD7Yl31dVBduVIjWMKhJYVbnxXyuZVfUZhaLiEg4cOMC8RQuYOvVmIvEYliVVNhRFwdB1Uv0pZPgl5j3/2DHq1K4tF1/CQdd0BP9CQvT39rM2YUvIi6qp/N9TT/Pxx4u5ctIEOnXpTGZWlsxAunjiQFoa+/ftY/Y779KqZUsmjR+P7Qoc/JzQy++cEH4ssibB3XA/7yQW/YCialRfu0ZNk+MnTlBRUUFFRSU5NbJp2aKFxKqrUFZWxksvvsSJggLOOeccUtPSSElNxTAMsrKyk7r6+fn5fPbpp+zbv5++fXvz1eav6HVWL5o1a4bf7ycUcxdBuBUVSOLTs7OzWLF8BRcM7E/Hnmfx7NNP0bhxYxwB4WgUXZPBu6aqSU6eoelEI2E++WQJDz78IKYFr7/6Ei1btcKfkkrUleF2qiWdNEXDYxhYpsm2bdu46fob2L3zAI8/8QCdOnWibft2rlN0DN0w0F04h6pKIunOnTu56cabGNR/AFeOv4y5c+ayatWXDL9oBO07dSAeixIOhQmHQ1RWBlGAWDTKwg8XMuvtmRwrOEHtnFwc4OiRI+Tty2Pd2rXE43FatGxJZmYmaakB0tPTSUtPIzs7m9TUgFQOc+GouqqdXLI9pQv+DFT0X22rDh2RhHEXnmPGmTN/Ps8+P53HHnuC09q0IRQJY9qWlN/WtOTCUlVVrIRgiaIgbJsUrw/FFsx49VUi4TDdu3UlGApx+1/v5bWXX6RN2zOIxmJE4nGpRCdkMtPv8xGx48mxXXUEigCPrqOjsmjhh2zcsJGRIy7k4MGDFBaX0qFTJ7p060ZlOARuf3XcPq4IxeUSOKgCbMtCV1VSfH4s02Txoo94+pnpTH/mSb7eto3jBUW069iB7r16ErdNYq7vjiYJUO4iXAb1SdK4e9zxaIxlS5bw3uz3uOXmqWzftp3de/Yw9dZb8Hg8kvtomeByrRK8M8dVkFMUUFFx4iaB1FSCpeWsXv0lX365ikEDBmJoOu++8y733H8v6enpRB0bS8iKq2poLkxSTyYWVRQUNygM+PzEolFWrlxJfv5RGjZoSEFBARs2buRPf/oTDZo1I2ZakGTFCBzVhSu66x5FkfdCdaGnZjjKvLkfcPTAIXr0OJMD+/dx8Eg+V06ZTPPmzSktL0fTNWKWBUjPIoFMXqmahqYoIBx0JAeoorSU7V9v492Zb3PLzTez8KOPiMZNRo66iCbNmxGJRrGFgyNAVBPVSAS+HsNAmDaqppDqS6G4sJC8vDzmzX6PqydPZuXKf1JYVsqoUaNo2LgxMUfC8RzV5bbpBrF4TFos6LpUvkL257RAgNKSEt56/TWceIwOHTowbNgwWX2qth7+OSFYv3NAOAU37cIOIuEwq774jBGXXELHzp2JRl09/lgUj89Lg0YN8IqzuOnGmwCBI+SErmlVWaj/pprAT2nfVaVRXYGZoqIivvlmFxk1azD+D1dTr05dYvEYlaEgKWmpXH7leHqd1ZvB/c/hyglX8cILL8iHUCQZMDIX6Z72KXTVH3NwVZwSxcXuOkIGCUBJaTm7du+l25k96NCpI4H0dCoqKtAMPQmbUlQ1id2NW1IeLxQKo7kTtZAjOQquWkSVuIQLpZPtx9y7hIKYbduEw2GOHs3n6NGj1K5XF9M0k8FHij8lmT01/NnJayOESGrGi5Md4H5v/+1W7Xk9cvgIX65ay7U3XEcgJRXV9dtIQLS8hoGuqKSnBKhfR2rNJ1hgP73T/9Ahnara8x0bdgP+5LP3Hecl4cyJBYeS9KqQi36FWCxGYWEhBw8dpKy8jOMnTrB33z6CwRDBUIhASgq9evZkwID+5NaowZat2yipqODs/v0ZOGgwMdOUqlCAEApCOITCEWrUzOXiS8exatUqhp47kDP7ncOo0aPJyqpBOBRxfVIMLMeSghaA4ZXmbyVFJbz37ru8Net9tm/bxozXZ9CnT1+GDr2A7Ix0LBs5eVvSlyDF78WybN6c8Sq3TZ3Klu3b+Prrbcya+Tbdundn9CWXEghkE7csyd2zpZqR15DGdIsWLmPcRRcxf+GH1K1Tl/dmz+a2We8wbdpDnHHGGUQjYeygRWVliGgsRjQaJhaJsmzpUtZ+upJZb79No3p1GDf2Ujp2aM/Nt91OzVrZOKbN8sVLTrolgewMbvzTdSxbtoya2TUQtkxENKhXn1q5ubQ9oy2OY5OZmZk0ek02R2asE8keJdFPZAdJ4kdPhVAISFZhquVO3MRPsgD2m29JVaPEPKcplJSUsX//Ad6c+TYPPzSNFi1bEovGsB0Xguxm7SUP0kc0GsVxt5W4KLZtozow+eqrWbRgAecNHsRVk67mrttuoVPnzpSUlcoFvJ6A0yqggmnbMlh2ZV/l9oQL4YKx4y5FVWD4sLEMHNSHu/76F5q3aEFFKCirMQgJM0x4/rh8H9uy0XQdw83mh8Jh/D4f/fv3p7ikhD59z6fNGS2YMeNV6jVoQDAWxXSlc116QxKKaCVEXdxgR1Uk/M/r9dK3Xz9yc3I5p89ZQDqbd6wjNRAgGosSj5touoHteklEzShej1faSziyso+KNCSMRsnJzaV3797Uq1eP/n16AbBu4xbq1atHMBgETUUVrk+ZLQMFgZCQeAHCEck5NxgMkpGRweDBg3n4oYe4bepN3P/gw1x11VV0aN+ewvIKLNOU/hsJlSqUpAqeUKrUK4Ulqw2pgVSmTJnCbVNv5uGHH6Ff374MGjSIZs2bU1pWBq76lK5Lnpxl2yiaBu4awPB4cGy5LduyyMjMZOjQ8/nii8/o2qUTY8Zdwbixl9CiRXMqXV8n270PtlKVGFbddYNAnrOjQrCykpo5NalTty47t22nS9dONG90Omu2rMIRirsGlZ5NUUfCgW3HPT63/ybWVioQDAWpUbMGo0aOZPPGDYwaNYpDhw7RoEGDk8aNn7Oq+j8XgHyviky11xMPp/xDdiZV0wHFdb3ViISi6LpOg0ZNCAZD8kZprha4cH45CMaPaCedaxL3LrtCKBSmoqKCOvXqUqd+PSoqKiQ20PBgI8jIzKRV61YAvP7qa7zwwgskMh3JbZ6yvx+zHpNlYFtCYFTVxVZK5QrdkJ4cwnHwpfjx+n3oHh2Pz4Ntm0mMo+MOVH6fn0MHD7Jm9WrefOcdQCrJKKrq4q/lASViDUX599aLCQlgx3HIzMykTZs2NGvSlCmTJ/PgIw/T88weROMxQqEQK5cvZ/OmTQDc85dbpaqaux1VVbEtKyn7+Hv7ZZqC5D4AnH/eeXi9Hma9+y5FRUWce955+H0+ed8E7Ny2nbVr1pKZkU6zpk2rvu8IN4b8eVZyp1ZAvqW2564kbZebJZQEOV3KSiaCXVVTpFuwoRMMhnj5lVfYvXs3UdOk9Wmn0bBRA8aMGYM/JQWPx8Ohgwd58skn2bFzJ527dGHd2nWcN3gIzZo1o7y8gqgZd5MaCUiQvASObZOT6qe0tJTWnbpQUhlk5sx36dmjJ71798VrSUUWRfejqSqObROLx6koK+f1119nxisv8czTT9Gvbx8ee/QxHnvkEUqKCsnISMc0LfypARfiJOVzCwsKWL9mDe998D7t2pxOy+YtOHLwIC+9+AK2Y9O4SWPC0bi72HbvkSMIBoO88/bb/OG6GxjQfwApPh/ZWVm079CeG66/jguHDqUiWEkkHObEiUJKykr5cvMGqAhyVp9+vDbjTerXrY3lONTOzaVGdjbPPfUP1qxfR27Nmtx3z99ID6Th8/mS5GWvz0eN7GwpXS4SMuE2hm5QIyu7qpLsiJPub2KBUr1917ymKAqWU81zQkh8PEJ6m1iW46qaJfqINMBTfghK+xto1bmNiSp0amoqdevW5Wh+Pl98/gWt27TFtMxkUkF+T0XTdWLRmCuRKpLCDqqqEovFyM2uyZaNm8jLy2PAwPNBwJerVjF8xAhUVSVuxhEuFE4iewWKUIk7Foae8PxwfTg0af62d28e+/btY8DAPti2TUFBAbVr10bTdcKu67rjLk5xJXZN0yQl1YcZjaNrsoLhMXQMTedocTHr1qxhxLDB7Dt4gP379+NNSSEzpwYiGsUUAo9hEI/GsBxJYk5cK8dxpHJcwnpAQGlxCau/XEWvsweyauVSvtn5DY2bNEGzdBS3Cmc7Do6j4tE9yWoFrsCDFTeJOnKeNnSdgoICNm/aRFqdhlSGo6zfsI4OHdvJ8cqS90JT1CQszIzL75Lox4qCKgSax4OmaezLy+PAgQM0a9OOI0eOsGP7dnr06JE0WFUEWKaFg4Oqq1ANKu9IDSk3IpdB4969e9m/fz/paWkUnDjBwcOH6BKN4vP5pSS26uAoMmOrupWfRNLVsm1wHAxVxdANhBAcPXqcrV99xYQJkzh45Cj79u2nU9euBAJplFWUS34YMmBTIek7Y9o2uqsk5ji2rNDF4oSDIbZv28bQISP5cNFStm79mubNW5KemUnEMqXzukdCRj1eL0rSe0rBcb2hPB4PMbeKvG//frZs2QJIo8XqCqnVSeg/x5jwPxeAfFf7VpYRNxPu8ZCSkoplmahCQQhXX1pIrLFhGBSVlmHGZUZNVRRMy8J2bHwe729iEHdcl+N43MLj0amoqKCoqIi0nJrJ6D4lNRUzFkNxIBSNUlhQAMAFI0cksdf/L/oq1b0NbNsmgUUyNJ1QOEJFZSU1c3IwDI0sQyMjPY0j+UcJhSqpkZ1FNBpFVVVS/SloqsqBAwd47JFHmP3Gm9x1z9+4/oYbSEsLyHuaiIZ+ZNDxfVWs6nwhRVHwegw82dlMmTiJfv368txz07Esi8OHDrF3z14+nL+AGjVz2H/gEDk1s9E0g2g0jqa5UA6XYFfd2+D39l9uqoriQjZ69OhB+w4dePPNN/nLvfexdMkS7v37/TiOw7o1a3nttRm0O/10rp4yhUYNGmLGLBRFuBnFn/cefl9FRAiBLRxUF25gWTYeryf5GQ1cojmYMROf1+DYseNs37GTI/lHmXj1FOrWrSulX92KohAOioAOHTry4gsvs2rVKi67YgI9e5zJNdf8kVq1csk/dgLFMLAtF8qSkHNUFXw+HwfzTzDz7beZdt/9NGrUiNmz3uWmP9/M0CHnc+mll3L8aD4lZWUcOLCPUDBIaWkJZWXlvDvzLf7v/57C7/WRUsvHpRePoV6d2lz3x6t/8Pq8NfNNRg4fjuPY+DweRo4YTt06tbniivE/+L0Hpk3jxhtuwOc1MM0YDRvUJzvrXMpLy7nmmj8yacpkGjVsSPt2bamZk8ND9euTmpJCo4aN8Hl9aIpwYSxg6BpdOneibbu2qIqCz+v77vnghwbOZJWi+mClSNlzqr1XvckyCLaryObYblFVkRUyTZVyp6YpA5NYLBE4yoWtYZxSbfmNtepCEkAyKDAMnTp1avH808/Qu2cP/CmpXH3NH6goryQSkzxGXFiTR5fGmInARD4IkJWRSVHhCcZfdhljLhnDSy9Np7CwgG5du9KoSSNuuuVWwuEwoUhYwhvdBaqCg3BsdM2LacWqKu9CIRwOM2nSJOrWqs0zz/yDr7/+mmnTpjFkyBAm/+EPoCmEXCECzZWf1xQVb4qfUCiIoWooiszwe70ewsEgD/z9fua8N4uKyko+/fQznp0+nf6DBnLJuMvwGh7ioSCOouA1dAk7tSwpXauAputEIxG8Hi/ZWZkUFRbyf08+zluvv0ZBaSkrlq9g+jNPk5NTg8ZNm5CZlUVFZbEYeDAAACAASURBVCVew0s8FsMwvFiOXIgnKnK6rmEoGtlZWSz+6GNWrljBoQP7Wf/PlSiKQquWTcnKyqZXr14YPi+mZcoKnmODDR5DSvc6tvT0UQRE43Fysmuwc8cOZs+axaAB/bnrjtvZm7eX0ReNpLKygnETJpCa4pOmjbZw4VFuJRCJPHAsWQX1eTwYusaBPXlcfvllXHj+BVw8ZjRfffUVd/ztfuo2qMeQ84cQDUdcNTW1KuAQAl3T0F0emaooKK6M74F9e3ni0cepU6s2/3jqKV546UWWLVtGk6ZN6dGzJ36vj0g0gqJraI6oMr0UoCtS8lhYNh7NIDMtna82b2LmzLdJC/h57oOZvP3WTM7p05v3539Iu/YdyMjOIhgKYsfj+L1e4nFp7CgQOCgYqoYVN4lZFo3r1GLdpq/4+4MPMfTcAezZswev13sSF/Ln5oD8zwUgwnW0TLh0S5MtkhGwUOTgkJaWBvE4S5Z/xt+FRoo/hWg8SsyWmELLlg6i7U5vLdU1hCRIa7qGJrSkC+ivcTn5XZ0qUYoNBispLiqmVuOGeL1eCgsK8BoGXsODYehEQiHKyspo3qoFHTt0qIKU/5sdtbqBkCKjODRFxQH2HtjPE489yeo1azi97elgOzRv1ZLde/bQtGlT6tSuRbMmTclIT8efkkIoGGTmm2/x8UcfsWvXTm68eSp3330nPt2Q+NSEoZRbqvyxFYcfgtJV+TPIH39KCh6vj8rKSgb17kPj1q25fOxYVqxYTlpqKh7NSI4xtm1LVRxUBL+bEP7izXFk1g7w+734/V6uv+E6LhozmuGjR3H5JWPxB1Jp36EDr7/2CrVyc2VftR0UoaAbupTY1CSZ8z/RTu1339cPkwIYqio5RYaBbkBxSQkHDh5g7rx5fP3NN5zeqjUjR4+mQ9u2mAK27djBhwsW0rtfHzq0b0dpeQWWbRGLxZIQQYmfN8lIz6JNmzbUqJnBso8W8OC0Jlww5AKGnDuA48XlpKSlI1Q5yQlFQr6KTpzg7/ffzycfzuf9995H13WuvfY6evfuw5BzB/DKyy9TUnj8pHPJSMul3zln8cwzz3HppZeSQE907NCe09u0YdzYcURjUTTNg65rVFZWEo2GcIRJij+FRg0bYplxKc2pQPPmzahbtw5dunYhFo+henSEXDckM7/CtmnevDkpfj+OY4EQmFYMn8/HpEkTmDBhgkxgJCAbyCyt6sqQJ4iuum5gWyYCga570N0saCwWk94Qhsc1R3Rx1f8OV/B7+kD1xbdtS8+jBHRVqfYvgMd93dA9kkhrO6i6wm99CEoIotgupEhRFDyGB0dIF+3Wbdrw6ptvMeHyy2hz+mm0Pb0d2ZlZxF1ncQU5LuspPlRdS6oYaiiYsTj3/vUeiitCjBwxgsaNGpKdlc2Wrdto3+4M6jeoT/+B55LqT3GzzY50pDYM/IqEBvt0HRyB1/Cwa8cOHn74YdZ88Rlbtm6jbp3a1KxZk4MHD3L1lMk0aNSI4RcNR1M1UKQpnRACx5JIAdWtZGiued2mDeuZO+cD6uTmsvObPaQFAgwZcj47duzglhuup0nTppw/ZAi6rsvKkCPQDE3K/wqBJaRHiS89g5xAKms2fcWnK1ZSq0ZNVqz8jJzMTC6+aCTbvv6aAX16s/CTT+je40wyMzJAqJi6AZqCD6WKDyIEuqHh9/o4fOAg1193HRecdz6XXHwprVrKyvFTT09n7JiLePf9OQwcdC4Bf4pMZnh0otEYuqvkZTsyGaKpKh5NJxIOc2aXjtSs3Zytmz+nTu3aZGZl8u77H3DJqItIzcxk8uSJRGMmsWhMenloCpZpoegatmXJ51EIEDbRcJgrxo9n9/bt3LN2LampqTRq1JimTZtx7S1/ZtOGjdz7178SsWzCLh8QRXH5LmBbNjWza4Aj70tBQQF333Eny5d8Qll5JYFUP5OnTKFt27ZcNmECf5g4ibv/ejcVIck/Uw3drW7K6ko0GkUXCprXR0YglUUfLmLlihV8+OECli9djtfjZeLEq7j9wWk8+OCDjBg+jD9dfz3pgTT8qSmUV1TgTw3IQIIqfq3uTyEjxceKT79g/rx5jB4+lLPPPpvmzZvL6olhJIOQn7v9zwUgp7bkhO6WRRPZd9uSeP3CQ3tJ8fuJxqKSCGbZoDr4vF48mZmsXbuZWCxGAkgrBG7W49cYeny7CSGIRqN4PNKptbi4hOPHj9E90BsHQSAQAMCMxdE0KTVXUVFBw3r1admsmYQHqCdDBH4MkPhbymNCDvQe3cAGnn3uWRZ+9BHjxo7j2huvp7KykoOHDlFeVkZ5eQUPTHsYomHAAEyGXTSK+R+8D0Cnbl2ZM/t9OrZvjwBisZgcsKsZSf5YkYB/FVApLp5rw4ZNfPzxx7zy2uvUyc3lyqsnMWr0aJYvW0ZJUTE4Ap9hEDdtsFzin6qhqFItRDV+h1/94i2x+nJveUlZGe/NmcPipUsoqyinY7t2fLD4IyZOmkSNGjXkAtd28Hh0rLhNJBTC5/V+vxT1v9MS4gjfkSqX8CoXny5cUQlFRVE0Ppg/jwcemoYiICsjgwsvuogp/fqxfds2up7ZnQsHn88dd9zB5i1bsBWHDp06ShO1sISTGh4vVkxORl6fl2goTIrfw1tvvy0VZp6bzprVaxg7/nJaN2/Om2+8we5d37A3L4+NGzayN28vSxYtSB7rE089jc+rgwP1atUku3cv9uzdx/x58+jSpQs1atSgQYN6pKamnjzxOYJYJConZVXB49GpXTvn5OeyTk7yYgkEMVcsBEBYNo4j8Hr8nNa6TfIrSenrxG5cArwVN3GEVBaqvpDVdSkF6vP5sCwrqR5kxuPouo7H4wEc4rGohLS4MBbHkd/1+XzJfSuaetJ+T0o8nMLNqCovO1Wf+R54r6IoaMhFs+HRiMXieL0S6rn/0BEOHz3C0aNHUV0cfTgcoUePM6lVqxZpaWmu4o6BZQt07bcxf53aksIC1cb3WEyScHVdp2ZGOlddNo79e/Yy+OxzePq56XTv2QPHsamsDJIWkAs2073HtmtUpysaN157HevWr+H48eMEAgHJGUj1067t6dz7wINcNW4c/5g+ne7dusmqhGuGFw6HUV0ZWMuKk5WZQVFhEX/76z18tmI5W7d9TbOmTV2ZVJ2z+/Xj9Rlvct+9f2Xn9q+5asJkThQVSEiN4QFXNc7j1Vyiu0NZWSmz353F8mVLeeutt2jdKrGY1Bk/fjzt27Xn/NGjGX/Jxdx6+22UlJQkvTMSCnSJSN/v8bL68GFmv/MOCxbMZeGChfTt05twJILP7+P+v93DyhXLGD52NJcOH8mNN/6ZSEhK9Fq2LWF/uoRfObaDpsmqxd/vu4+A38/EiVfStUtnLBdudd21f+D6m27nklEjWbToY3JycuSCWVWwhUPctvB4pDIeriN7WiCNyRMmArBiyTzq1K6NaZrUq1ObYRcM4bobruf6KZPIya5Bbm4OgbRUhJABoW1Z6IaBoetYto3H42H3rl28N+s9zj6rF8sWf0RqqjQ8zMmpQafOHRg6eDAP3HMPrVq0pE7dOgTSAkjouVTDS0C8o9EoPq+XAwcOsHH9Blq3bM7tt91CWnoqMTNGeoqfrp07c+t113PLLVOpWbMGAwYMwDRtSkvLkhVrIQR+v59wJEhmegabDh9m3KWXMGb0SO6756+0aNoYy7HRFY0d677knZnvcMP115MaSOXCYcPYtGEdmZmZ8vq5wYSu69hxE4/HQzwaY2C/3rTp2ImlixZSt04dACoqKqhRowaGYfx3OMxCiPvF/1BzhC0cYQshnOovCmE7wjYdYcVt4dhCLF+xUowYOUoA4qU33hKHi0vE4ZISkR8MiuPhsPjn+vXixhv+LIYNHym2fr1dxE1bmLYjTMcSccsUQggRM+PCOXlPv4rmOI5wHCf5uxBChMNRIYQQc+fOExOunCjmf7JElDiO2HXsmDhYWioOFZeIgmBQbNqxQzz74oti6IVDxceLPxamaQphOyf/JE66+s8p+7dtW1iWJUzTFPF4XJiWJYQQIm//PgGIKydOEO/PnydKwiFRGo2IolBQFAYrhRBCrNuwUVw89jLx+JP/J77ZtUd8MGeeuPPOu8XESRPFK6++IrZv3y6EEHK78biwTUsIxxKWGRO2bQrHNoUZj/2/Xz9bntjhg4fFzX++RYwYcZHYtXuvKCktF8GY3P6Kzz8X19x4o7jz7r+IHbv3Vm3Elj+O7Qjbst2/f2095X+rOZYthBCivLxS3P2Xe0TPs/qIQRcMEfc9/JD4dP06YQshlq76Qtz8l7vFA48+Kj5fs0bEbUfETbvaRv7DB2U7wrHks2JZlrDd/03TFKZtCcuxRdy2hCOECIbD4tkXnheAmPSHq8VzL74gtmzfJo4XFYryaESUxKKiKBwSh4oKxEszZghA+GrmiFvvvFMUV1aKkmBQHCwoEIeLCsXh4hKRX1YujhSXiEMFRaI8EhG79x8SXXucJT5Z8okoKCwUZeXl4otVX4iuXbolUjeiYcP64rzzzhdjx40TV19zjfj73x8QM995V4RCETk0VBt7vvc+JN53xw7HsuW9cV9PjB1CCGGatnAcIRzHFpZjCtuxhBC2sK24EMIWjmUKYdvCsRw5DgghovGYsB1HWI4tTNuq2p97rYVwkuOEY5nCdvclhJD3wLaTY5hpVn0/sU/hWMK2TGHbVd9LnJdpmsnvO44jLMv6UdckOWAI+wc/lTiuaMwU0ZgpLNsWa9auEyNHjRGDh1wgbr3jTnHtddeLu+7+qxg79jJxwdDhYs7c+cnLbdm/vvnq32nV71H1axsz40IIIYKhsOjZs1ey3/7Yn9mzZye35TiOsB1b2O4VO2fQwJ+0rcsvv0K88OJLQggh4pbsF7FYTDiOI0KhsJgwcdJP2l7/cweKZ6c/lzw+Mx5PPieFhUXizjvv+knba3P6GWLGG28IIURyO7ZlC9MyxYZNG8Qjjz7yk6/f4cNHRTgcce+R/BFCiGPHC8Rjjz/xk7e3ceNmUVpafvKaxj3/+x944Cdtq2nTZmLFyn8KIYSIxKLCdMdZ23HE7ry94k/XXvuTtpednSmWr1jhHpMtbGEJxz26bdu3i2kP/bTrN3jw+WL1mjXJ/pIYx4QQYtee3eLtd2b+pO21aN1KfLlurbCTY5mZvI7Vf0+MeT9H++3J8FbPsCcyRD/l68nrX80uTMh/HFvKuKqaQjQWp7i4mDlz57Ji2VKy6tfnkksupnHTpuzbt4933niLNi1actWVV5KZmYHHYySJWwnSWnVuxK8tnySqkVdluc0DwMGDB9mxYwfzlyymVdszGH/Z5cSiMXAcysvLmfPBe/zlllt56KGHGDduHHXq1nUJe1XbTmA/T9mj+6ZyUvVDuFF2eUUFJwpO0Kb1aUx7/HEuufhiAhnpRFxzJNuWJKxagQy2bfuap59+mm7dunLdtdd+5/k5bgUrcZ6a4QKhEe7tV/j37opbKSNBPFPY9vU23pn1Hp06d+KCCy+ksLAQW5FZOI/HoLCgkKuuvIr1q76g4EQhObk1cau2ycuUOL/fAG3o/7dNQmh0Vq9ZxwVDhzJg8ED+dt/9NGrciFA4TGVlJTVr1iT/6FGefOIJsAVTb7pRVgKBBIwT+M898EJuNwEfVFQJAXIckVRRcITAdgTH8vOZevNUhg8bxtDhF6JpMmsfi8WIWRaax4NtWqQFAgRSUhl24YXUyM7GNE1y6tRmzJgxNGveMgmLLCkpIRwMEQoGWbXqS+698zYAwuEghmGg6waRSJjjxwv45JNPqJWbS/2GDWjWtAUpqX68Xm/yMtimhWZoLqdEJJ8/07IxXL6JlMWUhSiROO9qZEgnAVtSpTuJ7aoOgnJyfcjF7Eu3YpdQKwRqQrY3IRbiXt8EATuxkerXWrgEW03VXHiTWrUL9/OqTMxWwZeqH4xy8lhb/QF3fpJYifOtV5RTRLuFqPJ3Utz558OPF/PlqlV0796dTp06Ua9eXSzXz+XwkXzuvOMOzuzRg4kTJ7pz2MlGtL/V4Ui4sDePx3NSH7JtKUHr8XjYsmULu3btIi8vT1akNQ0zFueuu+/i6quvpmnTpgikzK3f6yMnN5cxo0ZheDwypa8kKvcOuubh8JEjfPH55+Tl7cfQdTy6h3AkzMwZb9K6fVt69eqB7QgXXSEYOKA/Xbp0qapAUFURUxWVvXl7WbhwEbG4Kb2kDJ2S4hI+/+xzMrMyGTCgP5FIFNM2cYRg0LkDaNWqJZmBdHc7CggJEVVVjQMHD7BkyScUFhXJipBhUFlRwdr16zDjJkOGDMGyJfzQsiz69e1HkyZNqF2rtpR8dp8L3dBQVI2du3eyYeMGDuw7gF/zoWgaR/KPsuWrr+hyZjcyM7Ok504kgopCx84dOP/cwUm+DUIaCwu3YrVrz26WLV5CKBhMkrttx2HOvDmcffY5ZGRkYBgGtm1jmibNmzVj7NixOJbtqmYqyfthaDpH8o/y3uz3iMdiEm6maxQVFTNnzgf06NGD5s2b4/enYFkmfn8K9erVZdTo0QCub4iEsyoIhO0Qi8V45tlnMXQDy7YxdJ3Dhw+zds0aWrVqTceOHZNmjrqh06pVS84//zxAQi0FApyqflhZWckrr75KLCo5Srqmc/z4cQ4ePIiu63Tt1hXTNKW7u+Nw0UUjqVWrFunp6XJswnGrrA4ew0tZeTnvznyHstJSNN2DrqsUFZWwcOEiup/ZlRbNmyfho5FIhKFDh9K4cWNqZGUnvZgSErzVxRlU9ecTpfjNBCDCVRpIyrBpcpZKTvnVL9APcP2UU/6uel9IuTNb6iTrrrQawIEDB3nhpZfZsX0bC+bPQ6/XmA9nvMrg/mdXbUvIgUqBZPlf7tBxP/PtBe8vNbhXnxCFEJI85vUl8cOxWIzPP/+C1WtWk5GWTreuXVm/fh1btmylUeNGtDntNLqf2Y0GDRpiVQssFBIqO0JyG5RqQZ5tygFMk7rZCelaoaioms6WrVvo1KsPr0x/lovHXUYwGCRmmrKcq6rETRNVU2mYmcGB/ft54vEnyK5RgzvvvNMtlzrVJCZFEp+ZcBdPQKX+3eeo6poJEJK4pigaZWUlrF+/gZ2Hj9K7Tx8ya9aQKiWWiUc3CPh9BCsr+MfjT/CPRx5l7ep1dDuza3IAFonL4x7Y/zwm8lfQPpg3n1EjhvPkc88yaswYfH4/FZWVGLpB3IxTKyeXeXPnsnbtGi4dPYae3bq5sUf14Fa25Lr2B8rZyZ4lqqRUlVPfdDdWVlZOYVEh8bj0pMiuUYP09HSKiovZ+vVWtm7ZyhXjx6NoGpFwBEVTpeyukKoqHsMgLS2NfXv30rVtOz5asoRWrVrx3qxZ3H7rrTzx3HQCaQG++moLzz3+WHLXYy+9lKbNm9OhU2dGXDik6niVhJz3dy+kbdtG2I4MrlX3GiRzQEryWlVBkaoSRO5O3KSFkwz4Ey+fBF+qTsY/BdYkHLlNRUlIe0sUU0JAQj11UlDkdxQ3MknsS9NUEjSyxBqq+q5F9XtcbVvVj1P6N8BPH/1F1XyX4J2huC71iQOi2rgHe/ft57KrruKi0aO45JJLCQRSKS4twatIc1Sfz8czTz/Ftm3bueuO2+nQvh1mNWWsHz7KfyP7919qIkE0VhQ3eFSlSpMtZWttVxlLSuafDH01zTgej5dVq76gZ89eye0lrrljSv8HRas2lygKlm0hUDE0TQoAuImCirIgV0+awrkXnMuVV47/1rEmkmu67npduM+A8z2CAPn5+Tz/zHTq1qvLH/70R7kN5J1whAsv0nXJTXMVzxL9QlFAPQXXX1xYzOszZhCNR7nrzjtPvo7INY1jy8SArknuiFDkolTV9eT4lnjadu3aw+zZs5kweRJ1ateSnBpHoLsPmWVaSZ8fkGG14zg4CAx3eyddH8ti6tSpXH/jDdStWw+f13vSeCpciJzs/sIl/mtYtoWhGlVd1E3Y7N+3nztuv4Nxl11G7969yczKqDpZN1mQkM9Pij8IVyrf5eFUb19t/oo3ZrzBwIEDOW/Ied++v64qlcfnleOPm3uRkrgC3b3HCQX+ndt3snr1amrUyGbYiOFuH0kkPkQy4EgQ4QWSi5ZQdPPovpP2f+RoPn+5+26uuupK+vTpU3VvhQygbdsm4d+mKEoyCZd8/We2lPjNrHcSF94wDDkRuROYkpwFfvj7p75d/e+T5njFlblzyaSaoVNZGeS92bPpP2gAn65Zh2mZ3HXPPYy59DIevu9eLrjgfOrVrYuq6dUmMzd79x3Q/l962E5gDIWQXASP10soFEHVVFJTNPw+L7Xr1CHu2Nx00w0AXDB0GH++6SbOPrsvICdxSbCTD3uiA9uOdO5MqDmZsTiKqqLrBoomH0hF00BRTyKBG4aHhg3r06ZNG4KV5VIS0LIlYUxVSA8EyExL45/LlvLFZ5/x4gsvcu311yU/p+u6JG25XI//lBHktx88BUdIRRKAZUtX8Pnq1VwwajTNmzenoOAEwgHDUBBWnHhMoaSomH888igA3c7sirCrjLKkFrkqB08hvhff/Xv7+VviXpeWlgCQGgjgCEEsHkczpOuwR/dgxSzCFUHSU9PIyMjAAUzHSi46qsRuqwXknBL4gzvhkZTKFUhJSAW3woFAQUNRobCwmILCQlasXMmST1dyeuvWnCg4TquWLWndsjXhSJhvdu2iY8dO1KyZQ/7xQlTdg1DkAkXVFFI8HryGQbrPz7rV0pm3Tk4OTRs25I9TptCje3cee+hhQsEgbdq2Zfa7s0hLT8Pn91O7dm1ya9ciKzMraWAIUhlQJsqqMvTVnxdVVZOlASXRt7+j+FgVMJzyZlLk4eTnWVG+n8d1KgdHjkXVj0n+r52qOKec+p3q+1JP+m61Q6v293ckwYR8vhOTTHX53FOTYN85L7gfcsRJs5QbACX6lQy6FEBx5XUPHznMo489ysTJk+na40xI8VIQDiK8BpojDd30FD+NmjZn+85d7N2XR+OmTUkPBH4wWJaHlKwf/Tq5jm7AKkWFZBZbIK+NzJIpqIrAsuLSWVvTSFS27YRXByK58FOUhGoYoLjBmUgEgchFpaNi2TYqKpqmJHJU2I6FKRSEbZKovgtHVC1uIRmAJDLNchwSOI4pt+1W4lRVw4rHELaFY0nSvG3ZoCnYQshMuUuYtxwHXdWT3CYZCJs4li0X0QooaNiWjbBdTxx5hDiODKBMy0S4FbHEdU14bDkCyeFQFXRFAVuApmCaJvF4HGHbSR6trsugzHEc6W0hhHtvEr1HJnxtW4Cw3ABfQVG0ZBVEOEKqWXm9yf4pkRtyEE0YBws31WtoCsKUylmK7krmCqTRpKYTjprEzDiWcGMTkAaH7rZPMuNTFBxL4Dg2mkqVWqUCsZiJaSnYCcE0N0FhWhaOI/DoGl6PJisfqgJJESSBI2wcW5GVWctE8xhUVJRTWlpCbm5OohvKNa6QVR9pkqmhoLrVXA3LNquQFEJec80dL23LxLatamOFm8i3HWxHBi2qbiSfd03TiMfjSQ5I9erhz9F+9QFI4sJVj8Zk1kdqxiuJh9btFNU//1NbdSSRqutEIlFee/4Frr/+Wu6dNo2Roy6iUZOm2I5gwZy5HD14iE7t2rF+w0SefPwR0tPSXPlDrVoW89Rp5pdvp7qg27ZFIC0FBfj8i1UsXbqMJZ+u5MweZ1IZi1FZWckTjz3GOef044MP5nLOOeeQkZGOYWg4CPRqWQFdk1kM25XhMzweBFKeUlFVwvEYhw8fZtq0aeheD6NHX0zrVq1xBLRs0oSjR4/StkN7iouL0VSVjDRZbgwGg7z+6mvceaMMiD5ctJAOHTqQlZEJ7v58Pt/JcIf/QKv+4CYexgR5LxKJsH37dgIZmdTKzaWitAyPZqDoCtFYhNq1arFn9242b9rE4MGD6dNPBm/YNri65jgCoQp0RcH+Fc7l/0stsRAoLysDIDUlFZ/Xi+MILEcO4sKRE2lFRQWaohBITUXm/13HZHcCTCzNksuUxIJRJP8EQAgHTTk5iBeOjEpUTaWwuIz8o4dZtGgRBUXFdOrelTtuv43MzEyCwSAFx09w/Ngx5i+Yz65du/4/9s47zorq/P/vqbfs3u192cLu0nuvUsUKIhZERCxERTEmthhboqLGxIJdY6FYUQEbIApSlS7SlC4dFtjebpn2++PMvbsY8o3JVxPz+/r48sWy3J2dmTNzznme51No3bI15WVlJCckUttQJ6qhqoqDQyjUwNbt2yk/UcZ7777LZZePi1XgEhITGTBggIBbWBbx8fHkNWsW6wJHK+vRosV/g8T4zyp+hNsV7SjbTczFosd2bLHhlhDqOXfc8Xs6d+vCOeeeC7IkumHRjR0Q5/URCoYoO3GcHdu3U1VVTW1dHYmBeOymaK/vQwd+5tE4TxNTonIbWUgId3LJ/U9VdRe2Ft1kyZjuTlKSZZHE2G5pwGlUF1NVFRzbdVmXkdykJApha/qCOwhpX8OM9inc9M223Yq6IoqqJ23yJEB0Z2zLQhh7iu87SJiO2O+L4zfOPZqquRvW2C+PFbckBxRFQ5KV2IZUld0NvmPF4DYOrlGpC1WUFFdm33FwHBei4yIcnFMUEsSxhSqc4wilScuyUF15bse2Y6krNCb3NrbbdWgsUkT3DabrOu5+MzZmIhFXwTbdDrQcK/0YpoEqe1BU1R1f8eOWW9iJmBGiwh6OY8f8wWzTjolgNHYBHSRVRnErRaZlIdkCiiaeDXGt0fGIPn+KIrmJn4OiurLC0aoTspBiptHfJfrzdhOageUiQBzHQVW02L7SkYVhNo6EKmuxfYpYgxo7f4ZpYVo2hiEc0sVnwLSEYp+4PikG31QU5aSuRzT+TyYg0RsQ7X6AwOYpiiIMZWQp1vuzHRscKbbIy27a/zfSpqeYUKNVDDHuEqquNlnVCAAAIABJREFUcujQIbZs2cJNN93INddO5NbbbiMcCXOivAzLsgn442nfri3vzpnD4s8XEYmY4gWQxObeiETQmpjNnfoCm3z9b5zgow7I0Zavpuk4wP4Dh/jwgw+JRCK8MeM1MprlCOiJ18Odd9/NeSNHcv7w88nKTGfO7Nm0at0SJ6ozT+NYhcNh/H6/MHCUxAtVWVNDWXkF999/P/v27+fqK68kFA4xb/58Xn/jDWrrajl48CBHjx6lqrwCyXaQJRvLCBMMBbnlllv46N33uPLqq7jiiivo368/EgjVCa9XVLpcZZsf+15FN10gnsnofZMkCU3Xqa2tRcYmEOejqroaWVHQVRVVVtj/3V4+mTufAQMGMGb0JWA3Vmgb51sHGxvlVKXhX+LfFtFnp662FoDEQABZkghGQjiOhKqoyA6YhkFDfT1erxe/zx/7+Sj8IRoSiIXatpEUhahZFTRulHCIJR+yLMWqhvV19ezcvpMPFyygvLKCQYMHM7SwkGb5eei6imGaJKemUlxcTEO94Kfs3L6LN19/gxXLlzPsjDPp1/80aquqKa+oYN1X6zhy+CDvvvsee7Zto0vXnjz5xONkZWUJ+Ii7CSspLo5JCFuGKRKhGFzC5SxEz52fbmH6JU4Op8kmSqgBndylaQr7NS2L996dyaiLLkRTVCHL7G5ETdtBk4Vh3ZpVK7jzvgcYPnQQPXv2JCs9XaydUb+kk06A/4qpqSk8zTRNV21QPmmDFYPmnuLZ9fnF++z1NVVjk9D1xuKnUEGTYlV33GOrqhLrFkQPrWkqkuQQSEyIniDy9xTGvu/lI/Yhohcqfw/yo+o6uteL7G4e1SYoghgE2XatBdzEVMjby7Hxawoj0j06Xp/wJ4HG3m2sW0l0nyC565YowihRSerYiYmv/X4fukcjPj4OPQohU6J3UQK5ac8syqd0C8yS1PhhwMLBo3vweL3ExwfweLyIQ8judTR2VmOVfRempMiNKIym99vj0fH6fPjjfKiajiqBqjTZI6pKbEMuxsVxYf92zE1d0xvvn6Zr6F4d3SOuVXZNaGXZVeFzHNGhkJXYODu2e63RZ6XxB9F0HY/Pj6JFjxflhTZ9J8X4aqoukidJagLNdO+ve2yv14vXK/h4SpPr1D0ecaSot4rcyE1pTMD+/nvyY8XPNgFpWnmO/hndCDbeINltHTrYEq5jrLsRdppge39AxB4O9/d4PB6Sk5MBiAsEcCTRvlNUFUWXCUfCVFU7ZGVl4fV4MU1DZMHuHkP3ek52sP0ZRdO2WjShk2SZ8vJyHKBXr17kNsvlUMUJvKpGuKGeOI+XouJiHnjwfm68fiJfffUVrVq3jFUkohOvLMux5ENRFMrLy/lu3z6mz3ybvd/tY8zo0fTo3p38gnwkJKqrq6murmb5smXMmDGdN157nXVr1rJr1268fh9+n49jpaV4FJU//fkv3HD9RPx+v1hIHAev1xtLPH7s5OP79ywasusd4PP5GD58OF+uXMmKpcsZNHgQGenpomKjKBw+eJAd325jzjszuWDEcJo3b44ZNlA9GrZhiMnUXUCk/5IF/v/nsF2CamKCwAWfOH4c0zDw6R5CYQNNUfDpHo4cPUpZWRnt2rQh4MpUq+4mx4lWRSG2YMQgQe5mJVrlEl4RamzJjW48FEWm7EQZDz7wIOdcOprhHc+nWV4zkISzdSQYQpVlQqEgSYmJWLZFOBTmjNOHcsP1N1BbXc0rU6ezYtkyQqEQHo+HrKxMMlLTeP7pZyhp0QKv7iErK4MoFykG4naE1His4xyDQJ0abPPvqJL9V8f3bsmpVoRT3rXvfVBuApuVZBnTNERVVlaoqa2juroKkGJQnj898hc2b9zEGWeeia6pbgICyBJ2JMJfn3+OJUuX8pf77qVv3760bdUqxof4x6P48y6USG6VOQqTFZsscUOFrK6Nomh88823HD16lJq6WkE4Nk2CwSD9h57OwkVL2LFzp7spFpva+Lh4evbqQXpqqttZiVatLVRdY8fOnezbt4/aujqiJN66ujpMbNZv3ISs+QDhteHYNiVFRRQVFZGamoJl2m5/xCUsOw7btu9k05ZN+Hx+4WNiWZSVl3Gw9CjlNdV8OHcuwaDwozANg5YtWlBYWEhmRjqOjTimO0ymabL7u93s2LFTwDJtG8l2qK6uZtee3ZimwXtzZrswMom6umratGlDXrM88po1c7kqEUBCUVRCkQj7Dxxg3/591NTWosoqjmNx8JCQe57zwfsEAgniSVEkgvUNFOYX0KdPH4GSkKQY4sRxRMX4u/37+HrzZizLxqPp1DbUo0kKFVU1fPDhR8QH4oW7uG1jWiapqakMHHiagHe7d0+Y+orjf7d3Lxu+3hDjcziOw9GjpQTDIb7asIHKqkoCrpyyqsgkJiTQt29f4v0+MX6xbphCMBTiRNkJ1qxejcfjFYgOSWLPnr0cKzvBmnXrqAs2YBrCA8ixbFJSU+jTuxcJgURsFxplA7IiU98QpKKikrVr17iICggbJgf27+fgwYNUVFbSEAwRiRgoMkQiETp36kRus1ySk5IwTRsnWgiVIRSKUF1VxcZNm6irq0fTNUzLpuxEGfXBIMu/XMnRY8dFcqpIhINBWrVqRXFRESkpyTEhhOhzG53/o8X/pgikHzOU++67bwgw4B9+8j8cpmkSCoU4UVbGibITHDhwmIOHDrF79x7KKytITk1D1zWhLiRJSDS2Rv9hnOIzHo8HTdN44oknOF5RybUTr8W0TAzTimWbkg1+v5/t27eRlpKK3+/H7/MLaJgA6TaB9DdO2qc8pX/jfN402YoacamKwnd79/Ltt9soLCigqEULao1QbIOi6xrhUJiNGzawdNFSrrnmVxSXFMcwrY24zcZE5NixYzzxxBOsXLuW04edwfnnn0+vPn3weL1UV9dR39AAQFJCEkmJSXz11Xouvvhirr7ySrp16UyXjh1olpNNq5KWXD5+PJeNHYOmaQJ+FzVea7JBir4oP+X9avp3SZLIyswkryCfpUuXsXjRItq1bcuunbv44P0PuPC8MQQCHi4YNYqhQ4aQmZ4hWtyKUP84GWcu6jd/j8z7S/z0YZsWmq6TlZVDXn4+y5cux3YcAoEAaWkZhIMhtmzaxPz580kKJNCzR3eKmheKn7VsFDkKwXIx/w4xdRbHccAWMERJlpEVUZk9euwY+w8c4Njx49TV1xMfF0BVFQ4cOswjt93DHY9MJi09HUVRMAwD27HRNQ0jYhAX58fj9VJ24gSLFi7kROlxunTpQmJiIlXVNTz42BRqK6sYNHAgE2+4noH9+1FcVERyUiL+uPjGAo0Ubd0TSzqiKkogoBBRCBaIz0qn+P+X+NfiB9256NwmsEQCWoLEtzu2s2DhQma89RZfrFzJyjVrKC0tJTM9nUWLFtG9ezca6uqprqqmrqYWIxTm3Zlvc8dttzJi+Ahu+e3NFBcVutCk6OwjnfqkTvG9n+eoO26nSALbxok+z+4Dryoq32zbRof2HWndvj1pGRkgy0iKSnJqOkOHDSM9KxPNo6F5dHSfFweJqdNncOTIUXr36YVlN4XkamzfuZM2rVrRvktnUtPSUFQNzeslPjGRvv36UdiyJZKuonq8JCQkYJgm8+d/wpdffknPXr3RVDUGP6qtq+O7ffv402OPIqsamc1yMXBAFefXpVs3Slq2xFEkNN1DICEBG5g3dx5rVq+mR/ee+PxelzwuEzEN9u7bx4svvcy+AwcoadUSS5ZRVZ2E5CQ6dOpI247tcSQZT5wfX1wcwXCIt2a+zc6dO+nQvgNx8fEgSRiGicfjYfb7c1jw2aesXruOdh06EDFNfP440rKzaN+xI4HkZHSvF93nweP14ff5efKZZ8jNziYhIYH4QDyGYbpke5VlK5YzY/oMvIEAcYEEUFQ03YMvLp4u3bqTkJSE1x+H6vGg+3wkJiXyzHMvYEYiZGcL/yDB2RFJ5549e5j88MMkJCfj9/nRvB5QFbJycujdtw/5hQX4/fFoHg+BQIDjx46xZNkyqisrad22jQt1dIRogW2zdMUKzht9MZ06dMTr9+MoCpKqkpufR+cuXWiWX4CsamhenbiEABVVVXz99UaOlh4hNzeXuLgApm0CMmHDZOWqVcx4/TVMyyEtOxvDsvH5/WTl5NC6XVua5ReAJOONiyM+IZFgOMzv7r6HpKREklNSSUlOjBWsIobFurXr+PDjj9l/6CBFJSUEQ2E8cXEkp6bSs1dvsnNyUXUdzedD83jxeHwMHXwG7Tq1p1XLFmia5vrZcVIHJPrnT2WS/B/vgPwQdr2iKOzdu5dVq1ax4ssviI+PJyU1g5TUFI6UHqWutpazzzqbjp06UpCTQ8QWGaikCMxnlDMSbamdPG2Kv0fPI7rJ1Fy1GFD5bsc2qqqqUHVNVEpsOwbZysjMJDklhX3795OamkJaWiqKrGKblutya5/id/58QpKkmNpGJGKQlpYmJkgjAjRWSlRFJRwJU1paSnFJEQmJiY3HkKWTNtNRKccNG76morKCs0eez5AzzhTSczU1hMJhvJouKm62jWEY1NbVMvudmYy77DKaF+TTvCBf/H7LIhyK4Pf7Yvj7mMzx956bf3YT9ENHxXFsHEdghB0cLMdBlWUqa2o4VlpKVXU1iqLw4nPPsXr1Wtq2acOlY0azfPkCkpISSUlJISsri7BrWmbbjtsGP1mOWP5nWna/xI8eiqJgRgzy8poxYcIEhp1xBtNfe43ly5Zz6aVjWfHFF3h0D507tqdvn74kJibECMCObWOBK6wgide+yXAKAqNQ1rMsm4OHDnH06BEWL1vON9u+xevxEggE6N+3L1mZmRw6dIiEgkwK8vLEOxCOICNgWjIyfp+P6ppKvt26lS2bNvHJ/E9IT0tjybJlJCYm0KJlC75YspBvv/2Ww0eO8PFHH9G+bVs6deqAaTlICHJnVAHFgWgLRvwpN0rbykjYsb/98oz+M/E/9cD/mTspKUqMaG45DseOH2PzN99w2aQbuXPSDUy84XokoK6+juqKSg7s20/YjHDrzbcQCCQQjkSoqa0lGA6xcd0a7r9/MpdcMhp/nA/DiPKPxHMalTn+rwyXqyDJMrYp1Nds24qRuA3DZO++Pdx+xx28P28eHTp2ICUt1TWcFImd6VaDFdmJJWaOY9OyVWsefexR5s77hB49e5KXk0swFOJ4eQXX//pGXnjlZc4651wSEhLdhL1Roc1wc0fbtPC4VfxAIIHZ783iuede4Irx48jJzcGyYe369Xyy4FPOOOsszjj7bDSPju04rkQuyEQhR+LpUiQhipKSnMLSzxcx6733uOCCC0lNTcYB1q5ay5o1a+nYpQsDBw0iIzuTcCSCdHKJQajHuaR7VVEoKGzOmtVrmD3nA8448wxKmheh+jU2bNzI5Ef+zO233MIVV11NXn4BoUgYRVYwbANJUtzuhiPkqXHwe/2kZ2YyZsw4/nDXHfTt25dWLUoA+HrTFoYMHMQr06Yz4qIL8fh8OLZNOGzEDD8VWcjYRou7Pp+HlLRMundow0uvTOeyy8bg93qorKrhwIEDdO7Ug6defJKxl49DVRQMK1qwFNOboqlYhnguNEWlc+cu9Ojdl6emPE7EMBg/bjxer5e6unr27t3LR/Pnc9OkG7nqmmsEDNs1fhXdbTGnR7tliiJjdTcpPXKEaVOnsvWbx5j80GR8upeIZbFn714WfLqQuIRErphwNf64OMKRSHQoiCqyRgvEghQvZJM3fr2Rpcu+4NE//4m0ZMF/nT/3E9auXYcsK9wwaRIpqSmEQmFoggixbSFPrMhCCt3v8zNn/gd89tlnZKWl0qFDB7Kzs0WRy24UyfmpC0v/8QTkH11g9Ebs3r2bOXPmMGbspXTp2hVF09E9HhRF4VhpKe+99x4LPl3AdddeS2Fhc/w+nytDJ44Tw2dHn0CILbqSIrBvsiTRVEFFkiQmXDOBV1/+K9XV1SQmJaFquqCw2WJy8uoKSUlJ7N23j5KSIqBRdtFp6hL+M53Po7Jzuq5jmgZxcXHEx8eLjZVl4/N6sSIGjuMQCoUprygnOSWZpCTx8MuKkPg8eOgwpmmSl5cXw1TWNdSTl5dHSkoKESNCXW0dsiShq5qQejNN4uPiURWFqspKgJjCjiBYOciShN/vE+dq2ydh7KPRNFP/p6+f/3loREIqKoKWbWNaFh5dY/GyZaxf/xV79+3H49UZOGAgy774kscff4ya6mqGDj0dn9dz0nFUTcAjIm4iIohrjpuU2D/jNPX/RliRCJKqYpoWSYkJqHoR+fn5THn0L8x49RUA1m7YRJtWJcT7/aLJYQnSuapr2JZQponhcRvXdyRZwZYktm7eyr79+1m5ehV7Dxxg7LixDD9/JKqqUFNTw6avN7Jh49esX7ueumA9q75YSUZ6Onn5+cTFeTEty/Xl+IKNmzbw2EMPA9Cxa3cGDRrI1ROuFr4Emhfdq5NbkE9ZeTmfzJvLtFdfZfKDD9Cje08UVcYwXK8cySWWy8rJ3hmx65BiCsNOVC/yl/iX4u/B2E7VZY1CS2PeHoqMETFYtHQJixd/zvHqahbMfo/U1DS8Xh/gCC4REO4R5Ls9eyjMK6BDh/bk5GRjmRaGaSI5Dnn5+SQmJAg7C0lqogjWCLv7Z67h5xSxdV2WsGwh0xqtjG/95lsm3jiJK6+8itMGDyTYEKSuvgEkoepo2pbA1gOOIyRjBSfAoqB5Ebf97g46tWjBUy++yOiLRlNRUc4zzz3FmWedw+gxYwmGI9QHQ1i2LQjEkoSmeghLtrt5hnq7AV1Rad+xA83y8hg89Cx8fj9XXXUlhw4fYsFnC4lLTGDg4MEYlkmwLiLUm9wujm05bhfSvWBDIBjatGtLTk4Wr/z1ZZ5+5mnuv/+PbNu2nWnTZpBf1JzRZ5yBz+/nWHm5C+k7GbUgXnIX5q4otGnXgdS0DF6fPp1HH32CR/7yCHt272HyAw/x2GOP06JFC1JTUzlRXoGjALYEqkCf2LYrVyzJYFvUN4Rp0bIVzz/3LKtXrWTV6incfffdIEtcfe21zP7wY7p06ULIMKgNhpDcw0mW6EKI98KJPa8NwSAFzQtZ8uVq3n77bbKyM2jXvj1793zHOzNn8viTf+bc884jGDEwzSBmDFYqlPtkTcExXd82JHRNI7tZM8ZePp4zBp5OenoWXbt1ZfeuXSz+fAm9+/ZlyNChhEyDYH0IFMlFYdC4fkcFOhxQZYnUjAzOPW8kjzzyKLNmzeaKsZex4ouVrFq9ms7dutK3X19sCY6XlaG6CBNFbSSBC/8WMRaOY9F/4ABS09NYvHgx7743iyvGj2fLls1cdP5I3nhvNp07d0b3+TheURE7Fxv3/BxXEcwtdtbU1TH49KFkZGXxxtRX+W7PHs46+2wKCwtj3Knvx0+RjPxsIVhNW/t1dXV8uWol+w8c5OLRF5OXn4fPH4cky/j9caSmpZGZlY0kK/zhj38kMTGBtm3auA+GJSZlRYlBIBo5EOD2agVAyiUyR39/JGJQWVHB5q830bp9O3Jzc0lNTRMTiSORmJjEV19t4PPPF9GiuJjmRc1JT0sTP+/6XDSVsPu5QLCihLzo1yA4M1u3bsWybAoLC0lITiKChRGO4Fg2qUnJVFZUMHPmTJISEhh/xRV4vR42btzEylWrePOtt1m+YgVHjhxm34H96F4v69d/RU5OLs2LS4hPSCDYEERVVGzLwh/nw+f1cOTQITZu2sjr06fzzdYtTJx4Pc0LC2IbuGiVxnI13P/l+/T9UqR0yi//JmLELvfli0QMLNvmiqsm0H9Af0aMGE7/AQMoKiohN7cZLVu05Pe/uw1d9zBw4ABs28EwLFRV8GwcQJFlKquqqKyuQgI8Hq8LwfrHi/8v8ROGC+PTPTpLly/n008/Zf2Grxhz2TheemUqrdu1Z/68eZw4UUbz5kV4PB7XtE3CiEQEltcWrQ/LEeaA0Xnm+IlyvvzyS1586SWOl53gnBHDOW/kSEpatCA+EE9cfDzJycm0atWKlq1bsXPHDsoqK9i9bTfr167l2NEjHDl8mB3btvHZgk+45aYbWbliBR/Nm88ll15KxIiQmJjI0DOGUR8KYjtQVVeD6tGJTwhQXNic3t27M/nBh6isqCA3N5fEhITvSX+6ibZbZWy6KY52OKNKTL/Evxb/aK5pJFH/7b8dOnSINevX8t77sxkweBAXj76E7JwcTNvBdPlLhmmiSAqyIrFs6TJKSkro3KkzrVq2IDMzk5zsbLJzsomLEzw6WZJoKg38fQnjH3zyP5eILbdi82s7AglR3xDkSOlR/vryS5zWvz8jL7jQLb6ZAtGA6DJJsoQZlckl+k7I2JZDKBwhPT2dYWefze7de1ixbDm7du2mrLKK2267nZAhDAFN08R2HFTdg6rphI0Iliy6FIpLwhbmhQqBQIDxl13KV1+tZ/XqVaxctYpBg4dw1jlno/u81AeDKJqKgwRud8JxrzOqYKdp0SQVAgkBsrIy+WjuXI6VHuOjjz9m5KgLGDxkKHEJARpCQTw+L4ZlorjKVI0IBsklQ0tC8haJ+PgA6ekZHDtxgpVffMHrb7zN5VdewWkDBqJoGg2hMI4kgayALONIkrAeic0d4pmSJQnDsmjevEhwax2JOXPm8MUXXzLq/FGcde5wJFkmbFtCqNYdx5iBX+P2yU0wBSe3oHkhxcUlvD/nfVYsX0FtbS0FzQu5ZPRoFI8HwzKx3c6W3MTbTez1xBiIvZ4wEMzJzuXiSy9h6tRp7Ny5g507d5HZLIdzR56HqmmEI8L5zInCIWW3Oyw1CpHbjkPEMHBsSE9PZ+CAAbz40sscP3GCeQs+oXWb1gw78ww8Xi+hSNiF5Co4sjgvRwJkCc2jx2C30Vc0NTWNtu3a8dHcj/l282ZefuUVpr35Nh3atyclNVUcT5JE90MSnR7DNF11MxlVOxnFk5qaii7LHD50kPfff5+BAwfi8/n+Bnb1f1IFKxrhSITq6mo0TSWQkEDEsDBxME0LwxL+FYXFRbRo1ZLs7Gw+mT8Px7bp1aMHrVu2FAQqwxQvbHShbaJW4SAw+YokueRmUQzwejwMHjyY5cuWcdXYsfzqhusZM3YcRUVFxMX52bxlMxMn3sBVV1/O8OHnEkgIEI5EcGwbr9frwjH+1sH2Px2nergcZJKSkpgz532MSISLCgvwax4sFGF0duIEe3bvZunChVx62ThOlJcxddpUPvt0IW3at+XKCVcRCARYumwZny5ezLuzZrN71y6Gn30OKZmZ5OTnk5mRiWWY+L06O3btYMf2Hbw7cybvzZ7NpRdfwptvzaR3r14CahBVnYqebxSCoPxI1dd/tt3gqsMEg0F27t5FWloKo0aNwjAMLNvBtG1CEYOWrduwePmXnH/+KFJTUxg+fDgFLpxM5LtikxE2ItTW1aGrGlEVjyhB7Jf4z4TjONTX1zN/1ixuu+tuzjpzGLfceit5+QVIksyFF15I69at+XzRIp599jlOHzqEfv36CA6VrmHbZiOHwhHJTCgSwe/R+fDjj1m7dg2/ueVmmuXnYUtu99EWvgPhUBhNUUhKTsY0TcIhgyHDzmTyXXdx5MgRpk6bzozp09m+bSsAH8+dT+/evUhKTmLbtm1UV1WRmZkRk4g2LdHVtBwbw7JJSEwkJyWVKVOmcOZZ5+AAN900KdbNiIFT3TkwWn2PwQOR/8bg75f4x/HDIJ5utdI1EYgq+aiKimVbOLaNpmocLS1l2bJlDBo0mJEjz+dEeQX19fVIiiqqmwgOTygUIjsrA4/Hw5HSI4TCQQAsVypUacoz+0cbi/+66UgkDJbARgoYiyTT0NDAgQMH2LBhA6MuuICExACVlVXoHg+maWHZjcVCXVPd7oWYly3LxO/xEApHCIXC9Onbl2Olxxh30QWcP3oM5wwfQWpSAgeOHhNnIKtuUicKEQ4gOcJsL6rQKUkypm1hWSbN83Nplt+MCZdfTvc+fbnqmqvJys7k6PHjsbXadhXpHPdFVVUVIxwW76nHg6KoOLbgpxYUFNK/f39uunESpKRy8+23kpWdSWVNDUjQEAyiahqO5crZRl3dXYifIit4vV5hUKwo5Ofl0aVTZy4YcQ4AU55+SnSLzEZ/CaLWQIrTuLa6hV3cooVlWSBDdk4uRsRg0nUTAJi0fTeyquCEJRS3SwEueL2J4p7blkJCfE7M13Xk5efh9eo8/fhf+MP9D9C2XV9S09I4fKLMLVraQl1QEgmWhJBblmRFyC47Dqqmo6kKtmnRoUMHklNSePal6UwYN4Y2bdqQkpzM0SOlyKqCqqhETAFVVF2OiCRJKBJEwmFUVcHj8Yr3VtNpV1JEWlo6v7l+IiNGjyEvtxmBuABVNVVouo7pOBhGBEeWXW8UKaa2JssSuq4TCYXAEZxjv99PUfMifnfTjQAsXPgZ5dW1Yi5QFdcN3v0518A5qtRmuCIjXq+Xuvo6UlJSaNGihJryMu68807uuecekpKSfnLyeTT+KxKQ8vJyVq1ehcfjw+eLIyEhkeMVZThIYpMvicq0YZgMGXo6RsTg/dlzyMnKpnXLljiuLrZj24RNQ3AeHCnW7VAUReCzm0ivYYOmqpQUFzF12lSunTiRL1d+yW9/81vatmpFUnIyL732Bm+++gqDBg8kLTUldr5RqVYgZkT4c5rHv0+mFvAfhwEDBtLQEOTTBZ8yc+bbDD5jGK2bFzHv0wXcc/c9VFVVc94FF+JIEpMmTSI9K4u/PP0EGenpAlpkGIy64ALGjBlDVXkFb731Jnf+7ncAnDd6NK1btqJfv74c2HeAZ599mh3ffEP/wYN47umnuOLy8Xg8HoHXNAxUd/KKQpNkVz7xn7/Y/+kfGlHuf/fn3EKHaTkoikRtbTWzZs2hY8cu+OLiCVZUCm1xCSJmBFnR6datG717dufGGycqpwN8AAAgAElEQVRx+ulDAdi+fTfbd2xjyLChxPv9JKemI8kiqbIty+2M/HQqXr/EPw5Jkjl89AifLPiE8eMu4/yLLiCvsIBgQxDbBk3V6NS1CympKfz1hRfYf+AA/fr1QXEdfGO8HheyJ5yWRZXy0OFDpKalkZGdicfnpaKyUiwQlgmOg9/vwzJNIsEQoYYglZVVFJWUkJicSGJiIg9OfoA7f/97qqqrUTWVrKwsdFcOsq62njWr1hAfF8eJY8dJCMRTF44QjoRxcGVIJYewaZAQCHD60MEEg8FG7geNc4FD1PW7cT6UZTnmkPvvwAX/X4qTJL4R64TiKqEBqLIiqssI9RxV11EUhXBEYLVD4RBer/BwkiUZXdWIT0jis88+ZfOmTQwc0D9mrheVL42pM55qHJ3/4d/+a8Lt6kjibWwIBUlMTKR7t+60bd+ey8aNZfHi5aRnZYpNmyShyqow5QNMMyzGRBFwGtmBUCiMZVskJ6Vx3x/vZ8vWrUx59gUsy+La8ZfRuUsX2rZpQ1V1tTDwc3BJ4BKqJAuTPtNAVXXMSATHNkmIj8fn8/HCSy/x/vsfMO3N19mzew9zP57LaTU19OjZi6raKiqqavD6vO5G0pWGt2zhrSHJWIYwLAzEiedg3vx5/PbGSXyycBGfL1rEK6+8wplnnkXvfv2oqKxEQvC+UKL+DxY4DromfFEUB4L1DQTiA+A4rF21mnvuvYfnXnqVp154kfvuvZeXp05FtTVCoRChUAhN9yA4jaKY69hNYO6WjYnrEWbDV+vW8uorr3LrHfeABDfd9GvmzHnfld53fTCcRj+l2HMru8mz22XCcUhKSuWDOXP4fPkyfn3LrdQ3NPDyCy9SlF9AIC3NnS81YXRo265nioxhGCia5haORCJoW+J+PP/Mc7ww/S0evvs2jpUeY/as2RQUFZOXn09tTQ3hcASProMsETFNV/lQ7Cc9uihym4aBR9eprall2eeLeXfWHD5f9iXPv/Acb8+cSV5+vjAuLi8jYkTw+HxYlo3j2LHES5IkwS+0LDy6B01RqSyv4NDBgyxa8Alvvvsef/nLo9xx151M+NWvyC8o5ER5GZLLrRU2CC4MTpCHsE0Tj64TamggKSGBSDjE7PffZ9c333DPPffQvHlzcaubJB2CH+WcEv7+v42fbQLSdKHLzs7m4gsv4r33ZtEsK5PHn3qKiy8bh6qqRAwD0xByZDJiwx8Mh+jQsQNpGRkYlkV1ZSVl5WWoikpRSbGQcXMxgYqqxJKDKFkdaIT/OIAtMeC0fgw4rR8tW7Ri/iefUFhQwGdzP+Kbb7/lmWefwTEtWpQUcfaZZ5GdlRXTHv+faYj/mYgqRkWhFpZloesK9Q1BiouLGD7iXB5++BF+PXEiAM88+zyz33mHgwcPsnDxEgoKCxh5wSi8Ph/1DQ2EDEO4OUsSjhHGsExq6uuorq1l9br1ZOfmUF1ZydEjR/j66w3s2bOHp6Y8QX5+PoXNmwu9cDdpMxwHTdNi5xaVJIxCxuQfqwPyAyO6HiuyhGla7D94iCdffp1Nq5YQDIYwTVNU2zRhKBU2DN6d8Q6Lli7jsUefZN7cT5kz5yP8gXjatW/H2zPfZffe3Rw/dpzi5s25fOxY9xoF/0VWf0lC/lNhWAZerxdd10GR3QXBwZEk0crHwSf5kCSZ+Pj4GAQCIBQJo+sa5eVlHDpyFI8vjuysLBJdmd7du3fTp3cft1AiFifDNNFVlXDYwLElAvGJVJVXsmvnHqxImJSAK/Rgi4XN40kiJTU5Vq2MJgUZ6akMHNCPl158AY/fx3kjR9K7/2nUhxpoaAhhGhaWLOMoMoZjU1lTTVGLEkwcZCQM0+TI0cNYhklJUTGyomCYwiVXzH9OTKjilwTkfxlO0y/FX4TEqdj86rpOQyhEeWUFDz30EMXFxXTp0oXBAwcCQhzF6/WToHuoAjyaF9mFyjiWkGi+8ZbreW3qywA88Ic/kJWRiWFEsG0Lj8cjVKH+3hjG4Hg/7Bp+VpU1xPNpmmbMyVmRZOK8PrcsoPPg/ffz8rPP0qaokIpgGI+mEwyHXPdvOeYn1WjGpwjCsmWRn5rOm++8x18euI/pr7/B6EtGc+TIEVat+pJLL7qYDV9vANsWktxEx1eYmMqmgk/RsQwTTZLw+uOpq6nh63VrufG663jqmacZe8kl7Nu3j9///i5WLFvKlGeeITMzk5RAgkhqLNfIzhaE50gkgtfrBUVYDtTX13L0yGEefnAyd9x9F2edPpRWLUq474/38dfnXyAzK5uWrVpSVlFJKBgS85zjoEiuY7z7zluWTULAj6bI7N65k7FjxzN29AXccM3VXHT+KCbdcD2T77uPseMuo3WbNhwLh4RErxPt8hPjzkggUAu2Q3pyMrfecgvr1q+nT88ePPbIZBygWfMWXDpmDE88/hgpWWmEIwL+5eBKE9uiS+FIwoDRbdiQlp7Gn/70IO/Nms1b06bRpnVrNm74mnvuvYfCgjy27NxNTm4uwWBQQM4kCQlx73RNwTDCGGHxOxICAVRV5fVp07n9tzeycNFiOnXqxKaNG3n9tdf4aPZsxo4fj65p+LweIkYE27DRNR1VE3O5onkwImFkSSLe78c2bZZ+8QXjLh3N62+8xZABfVE1iSVLlvD+rHc5fdgwOnTuRE1tA4Zp4Pf5BKLCEgJGmqpiWVHPH+GJtmHtasZefDHPvfgiYy++iH59e1PYLA9NUTlt4AD69j+Nmto6vC70T1VVIuEQIMZYeLM4eD0evB6NWe9+wP1338306dMZP348ICR/o7YGP7Xx7M82AYHG9ltCIMA5w4fToVMnOnXvzq2/+Q21DUF69+1L1+7d8Xg8WFbjpNkQbKCsrIz169ezacMGDu4/wInjpYSDIUZedCEdOnYgJzfX1eIXKi/RFmzUhCYqf2FFzJjZz9bNW5kxdRqtWrdm/OVXEJcYoKioCMuM8O3Wb/h6w1d8+803pKak4Ikavfy9BOQ/nJdEDZps20bXdZYsXcqe3d+xedNmAgkBbr/1NqY8PoWu3TpSXVVNbk4udbV1pKam0LFTJ7xeL1VVVTiKwI9ajoNtmsR5vCQlJrF7x04qKirweL0kJyaRn51Nu7Zt6NatK/V1gpzuIBYLy7RQZDnWhYqeH9CI6T2VOda/KaI65dW1taxZu5YzTutJUXExldXVAmssSwITqijUV9fwwQcfY4fq+eD9D7hkzGg6d+5E67ZtiUsIUFRcwiAGc3DvfkzDQNfFcyKUsX5JPv6Toes6vjg/Pr+PA0cOx+ATpmni8XkE5ECCYCRMXbBeLIhAKBxCBjZu3sTv774TGRWfz09VVTXp6emUFBfz9uuvMXjQIBLjhZa9YZp4PV4kWSIhIYljR0tZt2o1v7/jTnZs3cj99z1In169AGHIZVuNKlq2Jdr/oVAITdMoLi7mD3/4A+eNHMmEK3/FM088wYOPPcH1k27A5/EAEjIOCg6KaeL3+9m7dy/PPvss+w8cYP/+/VRXVVFeWcnws87i7rvvRlXUGCwwloXT2D39Jf4XEesyNHbLZXfTumr1KtauXcsdkx/gzt/8loZQkLfemcmfHnqImupqHEkiPT2TXfv2kZaeSUMwiK7r7Ny2ja/WruPG66+lMK85v//9nVx33UQKC/Pd4o19kmnd/88RJe5HO3mGYcTIvInxAQ6VHuPaCRP47U2TuPmmmyhp0RrTEG7almWhelUi4TCSLtSqoo7nS5ct48oxo/nrK68yZNBAfJpGYbM8Zr7xJj6vh0S/h607dpGXl0/EMLAcAVmUXWl+kLBlBY+uEomEWLJwIddcdTW/vulGxowZja5otCxuwY2TJvLQnx7m9Vdf5fobJ5GYkERYBtMUKkaSI/y70tIzaGhoQNdVFEVmzpxPuWLsWF6Z+ioTrroaB2heUMAll1zCOzPfYdY77zDivJG07dCecCiCYUZivCPHcZBU3eWEOOiywltvvskLL/yVl59/ihHnnQdARnoyt9zyW/r27YPPpzNw4ED69+tPfX1QcOhcQ6voplUgsSR0ReWtN1/n+aen8Nrrb3Laaf0BsbwvnD+Xdm1bU5ibzR333UuiCwFyBE7VRV7FfMuRZRmv38fnny3i4Xv+wONPPkWrFi2J8/ro1rUrM6ZNp6CggPPOP5dVK9YQ5/VgWRq25QjBDVUVG3N3o+3RVKrKK9i8aze/mTSRm2++laGDByHJEqefPoS2bdvSumtX7v7dbZyorgZJQXXXasctBvm8HlHYNQwCcX7McJjt27cz7tLRjBp1IeMuuxTbcBjQpw85GRlcMvpS3nvnXT6eP4+c3FxqauqQZAXV47qju5wu2QG/z4emKtzuJm8TfnUNN1x3HZZjU5DbjBf++iKLPlvIt1u3UlhQSFFxMfX1QQHjlBV8gYTY+6ArAjKWFIjnuonXsXzFF6xevZpWrVrFuDC6rgONXEA4uVP7Y4bkOM5k4J4f/cg/Yti2TbSLVF5RyYoVK7hg1Cj6DhzEpEk3kJKczImycsorKjGMCGvXruXQoUO0atOGoaefTk5ODtk52VRWVvLAA5Np2byQiy+8mOLiYnKzMsABM2IiuRJqDgisoCwJjKAM8xcsYOFnn1HSvh09e/akqLiEulAIRZbRZBmPovHV+vVsXLOWfv36069fbxyLmArW9428ovJ+sfixEswYXFK0MB2pUU6zCY8rhkCKWAYVFZVcPv5Kzj5vBEPPHIY/Pp6Az0eCT/BcZkyfTn6zPGrr6mjXsQO9evfGFx9HsKEBTdNQFAXVxUOaEYPjpaVMmTKF6a++wtZvtlFYkB9Tsmr6QDsuJjZ2f5pk2X+v0vo/cMn/udvkMtliVd6/FxIxZaDyigqeevpppr01k61fb6C2oc6FiTlomheP18uWzZsZ2KcnRZ27MffjD/F4POi67lasDWRJIs7vpaKsnGB9PVlpaWSlZ2BbppC//KW6/B8L23EoKy/joQcf4lD5CW64/gY6de1CQ4PoJPj9fjyaztEjR5gxfRr9e/fivBHncfzYMZ559hn27f2Oyy6/jLZtOxCIT6S8opxdu3ZSUVHJVZePo7BFS8486yw6dezAaQMHkZiYzOHDh/jggw/48wP3AfDrm35Du3btGX72cHJzs7AxRHVNVpAVOSZFraqiKisWasd1CZbYuHEzH370Eff98V7OPP9Cbr75tyQnJ7Nzx3b27/2O5Su+4LNPF9Crd29GX3gB6Rnp5OTk0KK4hFA4zOuvvcbDzzzJjGeeZ9iwYSQlJuLRPeJ9tWwXCvmfHaf/qvh7c0uTRC5sRKitrWXe/HnMnTuXnr1706VrFwYMGoSFQ21tLVWlx1m3bj2zZs9i/94DtGrdmk3bd3PluLFYtsXjTzyJHQpz5pmnc+011zB4iOiYWIbpbqCFkICqqqc4pZNWhth3ftC1/ByfhSbnaVuWcN9215dIxETXVZav+JKBA/pz3gUX0r17d7fr7qCpKrYj1MQMDBzbFmu8qnL7b29m+Mjz+PiDD8WxTcslcMusW7uWnr16MfzcEfQdeBqarsfeT9sWRQPhYQW6qnL82DFmz3mXzp0689prM8Tm1TFRFZVQOMLBQ4do27odAFOefgYbV4bXBgWhphiKhJBkGY+ucuz4cRZ//jkdO7Rn8oOTyUhLj23+bQd2797D8BGj2L1zK8/+9VUqKypBtmLCGZZlxcjHjmXy3e7dfLF8Bf369uXOO+8iv7AAM2wgyRKKpvLoY4+zdMkSPluxnEceeBDb5dvYLs/IjnI33O+psspdv7udZ599jrPPOoui4iLMiIWNha7rvPzyy3z04YcUt2lDSkoq0bW5EaUi+C+xArEscdctt3L7XXfx6+snkZuThWkYqIqCaRmsWbWavzz6KKnZuRQW5BNISMAyLUxL8H2icKKo1O22b75lxtRXee6557jhhhuwTUucgyxjmCaLly7h7DPPou+A/pwx7Ez88fGYltnI8JUQ87Cmoas6mzZ+zaKFn/LHe/7IxRdeSEJSIlYkgux25j5buJDJkx8gkJDM8PNG0BAKEjQiMaUuTdGQEcm05MD2bd/w0ot/5dlnn2Xw4MG0bduWUKgBTVVRVJ0Fn37Kiy+8QHVDkLPPORvTNNG9HizLIhKJxArOsi2gdjVV1dz3x3u5/4EH+c1NN5KYmHgSp0dRlJ8k4fh+/FckIOC4LWQbj8dHJBJh0WcLWbBgAc889ywAAwcMorikBT169ODzJYu5YPRFtGnbjuxmzYSutyyy8lBdA1u2bOWNGTOI93qZdP1EunTqTLghiO7VhRyhJGG7WERLAo+scN6lF/HxzNnMW/I5bdq1Q/V6aHDlaXVZIS0xmd07djL1xZcoyM/j9ttuFlQSF9h7SouHn6KV3SQBEceVYi+JhGA7CIylIFVXVFTx8dy5zP7gI35z682069yRsGEg4yAbJklJSWzevJk/3nsvCz/5hHfmzKH/gAGkpqYSCoViSYgRiXCs9Bhvvv46X61dx+IlnzN27DiefvopkpOTcZyTCU3f56H8k5d3Uvyvb51Lbms8YJNEyCXm4UK/vt64kXvvv48B/ftz6623UVVbjSqpeHQf9cEG/njf/Tz35GO88vY7XHjJaOrq6whHBPxBkiShAW9EaGhooK6mhszkZPJym4FjgWWDqvFL/Dvib1NZy7YpLS3l4YcfpqK+nhsn3UCrNm2oratD04Qiid/rp6qqitdem0FuThaZGZlMmzGdDp07c9aZZ9C+fVts08EIGyiKgt/vR1NVfKrCfQ8+RLPcHA4fPszH8z9F9XpZvXghPXv04MKLL6a4pCWnnz6ExEAgdlaWZeI4tssvaUJYthvdnWVZtOkt2wZZRlVkXnl1Ki+98DzrvvqK9h06MmLEuWRlZZGUmsKf/vwo548axcP33UeDaRAMCcddTVNRFIUly5axYcMGIrW1nNavP507dSY/Pw/LNIViSxRe2qR4IKodzg9KoH9+CJ6/fRYaEexN3BK+VxQ5FV1CSLC7P287f6MYFhVYkiBGgN20ZRPdu3fnnvsfYNSo88nIyiQxKYljx4/j8XoxLZPmGVmsXr2a6dOnU9KiJWPGjGHNurXs2bWLAwcOkJSYRI8ePencuQsFBc1wLNfDQm4s4AkJUv7OGP0LCcjPY/D+Ntzikhgv+aTztG0H27JRNYVHH32MHTu2s2PHDtEpMQ1M02TtmrUUFReRlZEe6w74fT4yMjP5w33306plq1iFGiT3nZCYOmMqK1euYuvWLWiy4JUaRoRVq9cS8Pvo0r0Hlh0lvKuMH3c5vfv0plPHjmIza5uCM6JohMMR5rz/PlOnTaWmuhqP7kECqqtr2LxlMwDDhg0j2NBA2N0bXTp2LN17dGdg/wE4OFimiW05aLo43mefLeStN1/nu737URQFr0cl2FDPmnVfAdD/tL6EjAiapmOGDUYMH8GgQYM47bTTcEzRIZIVFcuxCIfDLF+xgjffepMd27fh93iFvGttDRs3baFDx3bExccLbyXDIGIY9OrZiylPTEFzncsbpcrFBmnuvLk89eQU6mtrUVUNWVaxLJMvV64kNzub3GZ5+OOEc3moIUiHTh145vnnkJFi3AvL5YZoXi/z5s3jz396BNM03AKOQnVVFZu2biEzLZmikhaoqkYkEiYlNY02bdpw2223k52dHXM0F2MlU15WwcaNG3lw8mSRxLtw/dKjR9ixZw9ZqUm0atuOSCSCA8TFx9OlS1euu/Y6SoqLsSzhtWMjuJ7HT5xg1+7d3HnX3QQbGlBVFb/PR3lFBfu+24eiyHTp1pVgUEgIOzhcdeUVDBkyhFatWmKZFpZtIEtC2aq6upq9e/dx7733UFlRIRJFSaayqpLNW74hLzfbFVMR/KjjJ0q54opfMWbMGJoXNY+hjaIJWdRKAv71vdoPiZ81BCsa0VZqtG2m6zrnnHsu/fr14+Zbbsbj9ZKekQEI4nh9Qy3l5eVEIhG3Qm3h2BCMRNA1D3379aWkuIitW7Zw19330LZ1K6Y8+QSOZceUYERNyEF1b/rwYecS0OLYsHY9XlWnY7euGA6YoTC2bVJTVU1qSgodOnZg3Zo1VFbVEIiPR5EaHYX/ZsL+CSfwpqTSpiH2CFFyE5hmhBkzZnDxJWPIysgQpmOmiWWaeJAwwhFyc3PJzxdKTuOvvZbeXbowcuRIunXrRvsOHdj33V5efeVlZs2azfEjh8nObc7OXXvISE8jLs6PZZknEd7/Nw/yj5JsNDmYcKhusrH43rlJrieCbVnIikzHTp2YPWsWXXr1IKNZMzp16kR1VTVvTH2Nlau+ZN+RI/Qecjp9+/ShtrIKwzIBodvu2A5GOExuRgY7du6grqaWrGQhXmDb9i/8j38hmnb3/u4/niok53sfEXwInzcO07DYvX0nZaXH6NCmHSnxCdQHG/DrOj7dw6HqGg7s3cfDz73A72+8gQnXTaRz925ImkplxESybCTbAssibFkkxAcgyU92djZjxlyKZZr06NqNo0cOc8MV42jRsiVdunRB1/WY6o4t2S4Z+eQpOvp4yt8TLHBksdk1TQNV8TDhqitp364t4XAYn89PixbFJCUlUtdQz+tvvEnEiFBtRAiGQoQNE1uSqG4IomkaQ84+h/ZduvLl0mWsWLeOaW++ybSXXiY+3i8qmpa4a7bl8rIkGYGedJpsKhoH5fvDEC2IOPy0C9APK1Y4p4DJSo3dWRdS0rRAYdsnf74xKTRdvpo799pOTA1NUVQkVY7JXThAKBShtPQYIy4Zz/xFS2jRuiWJSUlEDIPjVTWge7FkFdOCiGWKzZCm4vf7aJabQ7Pc8wkbEcpOnMDvE+o4ult5FyII4hkR5mNO49z/g+7Lv/qhn0G4m9rvrzPiHohukOM4TJx4HaWlpVRWVhJVH3Nshz69e/PA5Mm0LCmO/Zyua8T742he1BwjEkJWVOFPgYBIOhKMvewyevfpTUNtvasYJ1FfX8+TT0yhc9fujBgxIgYlkiSZnJxmZGelu0mpgiyrMVVOj9fLueeOoHXr1rHNqyRJHDlyhI/e/5j0jHTGjL2EcDgc6zbk5zcjLT0NB8v1zFJcfw4Hj67Rv39fWrYsoaa2DpDQFCgvL2PBp58SDoeZ8KtfETEiOJKEbdoUNS8iMTExxk9S3O6nLMn4fD569uxJSYsSKsrLkbGRFZXS0lIWLFjA8BEjSElNcTsgohOSk52D7tGQHEGmd2LjIuBWpw0cSG5ODkYkLNSrHFGwfOyxx5gwYQJx8QF33hPHy8jIIM7rja3PEhKa5nGLITBk0GCyMjJj85KsyOzbt59pr07l9DOG0KFjx9j16bpOfHwc2dnZOKLNhIRIWiQHMjIyGDZsGBkZ6cJoWZJRZJktW7ewePEiuvfoTr9+/bDMRt+ZpKQkCgsLCRthdI9PcIokYY6dlpFBaloaTz05hVDEQFFE4vndd9+xbds2dF1n2LBhLkxMwrIcOnbs4KIpHHFe0WK5bRIIxNGyVQl//vMj1NbWxjgcJ06c4Pnnn+fcc8+le/dumKYQHDBMg/ZtO+L1ek9KMKJJx79Dghf+SxIQUXGzsV3zP4BgQwPxgQCJrhtktIhtWkKe1xdtN9sOkWAYzaOj68JEsKa2lozMTIakp2MbJn9++CFqa+vRNBVv1DzObcO6AlqMuXg0Xk3nt7+5ldSHEunWrTuS7fw/9s47Tqrq7v/vW2buzO5s77vsLr2Xpa0NUMQCUlQQxd4Vk2isCVGTqNgTE9TYDWKJioKNYhSUIkXpHZbOUhZYtu/szO2/P86d2aXokzw/EzVPzusF22duOfecb/kU/KoP17I9Z9MkiouLmf/Fl7z66quMv/lmQgmJ3oT5YVbvWNfjqOEIVDhARcUh5n05l6cmPY2mBYhEhGSjqijISCQkJLBk6VLmfjGX3z74ICNGjSIaiXDvffdz5y9+0fyafo2brruOe+6+m/bthCFjrKXX0tOl5WT+Icmssc0GOHGrsWU1NyYN6OJ5LDi0Kirk2nGXxn/9yacmMfaSi5kzdy6lpaVkZWQS0aP4PB1z1xEqEgkJCXw5fx5TJk/mvTff4pm/PMuQIUPo2rkT0UiEQCDhvzCsf8tolp+NDctxSE5O4o9PPcVzLzzP8y+8yJ+ffZYxoy/k+utvoLy8nNx26Vx78810696dR7p247RBAynpXUJjuJFIOIKDMMsKqD60QABclyNHjkBtE7M+/ZRRw88jNyeHoUOHHnebm58V4c/g/BN8ixjG1+fzxQnqJ598cvO5WUI1yTQs5i6cR25ePgk+P4ZuCBUdIOiZMFZXHiHo1xgzZgyrWrdm0ubNbNuxnf69e2O5No5nvqj4hXiCbdkYhk0g4I+fh7i20nHXuPnK/+vHP/YUNfuaxI7bdVuYiiF5YgTePmR5a3m8LYIIXm0HWVY9jrAoOiheN9O1hbz22nXrWb9+I716l9CufTscXGob6+nbqzP9TuqLrps0NjYizOsULMtCwUULaoTDYQ4dPszU96dSfOc9gCCLan4/BfkF8bU2rr5Is7fLsbyd//jVpTmyFR9anHBsDzJNk2AwSPv27Y/ah0zvWWjbug39+5/U/JK2JwHvgiI1m8ZKkoSMhGGZyMh06tDZk2QVs7y+rh5Z8tGpY3v69OkDCFgceK7rhonq94nnyBVO55IsgyuREkqkT+/euHYMQqeQk53F0sXfkJaeSo8ePY467aihY5o2sqSiyD4sI0YqF3MiNSWFtLQ0HC8p9qkyVUcOs37DBhobGynp1Tt+XiCggTE1Ksd2hJ+GTyhZAaSnpZGelobbum3cJ2jturWkpWXQrn0HCgsLRXzkzcsYnCjWAow1P2LHHkpIoE9JSfwHpinEBLKzs8nPz6ewsLDZJNkVliVGVPheqD6fB6d248GgpgUpKekThzUhQ1IoRDAhSEF+IT279yIjKxM87k+8EOFKqHCd0tAAACAASURBVHKz6IaLi22LNbZPST+hbOoIGJjtOKxYvoLWRW0pKemLEdXx+f3CMNKysW2B2nFdN1bzEt1P08Q2TXqXlOC4zd0G2zIo37OTLl260Kd3r+b5LIFlmMixYkfcsNmOw6sSgj66du1+VKd2//79pKdn0qFDJ3r37nfUfGlqDDdD0H+gReEnkYCICSchywoet5tgYkIchhCfeBC3kl+zeg2t27Shbfu2+LQUamvrhLIFQuIwEmlCciWSk5OpDkdoaGwilJRAfWUj+/btxzB0CgoKSE9PJRAIkpyUSJviYhKDfnZt305tdQ1aShLRcJMwArJMHMciIzONvn17M2v237n5phsAB0lywcv64/33H+g64nFPJAWikSizP/2UYcOG06FDB3RdpzEaEWR8B3AdIg1hdmzdyp7tO+jerRulJSW4wNzPP2fv3r18MH0aiqwwauQIYRCpBXBwwGkmuov3/te18f6pITV/ONGhxEi3rownCSgSqd3le9m+YwfPv/wSe/fu44orLuehByeytWwre8vL2bt3LwcPHaKpqYloNIriWgQ1jWgkCq5DMBhAUSV+O+HXPDdpEqecchoTfvMbhgwZQru2ImELBIP8HwgPftTDcRySQglMuOdubr5lPC+++CK3jb+F28bfAsD9Eydy1RVXUFa2jVWrVoNt45MV9HCEpKQQET2KJEkEAgEs02LWjBncePWVZObnc0q//nFxitiIKSDFVKbi0uCq/E/lobGKV0wyMaYkF1OPU1VhuGVbJhcOHcFbkyfTrmMHzj37XNq2a48ribVT9oxCLcNAckFBYLAVVaUxEuGbr5dy7+8fwSer3HXnrXTu0olWeXmEPLWv+Josf7th4Y91hsdNAI+58DFJXNcVwWxsHY35hrpescK2LGF4Jss4jk24KYxuuXz22d959A9/pH3rYvLzcpn+yYdE9ChXXHY5RYWFREzDMwmLJTCiKxvUAig+lR3btnHFJZews6yM/ieV0qtXT0CIJsRci1t6thx7/CdKQv5PjPj9xKu4u/H5qXr3KUZQj5GmDcMAxD3VdT3+e64LTQ2NJASFXLbi8yHoDk6cY2LbNqqiYhkWriKLzz1zwrq6OnBtHEckHq7jYJkCpmlEheyvIssC9m0Jx3QBl4mFaOJcbNvGskx8XnKr6yLgdT3OhLAUEBDJmEqf4jl1O44DrvC/EOuC4DeY3jnHhm4aaD4/Pq/7KiF8R1zbFskQYo66djOPU3ZdFM0v/Ehcl2AwiKr6cAHTtPD7fZi6gHe1hMjFSNyqx71xJXFJHUesg4ZhoOs6gYBQH7Rt14OkKlhWMww11mmR8BI4WcI1Y8cqRARkBBxd0zR0z0NFeKHY8UXJ8Qz6dFOP80RsyxZcG82HETVRUeMFZcMw4msseAIIto2MMB52TItIJEIwGPREPTwvHllG9vmalS9tF1eWPOiTgmWK87dNsabgNEOjLNOMP+t+TcOxBYfHtcT1U1VfHEJlGCa6rsflkgOBAK4dK1Z5BSOOh4r+u8ZPIgE51pU39rFlhUfXdSzbxe/z0bZtW+79zQTmzJnLw48+IlSv8gtwXIeGhjCyX0Xz+8UGqyjopsW+igNsmbeZz+fMIRRKRAtoVFdX41P9XHf11XTq2JG8vHzGjRvHl5/P4azh53HK6YOQbBvHtkhMSCQa0Vm5YiVLl33DQw/9HtXT1Rbn8INdvvjw1mHRInTEgrl92zZKS/vHF+aYgZKqyCT6/ezavZs9u3dz6RVXkZGeAXhSeECHNq359d13x1/fcYUjrxsz5mmh6vSDJx7eaN6IXVyaZZdji4iEULWKHe+6detZsWolCxctIjs7ixtvvIHWbdtSXFxMRI/SpWtXLMNi6/rNbC7bzPVXXc3Xy5fz+Zy5nHfuOXTu0pnkpGTmfPop119zFcVFrXn0iccZNeJ8Clrlk5qcDAisv9gE/+2X5P/sODYoUyQZ1S8TiejU1Ney/8ABIrrODb/4OcXFxSQlJbFr506ef/FF6qprkCUJ2zgZoymMpsg4uk6CouJKsHrlCpYuXsQD993P+ReM5me/+BklvUoIJSZ7lT1VxC5IKJ7qCBDf9BxvQ/1neYAt+SFHEQldFySXpORkHn54IoMHn8Ftv7iVRx57jMvGXsztd9wlXHEDmjC2c2wa6+ppCodRFZXfPfAAwaCfVnn5/GbCr3Fsi/Xr1/PxjJmsWLuB1176CwW5+aSmJuPzq0J7o2WX4NvGv3u+/wNxeFzAw/s6thZYlo3P50lmOw44EooiCMaOJQIJU9dpCDdQcbCC96dN55u1myjt25t7f/Mr+vbpS1FRIXv2lLO5bAtLFi9m0nPP0tgYZseOHSQlJZGSkoKsCLhmVeUhPv7kE+6/627GXjyWO267lZJeJQw47bQWiaUqOiXevf428Y6jXO2/66L/J64/LQpvsbghLusuqyheMOm4oPq8AoGk4PNrogjluNiOS2IohGu5qIqnXBgrHbvCR8SnqZiWg1/zxy+joqokJIREIiEp3vPsIikyqiIJSV0c0RV0Yz4Yjtc1EwmppMjxwF+S1aOea03TsD1+pd/nizuxx7swkoRpGGLPV1XROZBA8zyEkBQsR9APEWdzlOR2TORCkWXhVB6JoAWDyGqzNKvjwVcBHNtFllVcV4ojVhSfSER8fj+u07zuyor4K9t14yR9wVuSPLUvN27mZ1le8qZIuK6Cbbuoqozk+pGkZsUm2fMvwgVXcuPKb82PvYTtSqCoSIqCpEiic+mK4qOQJbcJaAEcrzgky+J1bdvFHziao+nz+5F9fk8wWHSIgPi5+/0aQoTOjXd/Yt4eAkbldT5cG0VSBU/EU8UT16hZGdS17XhHSlEUJEXBsV0ikWicrK8F/JiW6G6J+a2gqH4SEhIJBALYjoD/IUuong/MD/nI/yQSkJbV81ilIRbcxhYUVVWRJLFBDBs2jJmz/866tWu54uJLKenXhzvuuJ3efXpT0KqYpqYI1ZVH0HWd3bt341gWjzz6KP1L+3PdDTeQX5CPFtQ4UnmEss1lfDRrFk1vT6V/3z44LqzcsIYPPvyAypoqWrVqRUZaOnJ6OhvXr6fi4EGuve5aBg44TYS4ph3nGgh8dKx8dvRD8b1loCd4mWPjANd1sbwKyTnnnMO4cRcz6sIx5OTmEvD7sWybhGCAgN/P7Nmz+ebrb7jtl7+kdXFrDxbtIkuei7PIaI4KdER1wopX5WL37nsZ/ySA+dsqf26LfxLHw7As20aS4YGJD1JUVMxtt/+S/IJ8/FoA0xKJrO06NEVr8ckKbdu3IyMrk+EjR3LjjTehRxtZ9s03vPvWm8yY+QlZmblcfPE4xt8ynsFnnA6AaZlEdKHHLv1XAetfOGJ4/u+uDDuuw97d5azfsJEpb71Fbn4eZ541hFGtL6Bjp05YhsHBgweprjzCzI8/YeXKlbz5+husXrGSouJiCgoKCAaDlJWV8buJD1FzqJKp771Pr1696NSxA5btNG8ux5jBHTtPXdx/ypiy5d/HqrktO8SSDLYj5K67du5C586dadumPVs2b2bJkiXccuONXHjhaIaPHEltTQ3le8tZuPArdu3aycq1q7n5husZMWoExUVFBIIp+H0qJ59yCocPH2LXjp1MfW8qGzZu4spLxzFs6FBCodCPz1jzf0o+YmuVB60AUamMjaNlbF0ikSYsyyYUSsSnCez5li1lfPDBdNauXcPYy69gwLlD6dWtB5IqoUejHKmuIS0jgzPPPJM+ffqgBQO8+drrvPryy+zeu5fSPn1pXVxMbm4ud9x9N9s3bOCBhydy+aWXkpeTS2JiIoYh9P1jfLqYQeR/PVq+Y3i8j1g7RFFUDh46SENDo9f1EGtBVVUVAGtWr0bx+3BtB9MwBHQnoNGxY6fmLlUsAHddFFmisqqGutpqwlEdGRFoVldVsWbdWgoK81izZg2WZQkSvKKQV5BPdnYmaiCApRtxfoUrgS05NDaGqaiowLKF+IMElJfvZduO7dTU1bJh42aampoEPEtCiEykpZEQCAgCvGGgKGocnlRbX8ehQ4doaAgLPxjXpuJgBbt278J1HDZu3oxpW5i6EE3Jy80jJSWFpMTEuPqeP0HwwCRJ4khVNVVVRwiHw6iKUMPcsHEjO3bs4Otly8jKykJRFILBIJHGMHm5ObRp3ea4dVd0a1Sqq6o5dPiwR/CWsByH+vp6du3Zzbr16zh8pBLNJ7p+yBIZaal06NAB0/CKd8SWeQFdCDeF2bNnryisKqIDvGXzZrbv2M6OHTvIzs4mLS1NcEB8PhITE+nQvh2yIguxgrg0vkRE1wHYuWMnMWUxWZbYuGkzW8u2UlBQQOs2bYhGo3H4ZnJSEq1btxZJn1/BdSWvAyU6XeFIhPLycnF/JYHw2bhpI2Vbt4IkUbS+iPr6elRZwe/3k59fQCiU6HVTRLJn2zaJoQSQIBLV2bRpCy4uhmmhKgo7d+5k586drFu/gUAwQcxXT9ktvyCP5FASiaHQD5aE/ERUsJrHsYtsvHLtbbgxIo0LVFVXM2/ePNasWc2jDz/CyNGjufKKq6mtqWHR4sXUNzTgUxXe/3AWn3z4Ht169iA5NQXDNDxYhEowmMiRykq2lW2lYt8+/j77U5KTkujbry+HDx9ic1kZSUlJhEKJ7Ckv5+orrmTAwIGkJQslG9Mw4h4XsbSj2ZA2di7fYwJygmsEeG6dspeZe9VVSaKpqYnP5s5h+gcfceWVV9CjR0+aIhH27NpFfW01F4+9CIAdO3aSl5/vGdnEEini7d6jKmySFE9A/hFp3WOPvaXm9HGv3RJDBfHW+rHvc+x72Y4tqgsegDTmXu3isnvPHqqqqnAch4KCVqSlpyNJEgcPVvDzX9zGzTfdxIAzTsd0LMKNTfg9xQ/LsXGARC1AXeUR1qxZw5qVK3n8sUcAOHToMJVHKqmuqkaRZTLSM+jctbN3P0RJTuRvsWBH+UGrET/FEa9S/0+/12LDOxE5VZIkNm0q46orr2L0JWM4deBAMrOzyMzOAiR0Q8fxHGnTU1KY9clM5s2bR6vcPHr06MGqVatYt3Yd06a/B8ATT/6R0tJSTjnlZDQP421ZNhLN7uLNwgfHH6dIjt04lvwfuhbevI+d49EbvYBLWJaFqviEGaKmUVVdw/79B5g+bRoPeVLAvfqcwoWjhlF6ysmU793LF/O+ZNiwoVx5+RUcqasmEhWET0WRUVWFBC1IXV0V27ft4J233+acIWfRt28f2rZpfRT2+YTjhPKA39P4tvc9Ntlr0VUHcFXZk19VMEyTXbt209jQCJJLU1OUaCSCrutUVlbS1NRE9+7dKOlVQmpqMo8/8Ti1tbV079ad0ZdcQpNt0xQOE4lGCfiFJ4vjJYKGHuGhhx7CsWwmPvgg+/fvZ8e27ewtL2fZsq9p26YtF44eTa+SElKTm7X8LcsSBnQ0z92WMJCWxZTjlbu++37E+BL/CYlMy2sCxNdbSZKpravnwQceRPX70IIBEWjKEqHERAKaUB7TdQtVFlCq2tpaJv7+TyxZMotTThHcKrdFl68uHOaF559n67bttCosxudTkZGEt1AwgG2bWJaLZRoEAhpHjhzBr6qcduqpDBlyJrbtYNme3LaqEA6HeX3KG7zx1lsMHz4CyxZ8CE3TCAT8uIBuCI6G6vexf99+QgkJ9Ovbh5HDRyAhIJWxbkldfSNvv/02f31tCqMuHIVpGKiqj0BAQwto2I6DYQi4WMDnp2zrJjLT0unXrz/Dh52HT1U9CJuQKt66fSfz5s9j2kcfMuDU04hGdEKhED7N7xnyCmNCVVEwDJPG+np2bt/Oo488RHZWNqFQIp6BOC5woKKCWbNns27DBkKhRPx+DU3zk5iYCMSgZw4Sgs8hqxJT336Pt96cQkF+AQkJwXi3QkIiEokwddoHzF+0mMyMDFJShKmrz+8joGlCGdWDLqmqyu5du9hbvo9HJz5Et+6dBSfHFn0NRZXZs3c/X8z9kvemf0BJr574Axq4LolJIQIBDcsS3RLJBUVV2LxpMzLws1vG06N7d1EAskTXQ5Zg3779rFi5kqcmPcM5556FadgEEzR8qh9FloVamuUgyS7BYIiNG9dTmF/AOeecTc+ePfGrPnEOuPh8KuV797Fu/Xpef/NtunbtiuXacQsAzbMBsG0HRZLwawrbt26nvraOG2+6gdL+/VG9YvG/+7n/SXRAWo5jL1DLxTZWcbcdG9t1SE1N4bzzhjHgtNM4Y/Bgpr3/Pk889ijDhp7LNVdeRnZ2Dnv37WPx4q+pq63DdQSUy7RMXEnC0g3qG8MEg0H6nVSK07cPtfV17N+7n8GDB5Ofl8OqVat55+132L17N3l5eazfsIH9+/fToUN7+vTuTVpKSvOG12LBcuNA4u8ffXcsXC3m6C7wyh6ZTFVQJPAFNE46+WSeffY53nzjDTp16kxU16nYv4+crAy++OILEhMTyc/PQ9P8XlVVtGVjrdoTEctjUJJjx4k6IrFWb0uo3bFfx3+XZthdPFFxm1uwQsFMOiqokzxCr4vAjspI1NTXsX3XLnZs3crCRV+h+f1YlkNmZhYF+fm079CB3bt3k5+fT3Z2Nq5tE/VMv2LYei2gofp8JPg19tRU89XCBWRnZnrH75KTk01OTnbswMUxOUefvySBLCnxgPOHwmL+VEc8Dz1mXsWSbDGPRNDRspp96FAlySnJcQMpgLnzviArP4eLxo4lKy+XqK4T9fDRtu0FjYZJUzTKwcOHqK2t5cpLL+Wkk0o55ZSTqKys5O577kRCom27dqRnpAuYlu2gKDI+VWlueZ+A/HeiYPGfuhYngKo2fy1+R1HUOGcA1yUjLY2MtDTycnIYOXI4jfVhMrMzycnJJSsrgw1btrBt5w62bt2K7pqezKTiOUW76IaBHtVJCAQZNHAAhw4dZMWKlRQU5NG2TWuOUsXyRkxFC4+w/22b3rHFh5bn+W2d1Zbfd9zjFfdiioqO7WBZNqoq/FVABAi4ovvpU1QOV1Wxbft23njjTfyaRkZ6OqFQEokJiYSSEskrLMA0TV5/6y2+/vobrr7uapatWMGAAQPIK8gnGo1SEw6jyDKaX0OWZZoiTQS1IKHEBA431vPmK6/y5J8n0aawkDaFhZT27ktjYwPjLrkYzeensLgIaAkZkuNGYS3P/1iuXcvPjwssJCneiRP4eBAdAAeH5kahJMtxiGrL5+ynkJzETIZdhJiM4zjY3r2PGgZvv/02tgIjR4ygsLBIFIFkCZ/PJ9Z4y8KyBURXVVQcy6JXr17c//sHefbpSRS0KiApKYQLKMC7U6fyt+kf8+xTT9CquA2OY6NKgjslSzKWY+I44tnX/H6i0SifzpzFtTf9nL+9+Rq9S3qSkJCADGzdsYuvv/mGsp07eO6lF0lKShFwYVnwvHwxPpdjCcGdhCDRaJRPPvqIV6a8Rn5+Af1690aWVWRZYteeclauWMHeA/t54o9P0LptO3TPxFRRRMLjQly5S+ynJjM/mcnnc+fSqlUrSvv2Q7csNFWl4nAlDz08kfYdO3HjjTdTWlpKONwkYO0+FVVR4uqPgqQv1N9mz5jJU09N4tLLxtGzVy8SEhJQJAhHo/z+wQfJzsnm+ptuIDkpWShGyWq8uyfmbItnQPOTm5PP1dffwMMPPsSggachKzKWbRONRnnjtSksXbWaX02YgN/vGSxKMqqq4vP5vE6U7UHX/NTW1LBtaxmTnp3Ez3/xc3p07e7ByCUaG8O8N/0DfnXHr1i/eZ3odsrCmM6vaaiqimma8dhDliUa6uvZtm0bk1+bzHnnDefcs4fEVcSqauv54ONPmPHpp/zp6afJysmkqTGCP+hHIlaYcrEtB59PdGCGjxrBI488xsczZrFv/wEuPH8kuBI+RaFs2w5mzZ7FmnXrufWXt1FUXEQ4GsXv8x3HDxPFVxnJhT/9+Sk+nDGDVgUF5OflxZErMShnSwj9v+q5/8klIN82WgakkivhU4QClubXyMnOJjcnh66dO2PoJqFQiIz0dA+DKHHGwFOYPPmv9CzpQXJqEpIEpuPguC6q5kc3DExDJzUlhXYd2lNdW8Py5cvp0rEjC+YvoKi4iBt/Np7klGSOVFWxf/9+lq9cycqVKxk7ZgxZmZkkhZKQhMQFeIGRHO+KfH9hZyymiV8PkXUIrKG30ZimQdnWMvYf2E+lJ1c87rJLqa2tZc7nc+jWtQv33X8vGampZMYDauconoRQYmihFX1MuVEECY6oqDWjzo5KHo5Vx4pjQ72NsWV3q2VwFSPqxt5bQExEJym2e8auqOMlepIsqkplWzZTWXmEyuoqDtdUk5udw6VXXElGWhqyrHDwYAWHDh5i4cKFzPvyS4qKi6mrqyUSiYiKlk+Q5RobG6mtDnOwooLKQ4f5at48Vq9czd333OUdk1AOaamwEy/2fsuD/N/k4383WgZapmk2B2iSSIRjV/XwkUrKtm5nz67drFq1itzcHE4dMIC2bdqQn5vD5rIySkpKCIYSaWhowHJsJJ8qNj9HEC1TkpMJBoI0NNQTbmiMv1d6ejrp6elHHZPrBUFyTM3g2IT6mNt9XHHln+h+HDtORETGbX5mBKlUFBMAsjIyycrOFBq5Ld7Wr6q0ystn7bo1NNY1kJacQn3E9IiQjneuEI1G0U2TrKxsjlRXYVpC6ad8bzk7d+6i4sABUlJT6NWzhIKCfBwXbMtFjXWDWzzrLdfy4xScTlDsOHadiP1NjIh5orVFVmT8ikxdXT1lZVtRFIW+fXt75yMCxUWLFzNv3jzOOedsTjrpJCKGgetIBINBIZvpU5BlhcycbJ59+hkmTZrEvooD9OzVi06dO2MLwLsIQE2TQGKI3OxcDF2nrqaOLz6fA0D3Ll3E+zpC7jU9PZ30tHSQwbWE+Zss/89b9bEdsBPNg5aBhPAHkbxKqsD+y97vmJaJIkm4LdslLT79tgLRDz3ihRwv8ZWQMEzTew4VmiJR/vraa3w8awavvvIqgUCCwOm7Do7rNIs4aBqqx2yQAFdVOHXQQAzTZMKE+7j9ztsYdPogqmtqWLJkCRMefYRl8xeSFAohefPWcYT6oeu6qIqKT1YwLQsXSEpN5ezzhtKqdTGDzruQWe+9yTnnnEVlVTVT33+fDZs289vf/478/HyaIhGRcHgJu+wlpH6/imrbIMskJSczYtQounTrxrPPPcfll13GOWeeSU1DI1Pff48dO3Zy3Y3X07lLF6K6heYJnkhI2K6N6zoomh9ZEsT2jPRszh99IR06dWTKG6+za89uLhl9EfVNTbz55pu0al3E2UPPpXPnLli2hT+YIApzHsTI71Nx8QqVioJP8THm4rGsW7+ej2fOZHd5OVeMuwSAyZMnc6DqMDeMv4lWRUUe78TBskXAjBfYS/4WkGlFZdjw4azfvIHpH31AUXErCouK2LN7N/Pnz+fWW29l4YqVFLVuja5HRfdZlrAsoabqDwS8jomIxzKyskjPyOBgRQWXX3MN777xFsXFRRw8eJBvln5NfUM9KzeuJrcgHwcXw7KPQtz4FcUj0AtSe3pWJn1Skjl46ABDzzmLlWvX0adnD3btr2DZsmVU1ddz169+RduOHQg3NhJK11BUxVMb84j2mlB/VZDQgkFuv+tOli5ezONPP0NOQT6n9utLTUMDE+69n5NOOZmx48bRuVsXdF0nPSEdwzRRZJGUqYoQWoj5mgR8Grfdfjufzp7NlClTOGvIEE499VRAdM5iSVpLgYZ/xVAeeOCBM4FB/5JX/zeOlgtubLMFT6Pe+14oMUR6ehoBTRCXJFkm0hTGdR2emfQnEhITyM3PAyCgBUSF3yNFBTVBSDN0nabGRq6/6kpefvklrrnmei4cM4a0zAxkVSU1PZ22bdsy9IzBfDpnDvv3lpOfm+9pYscP1vsg43gFwu8r+GyZCIgAJt5TF5hGVWbHju1MfOJxtu/aybDhw+l/cil9+/bn1FNPIzUlmVUrV6HKMp07dSIhIeGojU2WhUN8jHR2XEwtxe6FS6wRIdQ85KPu0bEwgZbqJLHkIxaExNRKWgaase87jotpWjQ2CphDQ0M99Q31VFVXU11TixYIoKgKyDILFi7kpVdeQdMCnD30XAYMHkznzp0JJCSg+oRsan5BAR07daK4dTH33H47g04/gy+++JLVq1fTUC+8XRrrG3jhuee49rLL+OyzT4k2hBlw2gAuHH0B55x9Nooi41i2R9yLXRtvIZVjFeHjK8Mtr+d/xz843OZnpyX8UnSWZLbv3MHq1Wv4fO5c3p06lY9mzSI1NZULxoxG9yqh69at5dDhw5SVbWfo0GHk5RdgezudJIl43KeqZGdksXPnTpYuXswrL71MXnYWg4cMJiMjU8AObVvA8o6FfoiDa+7MHfvvBOM7fvS/HsdtIi2hR64IliRZwtCNOP7ZtExkWeLO235JOBzGNAyK2rQjIRj04GGu5xStkBwK4fP7mT9vHps3b2b7jp28P306Xy1eQkIgkTfefpuN6zeQmp6BFtBISQ4dB52NHw/HFBhaJCax77UsYrQ8v9hrxrkwrliLFO9rSZLYvnMX70+fzsxZs3h36lSWLF3KkaoqjlTX0Kl9e7bv2sUbb71JXn4+oy+6CNWv4fP7CQSCWLaJ7brYHoQjIzODs845m8WLFjP9nXfJy8/Dtm0Ki4pIz8xCkSSSk1NoCof5/PPPmPfFXD6c9j6PTnwIgMcff5Lk5KRmiVJxFcB2kSQFJPk4NNmJAoITJR1uzCwPKX6PbdfxCMkCG68oCrphcLi6igMHK0hNS8Wv+kSxLFZAcY5OCE/Uaf4xjNiuZJiGp0JlISmKUI2S4LXXX+eXt9zCex98RH5BK2zHFgVG2xJJsyxjOQIl4MrC3NOybGzLxOfz07lTR1asXsHOnbswdJ2NGzcy7qIxLFwwn/yCAgzTwDRN+jSJNwAAIABJREFU7zVtXElCksCwLEG2BizTxjBNQsnJtGvfntzMVOYvWEAwMZElS5fSGIlw3ojhdOzUifr6emxJwrQdbCfGY3FBloRKl89Hkx7BtC1CiSEyMjOxTIuLL7yQIcOG8cXcLzh0+DCDzxxC7779CYfD4pwcCwcF2yuSSDGlr2gUWVbQo1ESEhLIyc3FiOpccck4Tj39dD786CMWLfuaiRMnkpmVhWVZRHQdy0OduLjYIvWI8yhiqBSfonLKSScTiUSYMXsmDrBh0yZe+etkpkyZIsyNLQvDtMSzheC22N69FcIcIoEwbQvLtBg4cABV1VV89dVCKg5WsGLFCr748kvemfouhW3b0NgURjdN7566SIqCbVsiOPcUqwTfS8RGhUVFhBvq+eqrr9B1nfkLFrB24wauuu4aWrcppr6+UdxHxxbiBDHEjeNguV7R1Cv6+v1+CvLzGTBoEC+/+BJFrVvzztR32bVnLyPPP59u3bsLxI1j48oSkUhUqOwh+C+2t5dIsoyhG2RmZpKdk0PPHt15/vnnyG9VwPvvvU9tpIGxYy+iR88eRA0d3TQxvT3IQUDFXRGICVU2x8KyTJKSkmjbti2LFy9i1bLl1NXX06tXr/haLLdYL/9VHZCfHAfk28aJNifco2EJuC6u5LT8I8LhCHX19UydOpU1a9by5ptvMPjsc7j62qtpVVREq8JCEhISqKmuZv++fcz65BP2lu8h0tjEnDlz2LhpK6kZ6biKWLhsz2YrPTWZ99+dypZ1G7n26qvp3r2r0BJv2TGQRMFRQuJ/X+s8ejiIYCLuNHpMAcu0LJYtW8ai5d8wYOBAevTqJaq9ho0qC7WN8j17uOfuOwmFgnzy8QwkPF8QuVkxKqawES9JSLHa0/HdENyjtfYty4pXjuOyo8qJCavRaFQQrRITPYll8PlUItEItbX17Nq1i8bGRsrLy6murhYyuLpOTX0dlmUx/LzzOOOMM5BVhU9nzyYpKYmS3r0JhkLURaNCfUNR4kR6v6ri2A5LFy1m7AUjKT9wAD0a5eslS1m7dh1//MMTAFx/w/UMGjyYwlatKC4sok3rNqLr0UKBqBn+c+xZ/bucEP7zh21ayIoSJ/IpioLjcSfmLVjAI489Slp6Bu3ateeCCy+guKhIyBzikBgIUnnkCFvKtjDj44+Z9cmn3HjTjYy56CLadeyAgyNgDqZFfX09M2fMYPLLL7Nm+QpKTzmZW8aP55JLLkHTtKPmNzHSuzd+LJXi4zYR5/iKOXiH7hUSLNsmokd55OGHeeKxxwEYPnoMp51yGqPHXkRWZhaa3084XM/HH3/MhnXreebZv3DJ2Ivo3acPoy+8kKTkZFxctIDG8uUrefbpZ0kKJdK9R0/u/dVdSJKQP41tfMeuBXGFm2OEImLV6thmGStkxGBW8jEP394DB1i+fCWzZ89k+46d9D+plIGDBtKnXz8Mw+DDDz/k93/8A1eNPJ/du/dw+VVX0LNXL1q1KqShMYyu6yQkJMTdjmXvrgeDGlnJyVx8+eWkpaSxd185FRX76d27H9169mLAwIEsWbyYVcuX87d33yI3N4+T+5fyW88EV1F8qIoc5wvGEijV58O1LCFQ8Q/6SB13j715aHny9LIs4ypSXGL1SHUV27Zt462//Y3t27djOw5t2rThpptuol27dqQnp2DHOgO2I2SkW5IffvhpfdRwicmxSt78tXAliSNHjrBjxw6eee457v/978jLKRCS2Yocn0cxyTm/X8i0Si2KbZJjY0YNEgJ+sjMy+Oijj7j+pvFcfuk4Bp1xOudfcAEVhw8hqwpOrHAvK83dfFnB0kUyH/Rcu3VdR5ElcrOz+OSjT3jiscfo0asXd99zN63btKGyuoaAptEQiYq5IEng2ki2JToggQCO7eBKNo5to7hC/tuI6nw5dy5PPPoIWXl5vPTii+QXtKKhMSICZzz5W8RzFsszbVvEACIOMLEsm4Dfj2PZlJeXc1r//gDsP3wYyadimJbwOPOpmJbXTZBP4DvjusiI5yUhECQaaaLiwH5KS0oAWLdlC62Ki4hEIujOidcj13EFgsR1kWUJ1efHiETx+xRCSUn88fHHefipx3nm8T9y6mmn0blzZyob6jEtC0mSkb357noxoW0Kjiq243WGBXTKJytkpqfy2/t/y8oVKxg8eDCnDBhAn/79OHzkMD5/AMs0Uf0asiygZrZjx9XoglpAyBo7gieXoPnITk3jvt89wIvPPsvQ0aMZN+4SBg4aFBeysV0HLRjAssV9FB1aBZ+qEo1GkSWZgM8XV211HIfZM2Zy41WXU9S1K9s2bqSxqUnAYU0L1aeim1bckNTvPbOObXuGyIJPZBkmCYmJNFRWsn71Gi4cPZry8nIKCwuB402j/wvB+o4R2+Sbyc8yEIMYtGjNt2gpO65LIKARChVwyy23sH/fAcaOHcu2bdu45rLLAbj5F7+gW9euvP76G3Tt0JGxY8eQmZHJunVrmTNnDosWLeKcYUPxJyaA60FuJAlJVsjLb8W0qdMwDD1+jNguKBIxjDL/HzCLE16HFjvCUaRtR5hhlZVtZdPmzbRt247i1q2prqmO/6XtQUyys7NxUZjz98+pra0hlJCIFgodA43wWtOS421ycYxVi+OQ4u3wlgFaHNeJeKBM0+TAgQM0NjaKCo1tx7WrKysr46ZqnTp1EkZLssSqVav58st5NDY20qdPH3Jzc2lVVEhiYiJ+v59AIIBpWXwy4xPKysroVdKLffv2cfoZZ5CQkEBjOIwty2iaJrCgioQkia9xHFauWQ1AdVUVEpCSkkJ+fj6dO3cmNS2V++67nzatW8evtWXaghwaFLrcsc3+KPzZdwz36Mv33/EPDsUnrrFPbpZHlJHi1biHJj5Ebn4BaRkZcQKvJEGkIYoeNcnMzqU0NZ0OHTrzynPPM+vTT3nwt/cy/IIxjBhxHmnpaWzdupXfTZgAQHarXKZNn855w4YRDAbj7xmrVImkX/q+H+vvbRwVoJ7Aq8OyrKMUliRAU308/uhjPDLxYWbNmsX555/PrA+m8+rkVyjp0ZOePXvy0BNP4jTU8ev77uecs89i8JAzGXzmmaRnZFBf14g/GKCmrpF+pSfzzPNd2LRpExMffZxPpr/Hiy+9RNu2wnW5JR8sVpxoySdruQbFEhXDMHBdJ/7suK5nNuf5BVQeOcLGTZu46oYbaFNUzLXXX8eE3/2WjIwMLMsmEtWRJIVrrr2en//s5zz91J/Yt6ecZUu/Jj01jTbFbbAMk6AWINoUibsHu66LpvlpioR5+IUXmPb223HYXXVtDS+9+CL33Przo2+AppEUSmLvgQMsXbKENsWtSUnRsG3BxXAl0XFXVa/7rqrNi8M/MOLdHw/qG1+PZRlFklB8Kjawat1alixZwksvv0QoKYnx48dzw803kZWVxYwZM7j2xhvIz83l9ltvo2uXLhQVFuJKIliXvXnR4r8fzZCQULy5IysKiiTHFYkKCgpY8s0KPvngQ8b/7FZkJCzDAgkvMBNdN13Xm/dny8VxQfOpAkWRlMSy5SvYuGkTdZWHWL9+LXV1NYwaNUIUOG0Hy3bw+/2oioJl2SKJ9IPPLwtjZFMXZqWaD83vo/LQITZv3MCqZV+zavM6xl16CVk52QSDAcJNQrHKtKy4il0sSbW9pBJE0uQ6gv9QV1PD2++8Q11TlC1zv2D/3gqSElPQgkHCEWF8KGBOMi6eLKwHF5RUgTZQJPD7fPj8fsr37ebjDz+KX+OFi5cybNgwfD4LwzSI6vpRG1cMfn3scF0bv6aybVs5ixYsjH9/wbwvuWX8LVh6BN2wcVtAqcXfNa9Zsqzg2g5N0UY0LUBSUogdO3awecsWqIuweNFicKGkRy+CPg031jlCrCmOLdaE2Brn84mCo+s4KIqK5tfYvWcPq1evpmzHdkwzSjAxSPdePQj4NTEXtABNehRJkvH5fQhnQlpwKCRwxbxTVJX6SITHJj5IWlYqXy5cyOkDB2AaJoGAn6ihgw3Rpqb4a6iKgEqZuo3kuiQE/BiGgWWYpCQn41f9THvvfVChfNMm1q5dS0ZWFgmJibiui65HUXxavGBjm5ZXCBXroqwo6LqOLLn4fDLr1q9n0VdfAZCZmSm8ZTz+yL8aavkfk4AA8cqzBCKolEFW8HSXvfYbjseL8DwXPPOXYCBI+w7taNOmLfWn1XHGGWdw+HAl096fxqczZjPpySfJzcmhTdu2SEjUHBFyfVu2bOGMIUPwh7wWoQfZiOgGWTk5wgBG10WrwyFutCMpYrF0/gXE49gm5Lpe4cx1cSwLWfGzetVKNm3ZzJiSniQnJ1NZU4Xkuvj9QSQXGsONHD5SydeL5tO3tB852TlYlnWcqzmOOG5XPhoqBTFtb4uoYQgzrkiU6spqHMehc+fOBINBgTNUVcrLy9m2bRuf/f3v6NEowWCQUChEUlISyckppGekE41GefzRx7hg9IWcf/75HK6sYvas2RiGwR133kkwEBDSdgh1K28ygCRxybhLWLx4Cffedy/5Ba0YOWoUoVAIW5KI6qJdmZyUhE9RiTY1sWHjBg7t38/MmTMBeOnlV0lKTKRD2za0bV3Egw88wIcffMCa1auRZZlWBfkoioqEFK8qqD5fXNmq5dz8rof4x7WN/8SG62I7Vry6JSsCttK7X19qa2tRfCpNkQh6NIorSc2KH6pwqT906CAffPQRV1xxNW++OYXde/bx3Asv8NH0D/ns05l079GT0ReN5Zbxt3DWkMHiPR1wLFE5jZnPRaIRNC3geen8+MY/sonEgv2W8KeWEMihQ4dSfqCCuXPmcN3V17Bz82Y+eG8qr742heuvuZqIaXH3XXdRU1PDkSNHyM7JwcLF57qofj8NTWESk0IMGDSQxWcN5rGJE+nTpw+7d++Owz19nmxoSxW9Y+FWLbsfsW6qaepeAiVIp5bloMoKZWVlLPxqIZP+9CdGjhqF47rU1tYSbmoS8AtJxhfQaIpGSAwGaGpqIi0jg2+WfM3aNetwbIchZw4hYgr+YMx8zDYtIg1h1q5dxe8mTOD5V16NH1tqSgoTJvyG2+68iyRN44/PPENxcTFZWVmkpqaiqipvvv4G6WkpbCzbSteOHbBdYTjmImBStik6xZbjoHLiDvGJODJxjofrIrnNBnWGrnOwooLbf30PByoqGDRwIK+99hqFhUUkpyTT6EHsrrnmGsaOHcvSpUt5+PHHGD3qfO6+404MW3SppGPUDX90wxWePrjNVdxQMIFgYSEvTfozI0cMJycrj3GXX0Y4EkE3dARgwo0HqaqqCtEKD7ZmGCaZmZkcPljBqaX9uea6a9lfcYDa2lq6delKx44dmXDvfVTX1uLqOq7joNuG4ECoqiC0yzKyIuNarlCQkySa6hsozs/nnKHnUN/YwMYNG7jhlvGMHDmKO++5B2wLHBVVllAVAR1XvGJqJBIR3VdJwjRMkhITMPQoE+75NXNmziSqm8xfsIAxl13FXT+/mZvHj8evKJiWHcd4ypKEi5CA9fk0dD2KhHiPhECQqsojvPryy7z99rtU1tTy2WefcemF57Ns7XoyMjM9PtTxc1PyYEi4oHoFyKSkEEsXLWbu53NYtXw5q9atA1z69OxFx44d6dK5M1owhOkVHk7EFZUlCVeWUX0+khIS2blzJ5NfeZWT+/fnnjvvZP++fYy9eCxGUxNjrrpSEO1tB8vrrPj9PizL9sRoPJNBSSKgaaiKwo6t2yjt04vbfnkHTz7+GBs3bOCRJx4nv7CQESNHUl1Vi2kYpKWkYJgmEV3Hr2kYniGk46lhaYpCQNPYunkzV1x1Lbf87Baef+55nn/xJSb/dQopySkMPP10bMtCAhIDAQzTFEVdx0VyhAdKMBCgqTGM3++nKD+P5cuW88ILL9OzWyc+/sjktcmTKS0p4ePZs+ndty+hhETCTU04poXsJc0xc0UkPAd1BxmJtLRUNm7YwLPP/YUBpSezbt06gsFg3Ecm1nkGWhRUv9/xvSUgJ6rR/LuXqKPaRS1I15LsVaElCRmVGP5eItZ19bojDkiSS2paCr3TemNZFiUlvbBtmwKPG2I7wn4oNUMQTlevWU0kGiZVSsHC8dpkKmY0QlFBPskpIQ4dPkhEjxIMBsQheRdLJAjeDT72XL7rPL/zZy6u7TmpyoLEZLsuit9H1DTZvnsXGVnZZGZkoUcNNEUThC/dIJQYYte+naxZt4bLLruUIUPOaoaqS578nSTFK3Wx7pIsyximyZGqKuYvmI/tODQ2NtIYDlNbV4ftOFRVV9NY38D5I0YyZMhZZGZmYDkuC79axPyvFnL+2Ivo2LkThmPHnYdVRSXBg7eEsrMYMeQsJr/xBvv27SMtP4+evXoSTEuhKdyEY1vYuMiWSbyuK0F2XgFjLrqYmbNmM+uzubwxZQrdu/fk5FNPIS8nC9M02Vm2hbKt29i7dy+fzJjBN/Pn07FrN0aNvojbbr9NLPKKIgJboPeppzHl9deZNm06w0edT78+venYoT2mbghFkRbJhksMuy42Rcex4+Zyno+sSEQl8bXqSsfe0P+O7xhHm16Kal5MASchIQHTNIhEDcLhMAmJidiu2CBS09NwXCFhqEcjPPj8szz9y1/TFDZITU7iyssvp+LMM7nphutp07o1vfsIuACOi2UY8feVWziYBwIaLk4cVnn0+PbF+4S32P2uH35fo3nViUEnXdfr2nkbtuxd2wULFvCXSc8w/eMPGXjKqXTu1o0XXniBxsZG7rnnLs4bOiz++6Zp0tDQQENDA/6AhhYMCOy7J2vZ2BQloptEg0FGjRzJtPffp6GhIa6qFxuGYcSTkZbBdPP9FhtjTU0NTU1hvlm6hCVLlpCRncPo0aPJzS9A8/upOHiQAwcrOOvcc7Edm6qqamyPdCzJYt5Ypolf0wjbFiu+WUZJSQk/H/8z6urquOr68Qw4tZTTzzidFStWsGTZSratW3HUsXbs2Y/rrrnGu5aCLFxdU82mbdsYfcklXHXVVfHCS0yH/9bbbqV7925069SRLdt3kp2dQXJSkvcaEiiiqCIfE+AdKxvc8nNJElViIK7uFbvB9fX1vPfee+zZu4cvvvgSEPy5SDTC/kMVQi3HcTlYeZiC3DxSU1Lp2rkLGZ4QieIF5a4tHLW/BV/6oxiWYaD4fKiyInggsoyiKpxxxum89Opkbr7+Grp06UJRmzakpKSIgp0kpLKDwQQcx8Z0bGTEnqdIEpHGMPf+egJDhpzDnbffQX5uHkG/xqIlixlw6mm069CRs846i1BiyDMRbd4LZFUmEm7Cpyr4AhqqLLN+9WpefP55AB59eCKhYIBuXbsw/robuPW2X9K/b39GjBpJXbhJJNS2JZS8JBVVVfCrPi9h96MmKaxeuYLPZs+mKDePFStXo/lVzjlrCI/d/xuef+FlunXvytBhQ4kYwtDOirl12xaOY6P5/AR8PnAcVFVi+9ZtfLN0KZZh8M7f3iIzNYXLL7mYw4cPU9qrB+9/MpNTTxtAWkoaEU+m3PaSGjE8Ar4so/n8HNq/n6FnnsnV117DjTfeQO8ePQCY9MzTnDvkLKZNn8ags4cSCAaPEqGJB2uuWJckSULz+2hqCNO7cxdOHng6D/7ud6SnpLAjLY0pf53MVVdeRVp+PiNGjUL2S/GuimXbyEAwkOAVMTwvHVkm3NjIzeNvIZSXz+9//3tSU5PJTE8nKRTiyUmTKN+1m5/ffhtNTUJwQ1UUUpOTsR0Xn6IKx3nDQpZcgppG9ZFKnnv2L+zaspGJixYAcPnll9OhY0eefOJJ9uzcwc9u/QWmxyFxPSiXrCgibrNskeC5DinJyXz26d/5cu5c/jblVTZs3ISmqIy/8Sbefvd9nvzDHzj99DO49fY7yMzMpLauQXR3HAE1tm0Ly7HxqyoSgp+yft0a3nnrbwwoPZnhw4fTo0cPDMOIF3RicK+42ui/YHxvHJAfQwLy/zNackhi49iKW2woisKaNWvo3VuopqzbtIn2HTrQGGmiobERVVXJzcpm8ZIlnHnaabz97jtccP4FBL3WvSB4ihtqWaL1LilH3+Dvut3feV1ty9uFmiuHjiuhyDL7Dh7k1xMmcMbgIYy68EIs08Q0zXirLSk5mc/+PptXJr/K0EGnc9FFF9Gubbv4SzeFw+zes5uAFqBtu3ZiEfN0tBctWcxnc+awa+9e+vXvT3pGFskpyeQXFBAIBkhICGJEo/zxiT9w5OAhnv7zJPbt3ctbf/sbHbt25vpbbqZJj2JYFrpjiq6CC9hiE/BLCtFIhOuuv4GFf/87y9ZvoFOXztTXNwg8rWUKEyfX8RBhQnlE86nM+GQmf/rTJH591x3U1dXz8YyZ5GSm0r17N3RdZ/GCBXw5bz4AL774Ml27dWPR10tYsngJb7zzNyzLIhwR5DzVg0TYpsWa1Wt4b9p0zKZGfnPXnfTo2cNbPFxvsRO67nFyqDePjiJzep/rlsBlqj/1B+nfPEzbisvrxpDpjuuiygorVq3m8OHDdOzYicLCQgzTQJZkdEPnm2XL2FNezrwF89m1axfLFy1ixMgLkGWVorZtGHfJxRysPMwXX8zFjEQoKirk4nHj6NS2rZhfLSoGAu0i7rnofAnMc4yMKEkSliGqblJ8If9uHP2/Jf9wW3ziQVMtyxVVWoR6k26a1DU0kJuRAcDOvXvxJ6UiuRAM+IlGohw+dIiSLh1ZsWINnbt25P777mPSn/8MAR8vPPscQ846m+zsLHTTxNB1bMcVHgTBANFwmFbt2rF0/ny6dOmCHo1SsV/wrtLSU2nXuq3owBiGgP4oCvsO7GPdhg0sX76cPeV7OFxfS+++/Tn33GHkZGVh6jqLv1rM0395loGlpdTV1VNaWso1114HkkQk0oRpWkIJy+cjMSERSZLYuHE9Xy1axD2/vI1XXnmFSy+9lMTERLZs2cKiRYswDJ127dqTk5NDKBQiMTERWVHQ/H78WoCg56cgSzKyLLFt2zamTHmdAxUVvPDyy9Q21tMU0T0HZAkXSElORjcMLhl7KR1aF3L/hAnk5ebi1/yChK5IuJaDqQhFKhcXxXXxSQpRPYqEHIdLABi6w8cff8SKVSswdZ3e/frRq6SEnt26cPjIEfr2P4knn3qKESOGU1tX591+F9e1UWShwuPz+Qj4VT7//HM2bdjImYMHM2jQIHRDx6f68GpQXvLx41qcXGK8SuH9JElys/qgK4TOFUli/sIFDD79DMZdcSWdOnWKA2UFMd9TqvQq+LIsYeg6j0+cSN/SfixdtFQgJzw+gk9WWLVuLX17lTDqggvoW1oKCDUpkDzTPw/+iYA21dfX8flnnyFJEou/WoKmiaBPlmTPQG833bt354IxY+hf2h/bdjA9KE0swdRNXahr+X00NDQw7f1pdOvaicmT/0pWWpZQt7JFvFFWVkbPnj3oW3oKoy8ag65HkSWfZ6go1ijTMpEk8Pv81NXX8NJfX2XsiPN55OGJ5OfnYRk2siIjKxL3/T/2zjtOquru/+/bpmzvC7tLE6SzS1sQRSz0IqAg2DEWokaNsSZqosYWY4mSWOJjwYIVUbAgiChWQKUq0jvb++zUW87vj3NndijGmCfmMfnl+JrX4uzsnXPvad/y+X4+N97CqtWrOVBTxdlnnSmdI1uevZqmSufe3eOEcNAUjdt+ezNz/vJnJoyfQNejjsJ06/Z0VeORvz7KojcW0qnr0eTl56PrWpv4oceQ1xZuvYai4PN5+c3113Pe+bO4+eab6dKli/ysLtXgP1zxITdcdx2DjxlGVlaWq7Iu2UClYd0G9fQYBvv27uWtd9/l0osu4Lrrb0BxiR88mootBEvfXcrECeM452c/o0NJCV6fTzJruRn3uKHuWDYpKX72793Hx598xkUXnM+sWbPIzsogHDPxegwcx+bNN9/ktKmnMuOMMxkwcADBUBDd68G2Lak872YZbUs6ho2Njdz/xz/y0J/nMG7cOLp3O5pgqMWFg6q8/voCHn3sUbJy8hk4cKAUvU0Q+2iH1MfJveL3v/0df3zgfn5+0cVkpKcnbNzkjFNiXf1IRegIIW4X/21CCCEcxznsZVmWME0z8XIcRwghxOYtW8Qvf3WtAMTQ44aLRYsXix3794uYEKIu2CqWfLRCDD1hhHj19TfErj37hGU5wrJs4ViOMKOWEI5IvBznoP896PXDb8IWwrGFY1nCsWzh2I4wTVPELFNYQohb77hTTJ4+Q3y1YaOwhBC7K6pFdUOzCESjoiUaFQ8+/LAAxIJFi4QQQqzduEksWPimuOwXl4tp06aL8sFDRFlZf/HMs8+KcCQmhBCioalZ3HrHHeLyq68ROw5UivpgWNS0BkV1a6vYVVMndtXWin0N9aKyuUnsOLBf3Pi7W8T48RNF375l4s3F74rte/aKfbW1YsuBfWJPc4PY1lgjtjXUiO0NNWJ7bZXYUV0pDjTUi6qGBjFq0kQBiNlXXiFeffNN0RgJiwMN9WJPbY2oCwVFRXOTqAm2irAQIiqE+HTNVwIQD8z5s9i0ZauwHUc0NjWJuXOfTZw5F86+SHz86Sdi/4EDwrQs0RxoEb+46mpxytTTRG1rQNS2BsTeujqxp7ZO7KquETuqqsSe6lpRGwiKfdW1YtE7S8Rtt9wmPvxgRWIe2cIRjhDCdOePEELYtp0YVMeyhW1Zwnbk5+x/dLz/P2/xdWKLtmcef45vvf2OAMTkyVPF3XffI1au+kI88KeHxCmnTEmMfWnpQHHc8BECEK8tels0BEKivrlVVDY0i7pgWOyuqRUfffmlmP2rX4quffuKu+6/T3y7ZZswLUfEYpYwLTvRF9M03e+Oj2jSy+2YFTOFZVrfu8j/4fX/Q9pBfYj3Vc5Ty7GFLWyxY/du8eKr80X7zkeJ+x95TOyrrRcHWsNiV22j2F5ZLQ40NouJGpZtAAAgAElEQVSoEOJ/5j4nwCP27dsngsGg+Pjjj8RFsy8UgOjTt6944KEHRV2gSQSiYRG2LdESiYjqxkbx6sKFAhDjJp8ippw+XYwcP06MGj9eTJoyVaCo4rXXXpN9cp9ZbU2tuOnmmwRpHvHo3CfF5+u/EhUtDaIy2CL2NjeLPQ2NorKpWVQ3B0RtU0C8NP912YeygeKJZ54Xq9ZsEJYQImwJEbGFqKhtEHOff1FccdU1IkU1BCDSUlPFsmXLhGVZwnHc/TMWS5wF8bMh8RgdRz4zyxK2bSd+t27dOgGISy+7TAghRFVDg9jf0Cj21NWJHTU1Ylt1tdhWWSl219SK+taw+MvjT4iHH3lUrFu/QV7YFsKKRIWwHRESlogIR8SEIyJWRERiYeG44xUKhcWC1xeK2267XUwcP1mMGTtFzHtlgVj49lIx7YxzxIiRY8XNt9wq7vrjvWLwsGNFRUOTqAuGRUVDk9hXVSsO1NSJyvp6UVlfLyKWLVpCEfHU3LnirLPPEq+88orYu3evEEIIy7ISE8e2Y8KxLfFTa44Qwkp6xfdVObsdYTl2Yj++4pdXih69eyb2gr/ntWPXTmE6toiaMRGzTGE6tjCFEJZti4cfe0QMKh/8d1/rrj/cLb75dpMQQgjLcoRp2sKy5NyJRCLiiSee+EF9+81vbxTvr3hfXs8xheNYQghpwwQCreL5eS/+oOtddPEl4p3F78rrxWxhxWwRDkZFLGYJy3TE/FcX/KDr9SnrK0KRiIhEoyIYDomYaQrTsUQ0GhVCCPHc88//oOsBcmwdR8QsU0RiURGORkQkJq83d+7cH3St/gP7i/0VFSJq2sIRQsRsR4SjpoiZtti3v0LMf+2NH3S9E048WXz9zWb5/GwhYpYjbHfbqKmrFZ+t/PwHXW/Ow39OzJdoNCIiZlDErJAQQohguFWs27D2B11v9iU/F+s2rBe2u38lv5L3tx+z/cewYP3YTbgR63haMA4B2LDha5Z/sJz7H3yIko4lnHLKKWRlZvGL2Rez+L1ljBs1EgDTtCW2UlNxbEn55tjxwlU4FHkTbz/Y54xnQJQ4REGm9+LwhsZAgJUrV/H+8g858YQTGTV6FA0NDWz8ej1ffvElt99+J5oKAwYNxkhJoa6ymrLSfowcOZLu3bvTrVtXgq0Brrn2Wt549RVef/MtNm/ZzN4DFYwYMYIJEyfS3NJCOBzG4/Ulin4NQ3LGpKWkkO1P4exzz+OF559jyZL3KO3fH09aCuFohLAVSwhGaaqKpqgYika4tZXZF81G1zWuuOIKtmz+lmuuvZ5X57/CxEmTCAWDHKiowDRNWgMBtm3fTmVlJU8/8wy7vv2WxqYW0tNTXV52MAwNG4iEQ/h8voMUp8PhMJOnTqOipoqPPlqBAAKhkCxSdCMDKV4fTU1NFBQUsH3bVt5f/C5lZaWMHT+WaDQqCwdtKwFriEUiGLqRwNN7PB6Z/aCtqNa27e9kA/tvO3IT4EbbkrKVjp1QlV+7bgMfffQRV/3yisTfdDu6JzfffBODBg2ib59ebN6yhV49e/LhytWUlpYSCATcXVqAouA1DHKyMtm7Zw8XXnQRO3ft4dP336e4qEiyqLlYWxQJAcOFPwKuAq3dVtNwpBX9L8qAHHZNkfRLlx0wGIyQmpqCaVsYms7K1asZNno855w6mbvvuRef10t9JIJH11GFQFMVstIyWLTwDe6+4w4WLVxAly5dEEiI07Jly5h27vkEq6vp3P1oLjz/fFqDYdasXct777yNmpaH01rHU/NeZMDAgaSnp9OuoBDHtvnk44+57dZbufLyX3D88OPo0KGE7dt38tcnn2DIsKFMnzyFutYAraEQbQpFoAoJmykqyGPJkmUsXvwOWVmZ7Nixg5eef45TTj2NyVOn8PHHH/P20iXU790HwJ133s24ceMY6MLtkhn64gQGHldVOLk2JflMSI4Sfvvtt8yZM4fHHnuMGWedzR/+eA8ZOdmS7ScWw+tLAQQqkpXqxXnz6FzcgdLSfnTuVHLQwNkuRbIsv3MSmbzbbruVrdt20NzayskjRzG4fAjHDj+OUEjWB6hAVUUlTz/5BE8/M5eqvXu48prrufrqq0lJSXH7KzDNGM1NTcyfP58XXniBbzduAGD16tWUlZUlnoFhGAjHcud7Es37T6gdNK2T33frOYQjCSp0w6C+vp7W1ta2ukkFjurchQULX2fwwMGQxNqYmppKenr6Qbh4kOgFDQn5rquro7GxESEEqampBINBLr/8ckaNGc2MGTMS2HpN0yjIy08QWViWlVAuj6uX27ZNQ0MDDQ0NCRX0/fv38+K8FygoKOCyy39BfX09mrv/5OXlkJYixRERyAJsN+Ou6Rox0yIQaCUUDhOLxfAaHmqqq3ltwWuYlsW1116H7TgEWpvw+/1k5+Tg9XgS60lRFIRtIwDLFqiaguXYVFZUJvbAL7/8kqVLl3LhhReSl5eHEMKFp/rIzc1NrB/HkXB1oUhosqKp4Aj2Vx7Atm08hgfLsohEItx1113MmjWLoqIi/H5/Yl0WFRUlSG3i56ZluQxhHg+KorB/z15ipgmA1+tl165d/ObXv2bW+edTXl5Odm6OSybhxefzkZWVlVjryTDP+P69d+9e4mRHHsNgw/oNzJ8/n+HHH88pkyYRiUSImTFS3TrWVLcwPJnJL3n+1NTUEAwGAfD7/WzZsoX169fj8/uYOmUqwWBQZmk8HoqKihLCy0IILDuWuP84iqWhoZnW1oC7F8Hu3fv405/+xIwZMxg2bJh7XxIm261bt4PXRgLG+a9jbTy8BkQc4VM/vT3mX96SOdYdR+LzNFWjtLQvpaV9OWfWLFauXMkp48eRU1jIqIkTKSkpcUWEpBIuQhCLxjA0BRSPZEtwi0KUxIP/fqxdfKIk9yvRVBXHshJGkKLIlGMkEkMzdFJTUhgwYADffL2JmeecxzkzT2Xt2nVkZWTQvUcPTp1yCvW1dUyZPp2+AwbQu3dvqR6q6cRiUYKBVnz+VJ544imuve56Lr/8Stat/oyPV39Jj549aWpqdtnF/DjuwlZVBWHLTSAUaGX50mVs37adSy65jHvvvZe8gnxu/N1vKenUEcPUEaqEjFmWjWNZOLbF8veW8f6Sxaxa9QVdu3VjUP8BlPUtZdSok4/4jI7q3JWcnGymjBnH6PseID0tBU1RJcuMgktKIMW3NEU9aJNQFIVePXuwbOliZs6cyeyLL2bESSei6TqxqIkQCsFgkMzMTDRXkFHRVDTDwHZk6r4x0IoZkbSdPp8Xvz9Fwkg0Da+utSmiJ+IRNv/1PX54i0OFQDoeZiyGz+cnGoviMQwG9C+lT5/enHXWWXz66acUtS9iyJBBib+3bIdQKAJARWUF5eXlhKMRQqGgxLxrKjHbpKa+jszcbBa+8QbznnueXbt2kZLiJz8/D8dNxceiUXloqQpq0ho9qLZB4BpA/Gi42v9NS01NIRqJ4PX52Ll7F1u2bIaWBgYOGkxBfh5VVdXoht7GhCTAtiyefPJxbr7pRjIyMl0DQUJZxo4eR2tVFW+89SZ/fvAhFi5YQI9efRg3Zgy33vI7mppbmThmJGVlZXTu3JlINEp1XS26pjF69Mkc3b0755x7Np98/jmXXnoJra2tdOzUkUEDB7O3plrqWSBrLuJOp65p+D1etm7dwcYN6zn22GEMGzaM7KxsrrrqKv4y5yGeePRRVE1l8phxnHXmmfTq2TNR5xcX4IorCMcNRo/HcxAeWiQVeMPBe7EQgl69evHoo4/iOA6PP/4423ft5Ll5z5OekUGK308sJoXCDI+HUKCVcDBIUYcS0jLSCYXD7Ny5m6qqKsr6l5Kfk4tt2bKAWJX76ssvv8wfHrqfRa+/xbDhwyULj+1woKZaimUGW9FUhaLidowefTKWFWXThg2YsQidi9tx8WVXMO2002hqauT2O27nm3Vr6VDSkWOGDeN3N99I//796dG9e8JpTigq0wYp/am2w/omcIMUIFRVBn8sh9ycXHJdeGGyY9mhpAPFcYPPbckBIiHEQQ5nnD0uLy8vId4L0NjYSGFBIYWFhXTu2AmQsFE5T/VEgELXpeq3LBJ2C65VjYKCAgoKCg66j7S0NDIyMsjOziY7OxuRdL9COJKSV5WCuboLPYo7jzk52eQo2YnP+/1e8vPzaQkEKCjIxXIs2rfLb/syHOK8wgLpPOkeDx5d2i46Op07dzrIqP7mm28oKS6moLAwUbxsxmIYHk9ibRm6pCKWgyUZvTTdoKS4JHGtuCBeZmYmffr0IT09/WDmQZfpTAhJaayqElLpxIvXUSjp2PGgyRCOROjevTuFhYVSpye3TTw23v9YLIbP50u8J8dcnuudOnU66PNVVVVkZ2fRvl0h+YUFSdeROiHy9pQ2Jr8ER7N06tq1a5eYO/HraZpG+3btadeuXduwu/fjRtwQwsYwjIQCO0hoXl5eLrm5OYn3PB4/6ekZFBW1o2PHkrZrJQVQ/pUOx6HtHypCTzaA4+0nzYrxT2zJfPQCgRNzECpsWLOWNV98yd333UdZWRkN9Q385S9/YefuPZwxfTqnTplMZmYmhmFg2xaKI4sq/5lFfMIt1FR1HSHkhhkKh4hGo1i2TW19A5+vXEl1dQ179uzhxOPK2bJ5C5dedhlnnnkmuqby7Nxn2LNrN6dOPZXUnByam5oxrQCGGwEDOdHDZpRB5YNkca4Cb7z+OkOHDZOaG4qKUOPsC26ptSqzB/t27mb61CncfvudnHXWWdTX1/P6669z029+w+kzZuBJ8bNx40Z27d7Njt27WbXs/cT9XXrJLxg8aICLz1RIHzaMN996m5Wff056ehqZmVmkZ2SQnp5Ox44dycrMJC8vn7S0FBxLYLkUvgCWbcvC8CQqT1VVE0W3119/Pb1792bus3OZedpp3HnfvQwZOpSyfmX4vD4imoZt2y7zToyGxkZ27tpJ9Us1fLFmDZVVlXz25Zf8/PzzGTRwICefeAJerwczGkN3DVLFLZbGjUL+NwPyw5si3PpEBBoKmlcSPfg8XhzHIRKNoOs6+Xk5TJ1yCo4Tz0rIPcwwNHxeOR7ffvsNp0yehKIKdE+cQcTCsQVCUYhGonhT0/D7fNTW1hJoCZCfn4eqa8SiFgJJc5qclYlHpkCuT5XD8bVHvK8f8Zkd3lwvWABCSOMAWLpkCe8tW0Z2fgHHjzheGsyahgPYZowUn49oJMLmzd8SaGph6tQp0uBAQQgwY1IN3fB4mDrpFPqXlmJZFh06dMTrroF7H3xYfsYwaA0GsVx9A+E4bNu7j3aFBTz59FxWr1rFrJ9dRCQa44/33E1JSTG19Y2yBk01AIGuSYpSx7QwDI0vPv+MDWvXMHrkSIoKCvF4DYYMGshzzzzD1h07UFWFvPx8stJk4Xc8An1ogCc5Ehp/L7kd+v/xv7dtCyFsHn74Ybr17MHLL73I7Asv4spfXsnAwYNJ8ftxLAs76rBn924aGxpZvHgxANt27ERVISsziz/8+S/cdd31FJcUk5OXmzDCPvnsMx5/5K/07dcP07FpCQcxbQfNa4AGQpX1C6FwiB07dlB1YD+nT5/GrPMvYOK4cXz99ddMmzKFzIwMZp4xg59feAHl5UPp168fqSm+tntR2gyVODGAcKOwqvrTO/fjjvGRf+lG8h0ZNBIuTl5i+VVCLh1qJBR2gwVIEUbNDRY5wq3zcYkRAFXTJPejI4Mg0jlXXApKhXBrBMtVY09kZxWlzZl1RIL9TE3S12pzKtqy5JZlIdWL445QvNQszhglazTidQTQVmeIm0VLbmYsRiQSwnHkWtVUFYGDbZmy3kNBMvXIzrtnlyOJCNRkjTUNFGhsaCAYaJWseS7zF7Yj9xQnzk6mJAZISCAVimvkg7RbHEcykUUiEaLRKIFAgJSUFEmZ6zp/Iql+xef1JdANcQpqkXAolcSDMmMxwuEIwWDQfZYikVF0MV3S+XDibp0cF0UVqIqCZUYTdTiKqmM7Fq3BAI6IM3e5wReXeABhJ+YJCijiUC0jK6Ehous60WhUCky6DkkiC6sm7Uvu9wvHTjjBwmU9VZDOtW06aIZKoKUFYdtYpp2YK44DmnawIyKXxr9+LR8hA+JOjINyl3/Hlf5/y5wIOWBff7uJRYsW8cL8+fzmhuuZeMokFMBCMGrMaDRVZdGiRcyb9yLDhx9H//6lCHfzQHMZRZTkieBWt4rDo6NxuE5yuiw+AeMFR2bMxDB0qmtq2Lx5M3fd80cMr5/Jp0ykqLiIk0aeTGpqauIQ27JlC7ffeSdbt2ymsrKSvn37MXL0aNLSUqmsrcaryUiFE5/8QrjiTBpPPv4kT7/6Kstffw3bdnhn8Tssem0+J40ciabqVNdWU11VRSQSobGxnkBTM+8ueZ+hQ47l2uuuxaMbdOncmX79+vHhhx/y1NNzyW9XQPfu3Rk2fQiF+QXk5+WhqSpZGRn4/SkJBXZwSPF7mTRxApMmTvjesQIHTY/rNMgCdRuRoGv0uEaXoqqoikZJcXsu+fnFnHvuueyvOMAf7rmHm669jtNmzKBfaSm1VdVs2LiBygM17K2oY+LEkaRkZHLexFM47uST8adIWr9du3ezfv16Jk6axLBjhvK73/4ORVUwo7GEIWpZFl6/5+9bZ/9thzVBW/ZKU9uyWZqmSV0X3JS1JQvwolETXdcSB7Sm6Zx99rncfuNNdO3ala5du3FUt6NQVamaK1R5+CvINHlaehqVByrZtXs3tm0TDIWoqqqiNRhgwIABFBQUkJqaimVbCQHPuHELknpb/alsjocEkwQuUYKu0atnL2pralkw/zUioTCqKsX9dF1D0XU8Hg/1tbU8++yzjB8/XhbSuhke3Kifk6ToW1xcnGR8ycNwydKlHNWrPyBhl44Q0nhBkJGRQUNjI+2Kixg/cQK1NTU8+cRTbNy4gdy8XNq1a4c/JQVV0zDNKOFgkFgkytcbNlKxbz9XXXUlgwcNJiszQ0ZG3SJZ4QiO7irJNWzHxrItt3DcNVwO2WPjLVmI9UhOZJsR2OZk2rZANxSu+9XVDBk0mEsvu4zrr7+B7kcfzfDjjmPr5q00NQdYs249ILj2V1fRvriIAYMG0b1XDzIyMlm3YR1Pzp1LbnY2R3XpwoTJk8jLz6PyQAWlA/rjILn/4/ofqqIQjcZI8fnx6RqhQCuVFZUoQOcunXEcwcQJ4zlhxAiGDh0KQP+yMrKyMg+6l+RMULx5vd7EWfOTDTomD9uhQT436CPpdmUEPfnXcRp3w/AkWMQURUEoSJFBW4rEiaQ5EHcOhKs7I/9I/lBVFX+KH9t1KOJZOiARqU+wnMVtr6T5l1gvyf1LgvHE+x7/jHCZOBVVRRxSVBwXs0x+JKqhYXgl1bPstoKDg64bEkbpCBRhu6yiCjgWaBq2cNDQQZHfI1QHFRWv34fX70MzjDZinTgjqXzwiYxaIqAZz6YqMkMVh6HJcTAkOYuuS7sjiaxHM3SsmInmFqzLr9ISUyBB+KG0PSjdIzMkvpSUtmw1mrTnXMdG2jtOAlaLkEY7wkE3vIAgrnOi6zqp6ekQp8kWuMx6bWNsmxaG14vj2G43XLgu8uwBEnPA4/HgcamVoU0nLeFwxcfaLaiPRSJ4fX4ZJBMKukfaM1IfCzxeH4bPi6briTHXtCQ0j4D/yxjC4Q6Iq2QZ32RVVXqGEtLgkQ9eURKwBxFXV7WdhCEMHEYd+O/exCGbg6IooMK9997DvHnzWP3VGoo6lBCORV2lXBVD08nNzaKouAPvb1pKpwP76d+/lEgsSqo/BVs4qJoqMyG2uyvEU5l2fNG7HVDcyex6vbrrxASCrQQCAYraSfiA4xFoms7a9et46623+OUvr2TShAlU1NaiewxsN+UbikbQNI2u3Y9m4YIFPPbXv7Jjx06+3riBzp074vEZ5CpZtDQ1Yeg6fq8P3TDw6NLzXr16NZf//CLOmnUeWRkZDCgro0f3o7n80iu48LxzD3t+Y8ZPpENxCc/OfYrywYNRULDdOWYYBqNHj2b06JGJwyGOOT20tVHzcZDxlLxJu4/roP9RdS0JBC83PD3Z+z8IDiPkgkagGypHdz2KP9x9F7NmnctJx49gwSuvcPU113H/vffTp3dPtm3fziNPPUNB+3bkFuQTCLYSCocQQtChY0e6HHUUHTt04M477mLa9NO59dbb6NWzexvntib1UzTdI+eEImtDZNeT+njY0/hvi6f44xGjI/GVJw5zd+P1ej2JuWXbgvz8fG644Xq69+7J+TPPAOCvc+dyVNej6NGzJ16vF8u2aaivZ/vmLezatYuFbyyiQ0kJPXv2xOP10LFjR6pqa1j0zmJOPGEEp506laz0DJlpUx1M04yHKqVBoP001NEPbcKFaji2zfHHH09BQSEpqek88vDD/P6OO8nLy8XWVCLhCFUHKti5fQePzPkTm77dArjGOW40TQFNl4wziqJIp98VsouPUe+ju/L+4kW8Nv81zpk1i9S0NLAtYrEYkVgEwzAItgbw+/zk5xcwftxYmhoaueW3t9Cvbx+OP/EE8vLzaair5d133uS11xdQs7+SqadO5YnH/4duR3ejXUGBjLLi1uApTkKnR1Wk2rUi3ACPix9PxkPH9/u/J0OZbJTG9zbbsRGa4IQRI/jzw39h/7591NfWUVjYjvIBA8nIyOClF19ix67dTJs+nfzCAqKmScSMEYpGKD9mKF3albB3zx42b93M7XfdSfngcjZv3UJaSiopPh9C01BMyaDjN7zYqkOwJcDemiq2fLuZl196mdEnn8jR3bqhKBCL2aSmpnLiCSMSfXccaVjFWfp0XT8MVpZscP8U5y/gngvKQYZn/P24foyiKCiqQigUIhSOyPHWFFoDrQDU1Nezd/9+NDUOv1HITE8nIyONaNRC19oyKbhzXdFUWgJBLDMmo+2WSV1tHVW1NTS3BNhfVYVtmShCGtY52dkJIdx4AjKOGFBczZCQq3BtWdKJr6yqor6hCY/PR01tLdGYmRiP7Jxsl2nTSQQNVU1L1IRYpk3MjBEKhdA0HVtYVFZXU9/QSMyMUVVXSzgakplkVSU3J9dFbDhoAhzbkgazkJkQ07SIhSNEojEcpJhfRVUljU1NVFRWYFomws1kOLZDXn4+Xo/HzSnI/xwhhR51TUcIh+ZAayKYFNfbaQ0GqaypJmrGSElJkffi2BTk5ePz+RI2kXDcQJS7nlEVmpqapPK7I0/UiqoqmgIB6hoaqayuJmJGZY2K14vf7yc9LQ3TjCWCWbYla2h1w4Om6bQEWjBNmS1CUaiuqaeppZXq2joqq6uxLUlxrOs6fr+fzMwMbGxXN0qg6EoCMqqoCk3NASwzhoOCEDaV1TXU1TWQkZFJVU0NkUgMXZVwvKKidiDANGMgZB2xYRhYpoTwoSiEwxEikShCOERNOb5NzQEqqqrYs+9AImNp2zYlHTpIzRtNWhmHZn7/Fetb/y44laZJka44Ds/n8UqhN9fwtWwb25HFQgnBkviEF0Ji+jzGYdf+d23fhZkbNWoUwdZWvly7hiFeg46dO+MIgaZ7ZHozFiU9K5Pm1lb2VVTgAKn+FCKxaOJwikdGhBCYbvpN1bSEExJPm2qKgqPI6NPGTV+zZs0abr37bnZ/u5lzf3Y+p02bxoQxYwmbEbZv305aRgZ9+vWjqr4ewzCImabMr7gbsWVZeOKFilVVpKSlEmhu4oEHHmDt+vVMnjqVgWX9aWhpZuuWTezds4d58+bxdpIq6uwLLqCovcQqlhQV8fQzT7Br100Ymk7HTh3Jysz6zmdqWc5Bjq6ChoJMozrurqkcOj3V74dAfPcgJv37e7INMnGroKka0ViUnJxsThx+/JHhh0A0GkE3dGKWKeFculwn4UgYVVEpHzqU95a8y8MPP8yggf35ZtNmunTpjNfrQSgSF6xresL5SP4eRzhoalsk5P8Ss/lTa8kGYfIzS8ZnJxuEjiNhI3E/1nEcMjMzycnJpqikmPFjxrJ27Vp+fv75+NoVctuvf01hYTtA8MH7y9E1nY0bNzL8uOMoHzKEQeWDUTWVlJRUTMdm/fp1fLn6C5559lmGDhnKkPJyF6Yh9YckBaI4qM/x/iXvLcmwi39Vk98Xx/nL59b16G5cWHwhu367m/vvv5+f/ex8DtRUU19Xx5qvvsKjatx3/5/o2bO7vK9EeFW4kAD5b13T3X3u4PqJq3/1SxAO991xJ6AwdNgQSvv3Jy3FTygSRFFk5E44NoFAM8XFRcycOYNYNMry5ct55cUXePHFV0nPy+LCs8/k9lt/T/mgwaSmpNC5Y6cEp31cqR7aAhxxqtBEUBJJextv8XGIt/hYfNeYHGlNini2VTgIxeaEESOIRiKYpklqShqGu0+sWbOWhoZGgsFWUoKpLh25BYpKU0uA7MI8svPz6NO/jG7rj2bOnDk4qsLjjz5GadkAyocMISM9A39KKnt27GT7tm1s3ryZ22++CYA7bv89Q48ZSmFhoYyQqiQZz4oLK1GIR3L/1v7yk4eJKgf/TKi3K4oUeHQF3t5dsoTKyirq6xvk3FAVGhsb6TvkGBa+/TZfrl3rOiAgbJvszEymz5hOQV6eNEpVDUVty6B8+ulKNm/5lkAgiFAgFAkTCLQSQfDVmjWEw2G5B1kmqqIwdOgQ+vTuQ3FxsTR0bRvHsROUsatWrWLNV2uwhIOiqESjMRoaGjhQXUlDSxOPP/k00WgUTZMaIeXl5fTo0Z0eXbvJVWcDSFhWJBZl7br1rF+/npZAAJ/Xi+mYNDU1s/HbzdhYPDl3LuFwCL/XT11dFcOPPZ7evXrTq0cPzJiFUBQJ8VEEpiXYsPFrvli9mkjUxPDqtLQEqK6pZvfevTzz/POkpqSiqSper4fWQCt9+vbhzDPPRnWDqXHIs7ClMOK6dev56NNPMS3TrVuNEAqFqaqr47GerEIAACAASURBVNXXXsPr8crgAIJYLEbXzp05b9b54LhR/Pi+6Ujq2Q1ff82SJe/KbIyiYpoWBw4cIGxafLDiI3bt2YPh0XEsC79P1sJMnzaN9PQ0WSgvSARJA61Bdu7axfL3l+ExfFiO1GTZvXsveyqqsD/9nANVlYlAvAIUFbVn4oTxFBYUSLi3buC4iuzNzS1UVVezZMlSTMvC6/fR1NTM/v37qaisZF9FBfurqjFjMTy6TigUYsxoSQTUvl07IpFIoqbUY3gJRSLU1dWyZMkygsEgAjAdm4oDlYRjMd57fznrN27A5/MjhKCuro5x48YycMAAigoLvhNeCm3n6o9hcyiO49wO3JzYaN0MSDQapbGpkW1bt1LYvoi8vDwZadR0DMPA43GhOY7E98W7JusQSEQF/tPaoYPx9ddfM3fuXJrDYWacMZP+AwcSCASwBHjcZxVoCfDKSy+SlZ7OxRdfhCIcfB4vph2TG5x7bsejSrZtJ6JtqqZJYb9gCFs4LHtvGR9/8gkH9u+ne88ejB8/noLCQlatWskHyz+gubkRTdXIys5hzOjRnHraaVRUV+H1et3MjCzSTBg5jkNjUxMnjzyJO393K2efcw7B1iC/uOwyFsyfz5TTprNwwXxALvLTZ86goLCQoUOG0LdPH8rKBmCaUaCt2FYaF3FMp3CLsZREhix+j21RNAHi79SDj+ubxFPP/+AkO+ivjuSMJK8HkpmW5OaJ7STS9Wu+WsOdDz7A2DFjOOvss2loaJBYYDf6JBwHx7LxGAYaCmUDy3lj/st069qN/NwcbBcHK1BRhHXYQk8cgojE/f4HLq1/aRMi/mpz9mzLwuv10NTUwv4D+9m4cSM/u+QKoi21TD19Bpf8/OeUlpby8ksvEY5GGHHiCfQrK5MK0paJakgnI9oaZNH8BXz08SdcfNGFlJWV0a6g0IVUyO9PdjQOLW6N/z755z/lnt2fSvIbCVyxC6tBkxFFXcdBUFVdzfbtO3lozhwWvPIyJ48ex8njRtG9Wze6d+1GRno6WemZpGWkYGhGoiA/ERU+pP8CN7qQ1Jna2no+++xTTj3tVAYeM4Rbb7uNXr17U1xcRCgoa9iam5p5du5cmptbGDduHJZpUlFRxbtL3mXdN9/w+5tvYuKkifi8XjLT0t0gmJUIbnxXf+J71MHtn+X0tUE12iDNrhPkZlxw9/05D/2FTz75mD/cdy95hYWEozGC0TBC1aR4KdJ58xoeYtEwf3rgT2RnpDNm5EheX/AGzS0BSkpKyMrO5r2lS3lz4ev06zOY+x64m4KCfIqKCknx+/H7/ahKG/AhnqniRzAu/i9bciY0AWlC3qaqqKz84guGDRnC408/TWn//jhCFh+nZ2QkAmOyWFzB0HXMWJTf3343A/v15g933I4NrjCmPINWfrGaYUOG8ugTT9C3tL9cP+7Ye7xeFOFgxyRrkd/np6GhnqXvLkbYDjfedCN+nz8BWWxtbaWyspIHHnyIbt27M3LkSGzLwrTkutQ9bUFfx3Hw+jw0NNSz+J3FWLEYN9xwA+3z8ohZplvoLti1axdzHn6YlLRUzjjjDAItLaDpGB5PwuExLQtHOPi8Hmqrq3lz4SL8Hg+/uupXlBS1JxazMDwykPDM8y/wzaZNRKMxzj7nbCJWFMW9V01VpbCeW/sghEAV8MCDDzL1lMkMG3YMnYqLiTk2DgKfqvPqgtdYumQJE6ZMSQhfysJ8A1VTcWxZSxGHvnm9Xm6+8WbGjBrFzNNPp11BPqYjFWAcx2btV2v4y2OPMn3mDNIzMlzDW66hlNRUwqGwm22y8ft87Ni2jWXL3uPYY4Yxbfp0t0ZN7g2xmMkHH33CHXfcwXnnnk+PXr3w+r1yr3bPZo9hEIvF0FUNj9fD7p072fT1N3Ro314yo2ZnyBpUXcV2bFZ8uIKXX36FgeXlHHfscOoaGsjMyWqbq44jHStVRVc1amqruP+P93L66dMYfvxwenXvgWlJLSNFUVnx0QreX/Y+eQUFjBw1ivr6Jrx+X2JOxde4InDJdKIce/wAHrr/UX52zjmkp0mnyzRNvF7vYdneHwtyeZADEscjKsCS95bywQcf8OLL8znr7DPZum0r6enpGJrGMcOGMWXyZHKzsrEcgS5dWgkTctVuVTei8B/dhCxImzNnDjfcdhfPPPVXRo8dSzgSSUTwDd1AVVRefmEeu3ft5Ipf/ILOnTq6izNubKgJw9JKitY4br1FQ0Mj//PkUzz/4kuccsoEenTvyQknnEBaRrrroNgYbuH5l599xooPP+TtpUuZMf10zj3vXPypqQjRlm0QIIvihKCxrp65zzzD3GfnsuCllxkx4gRUoKa2lg9WfMhHH3xIbl4uPXv2pH37dpT1LyMnK4c4qFMI5whGk5q0+TiAmvjeuPORiOLH/0Y+ru9vyRn1/+XwHWSI/Y0PxQ8v3MMmvqkqSANy/fp1DBg4kA5Hd+Opp56iX2kpqqbRGmxtg3Y5ci6EWgJMmXIqL77wPO3bFwGCUCjI7t17SElJo1OH9hTmF2C5uPkEnhzloMjrf/jK+pc06YC4BiKA7UgSB00HTSHYGqSxuQlFVfAYHtIzMzAth+eefYbUjAz6DxhAfrvChOK3JRwMjwevquFETKqqq3jskUdxhODJxx6VSuCKIlnhkg5Tx6WdPnQd/bMzIN/ngICEpKEobPx6I0uWLmXr1q18/PkqLrrwQsZNmMjDDz+M6US55sqr6NO9BzYyZm4LWXyeuKYLcTni9zpJGSDHQtENwuEgH3/6CR+t+IgFCxdxwgkj6NuvLxUHKmhsbCISibBh3Tq8Pj/DjjuW9NQ0+vTrQ2FREe+88zatLQFmnj6Dnj17kpeVTTAYxO+VhdQHPcPvPJOSHZF/ZtYpOdt1+G/jUJE7brudzz7/nNHjx1M+dCg9e/dB0TUaAs1oqoqiyYyNpqiY4Qjznn8eLItbb7qZSDTKYw8/yusL3uCjT1dwy29/zyWXXoqiOGRkZmEYusx4CNuda54EJj/hgCT3+EcyNv4VTY6iDIJKpXsV25LRagd5Nm3evJkbbvg111x7DV27dSctM0MyRmkaMcvEEVIpGlXFilnYlkVKio9QMMSvb7iO4cccyykTJ9ChuJhQJEwkEmHGGWcwc+YZnDRqJBmZOTKLLaNVbvAKHNNC0zW8hgdFCNZ89QXPzn2WgsI8rr32WgrzJYvS+8vf55VX5jPixBM57bRTaWpudc8e16bSJCxeskuZqIaKrmmsW7OGDz9YTqfiEs488yxSU/xowNL3l7P8/eX07teH0WPGoOiylstBZgWEEOiG7maBVGLhEJkZmWxYt44vVn+B39AZM3YcXTt3RAGWLv+QsafM5IXnHmfo0GNITU/FEracm7aFIkA3pJMr3KLxFJ+f3Xt3MXXaNH51+eUcd9xxDO5XigN8unIlI4YNY94rr3Di6NEu7Mt2oZvSeVcc14kXceY5nZbmZo4uKeae+x/gootnk5meSnNLgAMHKijtXcafn3qE06efjqKqRKNRBLiInTZqdBSBpigoCFqam7j6l79iyJBybrj+ejy6TtSMsmfvHh6c8xhHHXUUF110EbZwMC0XyqepCEVBViZIkUth26gK1NbU8sRjjxGLRHnk4Yfknq8obN62jQcffJDsnGyuvu46dN2LZZmgarIw3rXDLdPC6zNQHNANjaWLF7Nxwwbqamq4++4/kJmRjgo8+sQTrFu3joKCAi6/4gp0j5dozASEzLrYtjsfwbEkjXJGejqffPIJS959l0kjT6a0tJT27dsTiUQOqsH5sdEW2i233HIykACCKqpKQ0MTL7zwIrV19Vxz7TVMPfVU+vbtS3n5ELxeHxu//prUlFTyCwvRdKnXYNuy1khGm1yD+t9zD/veJhLhU1nrsvnbLbz+youMmzCJnr16J+AyilDw+/w4ts26tWuoq6llaHk5eTmSe1pVlARjQ0uglfr6Rvbt209zcwuZ2TmomkowHGH7jp18+PEKZs+ezdnnnsvRPXqiaDqmLWkZbdshGotheLykebw0NjSSnpZGNBrlww8+QFNVCgoKCLQEqKqsZP/evXz+6acsf385V//61yx76y3uvfsPDOg/gNzcXGzbJj0tjb69+3DMMccwetQo+vfvT5fOR+Hzel12FwfHsZOMJtyfauKglZukWyRvS4xoorDPjUo6Qiqcqt916CuHvP7Gr470+r72vZ9R4vcSzz60RcyFm7b0eLwMGDiAjNRUfjH751hWjE6dupCbmyszhrqBR/egqzrBQIhbf3c3Y8eOpKq6moULF7HozXdobmzm448/YeXqz2lfXCTZfQyDFK8PIZIU1BEJR+iI7TsLYf7bDm1tc9alvXRIQDFAweP1kJGRQUZ6Oh6vB69usG3rNj795FPS09Mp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\" alt=\"Sơ đồ gốc trong ngân hàng về ba polysaccharide ký hiệu A, B, C\" loading=\"lazy\" style=\"display:block;max-width:100%;height:auto;margin:auto\"><figcaption class=\"svg-caption\">Hình 1. Sơ đồ cấu trúc ba loại polysaccharide A, B và C (nguồn: Chuyên đề 1.1 Thành phần hóa học của tế bào).</figcaption></figure>",
    "id": "on60_bank_5_15",
    "answer": 3,
    "explain": "Glycogen phân nhánh nhiều, thích hợp với vai trò dự trữ và huy động nhanh. Các mạch cellulose liên kết tạo vi sợi bền trong thành tế bào.",
    "topic": "B5-6",
    "type": "mc",
    "level": "TH",
    "tag": "Vị trí I.4 · NT4",
    "reviewNumber": 46
  },
  {
    "stem": "Ở nhiệt độ phòng (khoảng 25°C), mỡ động vật (như mỡ lợn, mỡ bò) thường ở trạng thái RẮN, trong khi dầu thực vật (như dầu lạc, dầu ô liu) lại ở trạng thái LỎNG. Nguyên nhân hóa học nào giải thích đúng sự khác biệt về cấu trúc – tính chất này?",
    "options": [
      "Mỡ động vật chứa chủ yếu các acid béo no (mạch thẳng, xếp khít nhau chặt chẽ); dầu thực vật chứa nhiều acid béo không no (có liên kết đôi tạo khúc gấp làm các phân tử khó xếp khít).",
      "Dầu thực vật có khối lượng phân tử nhẹ hơn nước gấp 10 lần và tan hoàn toàn trong nước.",
      "Mỡ động vật chứa nhiều liên kết peptide bền vững còn dầu thực vật chỉ chứa liên kết hydrogen.",
      "Mỡ động vật được cấu tạo từ nhiều đơn phân amino acid nên có nhiệt độ nóng chảy cao hơn dầu thực vật."
    ],
    "id": "on60_bank_5_16",
    "answer": 0,
    "explain": "Các mạch acid béo no thường xếp sát nhau hơn. Liên kết đôi dạng cis trong nhiều acid béo không no tạo chỗ gấp, làm chúng khó xếp khít.",
    "topic": "B5-6",
    "type": "mc",
    "level": "TH",
    "tag": "Vị trí I.4 · NT4",
    "reviewNumber": 47
  },
  {
    "stem": "Tế bào nhân sơ có kích thước khoảng:",
    "options": [
      "1 - 5 mm",
      "3 - 5 µm",
      "1 - 5 µm",
      "3 - 5 cm"
    ],
    "id": "on60_bank_70_1",
    "answer": 2,
    "explain": "Tế bào nhân sơ thường có kích thước cỡ micromet, khoảng 1–5 µm theo phạm vi của câu hỏi.",
    "topic": "B7",
    "type": "mc",
    "level": "NB",
    "tag": "Vị trí I.5 · NT2",
    "reviewNumber": 48
  },
  {
    "stem": "Tế bào nhân sơ có ba thành phần chính là",
    "options": [
      "màng tế bào, tế bào chất và vùng nhân.",
      "màng tế bào, tế bào chất và lưới nội chất.",
      "màng tế bào, lưới nội chất và vùng nhân.",
      "màng tế bào, tế bào chất và bộ máy Golgi."
    ],
    "id": "on60_bank_70_6",
    "answer": 0,
    "explain": "Ba phần cơ bản là màng sinh chất, tế bào chất và vùng nhân.",
    "topic": "B7",
    "type": "mc",
    "level": "NB",
    "tag": "Vị trí I.5 · NT2",
    "reviewNumber": 49
  },
  {
    "stem": "Chức năng nào sau đây là của tế bào chất?",
    "options": [
      "Mang thông tin di truyền của tế bào",
      "Nơi diễn ra các phản ứng sinh hóa",
      "Vận chuyển các chất ra vào tế bào",
      "Quy định hình dạng tế bào"
    ],
    "id": "on60_bank_70_11",
    "answer": 1,
    "explain": "Tế bào chất là nơi diễn ra nhiều phản ứng sinh hoá.",
    "topic": "B7",
    "type": "mc",
    "level": "NB",
    "tag": "Vị trí I.6 · NT2",
    "reviewNumber": 50
  },
  {
    "stem": "Để quan sát tế bào sinh vật nhân sơ (chẳng hạn như vi khuẩn lactic trong sữa chua), loại mẫu vật và vật kính thường được ưu tiên sử dụng để thấy rõ hình thái là:",
    "options": [
      "Dùng lá cây thèo lèo, quan sát ở vật kính 10×.",
      "Dùng dịch sữa chua pha loãng, quan sát ở vật kính lớn (40× hoặc vật kính dầu 100×).",
      "Dùng củ hành tây, quan sát ở vật kính 10×.",
      "Dùng biểu bì tép cam, quan sát ở vật kính 40×."
    ],
    "id": "on60_bank_9_7",
    "answer": 1,
    "explain": "Mẫu sữa chua có vi khuẩn lactic. Độ phóng đại của vật kính lớn hỗ trợ quan sát mẫu nhỏ.",
    "topic": "B8-9",
    "type": "mc",
    "level": "VD",
    "tag": "Vị trí I.7 · TH4",
    "reviewNumber": 51
  },
  {
    "stem": "Một học sinh tiến hành làm tiêu bản biểu bì vảy hành và đặt lên kính hiển vi để quan sát. Tuy nhiên, khi nhìn vào thị kính, học sinh chỉ thấy một màu tối đen hoàn toàn. Nguyên nhân nào sau đây là ít có khả năng nhất gây ra hiện tượng trên?",
    "options": [
      "Gương phản quang hoặc nguồn sáng chưa chiếu đúng tâm tụ quang.",
      "Vật kính chưa khớp vào trục quang học của ống kính.",
      "Lượng tế bào mẫu vật trên tiêu bản quá mỏng.",
      "Màng chắn sáng (khẩu độ) đang đóng quá kín."
    ],
    "id": "on60_bank_9_9",
    "answer": 2,
    "explain": "Mẫu mỏng có thể làm hình ảnh hoặc chi tiết khó thấy, còn trường nhìn tối đen cần kiểm tra nguồn sáng, khẩu độ và vị trí vật kính.",
    "topic": "B8-9",
    "type": "mc",
    "level": "VD",
    "tag": "Vị trí I.7 · TH4",
    "reviewNumber": 52
  },
  {
    "stem": "Khi quan sát tế bào lá cây thài lài tía dưới kính hiển vi ở vật kính 10×, một nhóm học sinh nhận thấy có rất nhiều hạt màu xanh di chuyển theo dòng chất tế bào. Các hạt màu xanh đó chính là bào quan nào?",
    "options": [
      "Ti thể.",
      "Lục lạp.",
      "Ribosome.",
      "Lưới nội chất."
    ],
    "id": "on60_bank_9_10",
    "answer": 1,
    "explain": "Các hạt xanh quan sát được là lục lạp chứa diệp lục. Chúng có thể di chuyển theo dòng tế bào chất.",
    "topic": "B8-9",
    "type": "mc",
    "level": "VD",
    "tag": "Vị trí I.7 · TH4",
    "reviewNumber": 53
  },
  {
    "stem": "Trong quá trình đậy lamen lên tiêu bản tế bào niêm mạc má, một học sinh bất cẩn làm xuất hiện rất nhiều bọt khí lớn nhỏ nằm ngay giữa vùng quan sát, gây cản trở tầm nhìn. Cách xử lý tối ưu và đúng kỹ thuật nhất là gì?",
    "options": [
      "Dùng tay ấn mạnh lên lamen để ép bọt khí vỡ ra.",
      "Nhấc lamen lên, thêm giọt nước/dung dịch mới và tiến hành đậy lamen lại từ góc 45∘.",
      "Nhỏ thêm dung dịch nhuộm lên trên bề mặt lamen để lấp đầy bọt khí.",
      "Vặn núm thô nâng vật kính lên thật cao để nhìn xuyên qua bọt khí."
    ],
    "id": "on60_bank_9_11",
    "answer": 1,
    "explain": "Làm lại bước đậy lamen bằng cách cho một cạnh chạm giọt chất lỏng rồi hạ từ từ giúp hạn chế giữ khí dưới lamen.",
    "topic": "B8-9",
    "type": "mc",
    "level": "VD",
    "tag": "Vị trí I.8 · TH4",
    "reviewNumber": 54
  },
  {
    "stem": "Khi làm tiêu bản quan sát tế bào biểu bì vảy hành, nếu học sinh cắt hoặc bóc một mảng mẫu vật quá dày (nhiều lớp tế bào chồng chéo lên nhau), kết quả quan sát dưới kính hiển vi sẽ như thế nào?",
    "options": [
      "Các tế bào sẽ phóng to gấp đôi bình thường và rất dễ quan sát nhân.",
      "Hình ảnh quan sát bị tối, các tế bào chồng chéo lên nhau làm mất nét, không phân biệt rõ cấu trúc từng tế bào.",
      "Lục lạp sẽ nổi lên bề mặt lamen do áp suất thẩm thấu.",
      "Kính hiển vi sẽ bị hỏng thấu kính do mẫu vật chạm vào vật kính."
    ],
    "id": "on60_bank_9_12",
    "answer": 1,
    "explain": "Nhiều lớp tế bào chồng lên nhau làm các chi tiết bị che khuất và khó lấy nét riêng từng lớp.",
    "topic": "B8-9",
    "type": "mc",
    "level": "VD",
    "tag": "Vị trí I.8 · TH4",
    "reviewNumber": 55
  },
  {
    "stem": "Trong cơ thể sinh vật đa bào, các tế bào ở cách xa nhau (như tế bào tuyến yên tiết hormone tác động lên tế bào thận hoặc tuyến giáp) truyền thông tin cho nhau chủ yếu nhờ con đường nào?",
    "options": [
      "Truyền qua cầu sinh chất nối liền tế bào chất giữa hai tế bào nằm sát cạnh nhau.",
      "Truyền tin qua khoảng cách xa (truyền tin nội tiết), các phân tử tín hiệu (hormone) được vận chuyển qua hệ tuần hoàn (mạch máu) đến tế bào đích.",
      "Khuếch tán trực tiếp qua không khí bên ngoài cơ thể sinh vật.",
      "Tiếp xúc trực tiếp thông qua sự chạm vào nhau của hai màng sinh chất."
    ],
    "id": "on60_bank_12_4",
    "answer": 1,
    "explain": "Trong truyền tin nội tiết, hormone được vận chuyển theo hệ tuần hoàn đến tế bào đích ở xa.",
    "topic": "B12",
    "type": "mc",
    "level": "NB",
    "tag": "Vị trí I.9 · NT1",
    "reviewNumber": 56
  },
  {
    "stem": "Vai trò cơ bản của quá trình thông tin giữa các tế bào đối với cơ thể sinh vật đa bào là gì?",
    "options": [
      "Giúp mỗi tế bào hoạt động hoàn toàn độc lập, tách rời khỏi sự điều khiển của cơ thể.",
      "Ngăn cản hoàn toàn sự trao đổi chất và năng lượng giữa tế bào với môi trường ngoài.",
      "Giúp các tế bào, mô và cơ quan phối hợp hoạt động nhịp nhàng, thống nhất để đáp ứng kịp thời với các thay đổi của môi trường.",
      "Làm tất cả các tế bào trong cơ thể đều biến đổi thành cùng một loại mô giống hệt nhau."
    ],
    "id": "on60_bank_12_6",
    "answer": 2,
    "explain": "Truyền thông tin giúp các tế bào, mô và cơ quan phối hợp đáp ứng.",
    "topic": "B12",
    "type": "mc",
    "level": "NB",
    "tag": "Vị trí I.9 · NT1",
    "reviewNumber": 57
  },
  {
    "stem": "Quan sát sơ đồ gốc mô tả ba giai đoạn của quá trình truyền tin tế bào (Hình 2). Trong giai đoạn (1) – Tiếp nhận tín hiệu, sự kiện cốt lõi nào xảy ra khi phân tử truyền tin gắn vào protein thụ thể?",
    "options": [
      "Tế bào đích dừng ngay mọi hoạt động trao đổi chất và tiến hành nguyên phân ngay lập tức.",
      "Protein thụ thể bị phân giải hoàn toàn thành các amino acid tự do ngay lập tức.",
      "Phân tử truyền tin trực tiếp trở thành phân tử mRNA để tiến hành dịch mã trên ribosome.",
      "Phân tử truyền tin liên kết đặc hiệu vào protein thụ thể làm thụ thể thay đổi hình dạng (cấu hình không gian) và được hoạt hóa."
    ],
    "context": "<figure style=\"margin:0 0 12px\"><img src=\"data:image/png;base64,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mxjGYOoaJrOlc4KxrqurU8eOJDSMhEQQrGW0e5Tx8HsvGSZKRBmz574onnzzRYOoyCp12y7V5iZo/PDf9W9tkPxD+xvvg6rrjL275cNeXygz2cRcXr1APum/WipOxjQ5bub+PbLyjS9l1M2B1j449oynVkj6nt2Gc+hMuXO3SMaHz4aNLqYsn65aUemvG7upuMqjukOEEmnD6HA45N///rc8+uijav1hSwZJT3OGEeA4WCs5adJE+fvf/y7x8fGNf3O5XOp5EZW87777pEePHspcnjhxQj744AMpKS5ufPz48eNVWnvdunXy+tjXleH79NNPJSkpKawJDQVG7p133pHS0lJl7rCusrCwUKWm165dKw8//LDce++9Ksq5adMm2b9/v+zcuVPeeOMNZSRhdOfMmaMZx6avDY//+uuv1bn1799fXn75ZVmwYIEcPnxYlixZIidPnmxy/7ZCw0hIhCmv9RgGWLsou7hajm9fK47nrzdMlodeuU4qHJ9KQ2WsYZKl7CMUmbz1YGCN4pt3LpHdc7ZKdZ7DcL+afIds+2hTowEMCmsWEVH0lcc3uf/ZqgQpTz8o22dukrG3L1bRydkDVklB0nkjagaV7/9AkoZ2N3z/Y/peJhkpR1QrKv11YyehuK/a5dMPexE1jCkpKco0fe9735O3335bGapIGUaASB2MXZcuXdQ6RYD7bd26VR588EFl1mDK+vXrJ7fffrs89NBD8stf/lISz6WI8/Pz5cc//rGKfN58881qrSRS3ffcc48yuDgOooDNAaP405/+VBITE5vcjmjmgAED1DFhFvHvF154QW688UZ1TjCLo0aNUqn2P/7xj/L55583PhYmdvny5XLrrbeq83nllVdU2h3ndNddd8k//vEPdV6XAg0jIRHGgyij2i7QnjqZlSNJs183TpjPXCYnZ/UWd95WwyRL2UdnNFM3+f5lMum+pap3o6esqfELyu9MkLyEfTL3pTWNzbZhMpePWS+VWU2ji0GdrU6Q6pwY2Ttvi7z98HKZ87814jxlNKOdJf+ZA5K75DVx9DI26j780auSdfqM4Xqxm4qr3IboIoikYUSUDesH//CHP8jll1+uTBzStK0BVc3Tpk2T3/3udzJ06FBVSBMu4gfTd8edd6j7AJhUGECYsd27d6vjIEW8Zs0a+fOf/yz/93//p9YawjCimhn//tWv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\" alt=\"Sơ đồ gốc trong ngân hàng về ba giai đoạn thông tin trong tế bào\" loading=\"lazy\" style=\"display:block;max-width:100%;height:auto;margin:auto\"><figcaption class=\"svg-caption\">Hình 2. Sơ đồ ba giai đoạn của quá trình truyền thông tin trong tế bào (nguồn: Chuyên đề 1.5 Thông tin tế bào).</figcaption></figure>",
    "id": "on60_bank_12_8",
    "answer": 3,
    "explain": "Ở bước tiếp nhận, phân tử tín hiệu gắn đặc hiệu với thụ thể và hoạt hóa thụ thể.",
    "topic": "B12",
    "type": "mc",
    "level": "NB",
    "tag": "Vị trí I.10 · NT2",
    "reviewNumber": 58
  },
  {
    "stem": "Vai trò cơ bản của enzyme đối với các phản ứng sinh hóa trong tế bào là gì?",
    "options": [
      "Làm tăng năng lượng hoạt hóa của phản ứng.",
      "Làm giảm năng lượng hoạt hóa của phản ứng, giúp phản ứng diễn ra nhanh chóng.",
      "Thay đổi chiều hướng và tạo thêm năng lượng cho phản ứng.",
      "Bị biến đổi hoàn toàn để tạo thành sản phẩm sau phản ứng."
    ],
    "id": "on60_bank_13_7",
    "answer": 1,
    "explain": "Enzyme làm giảm năng lượng hoạt hóa, nhờ đó phản ứng diễn ra nhanh hơn.",
    "topic": "B13",
    "type": "mc",
    "level": "NB",
    "tag": "Vị trí I.11 · NT1/NT2",
    "reviewNumber": 59
  },
  {
    "stem": "Việc enzyme pepsin hoạt động tối ưu ở pH ≈ 2 (trong dạ dày) còn trypsin hoạt động tối ưu ở pH ≈ 8 (trong ruột non) thể hiện tính chất gì của enzyme?",
    "options": [
      "Pepsin và trypsin có trung tâm hoạt động hoàn toàn giống hệt nhau.",
      "Mỗi loại enzyme có một khoảng pH tối ưu xác định phù hợp với môi trường hoạt động chức năng của nó.",
      "Mọi enzyme trong cơ thể người đều hoạt động tốt nhất trong môi trường acid mạnh.",
      "Yếu tố pH môi trường chỉ ảnh hưởng tới cơ chất mà không ảnh hưởng tới enzyme."
    ],
    "id": "on60_bank_13_17",
    "answer": 1,
    "explain": "Các enzyme khác nhau có pH tối ưu phù hợp với môi trường hoạt động của chúng.",
    "topic": "B13",
    "type": "mc",
    "level": "TH",
    "tag": "Vị trí I.12 · NT4",
    "reviewNumber": 60
  }
];

const FLASHCARDS = [
  { id:"fc1", topic:"B5-6", q:"Phân biệt nguyên tố đa lượng và nguyên tố vi lượng?", a:"Đa lượng chiếm > 0,01% khối lượng cơ thể (C, H, O, N, P, S...) cấu tạo đại phân tử. Vi lượng chiếm ≤ 0,01% (Fe, I, Zn...) tham gia cấu tạo enzyme, hormone." },
  { id:"fc2", topic:"B5-6", q:"Vì sao nước có vai trò dung môi tốt và điều hòa nhiệt độ cơ thể?", a:"Phân tử H₂O có tính phân cực và tạo mạng lưới liên kết hydrogen giữa các phân tử nước, giúp hòa tan chất phân cực và hấp thụ/giải phóng nhiệt chậm." },
  { id:"fc3", topic:"B5-6", q:"Cấu tạo của một phân tử mỡ (triglyceride) và phospholipid khác nhau thế nào?", a:"Triglyceride = 1 glycerol + 3 acid béo (dự trữ năng lượng). Phospholipid = 1 glycerol + 2 acid béo + 1 nhóm phosphate (đầu ưa nước, 2 đuôi kị nước → tạo lớp kép màng)." },
  { id:"fc4", topic:"B5-6", q:"Tại sao cellulose và tinh bột đều gồm glucose nhưng cellulose lại tạo sợi bền chắc?", a:"Các chuỗi cellulose thẳng không phân nhánh, xếp song song và liên kết hydrogen với nhau thành bó vi sợi chịu lực ở thành tế bào thực vật." },
  { id:"fc5", topic:"B5-6", q:"Biến tính protein là gì? Liên kết peptide có bị đứt không?", a:"Là sự biến đổi cấu trúc không gian 3 chiều của protein do nhiệt độ cao hoặc pH cực đoan → mất chức năng sinh học, dù trình tự amino acid và liên kết peptide vẫn giữ nguyên." },
  { id:"fc6", topic:"B5-6", q:"Nguyên tắc đọc dấu vân tay DNA (STR) trong xác định huyết thống?", a:"Tại mỗi vị trí (locus) trên NST thường, con nhận 1 allele từ mẹ và 1 allele từ cha. Mẫu cha phù hợp phải chứa allele còn lại ở tất cả các vị trí đang xét." },
  { id:"fc7", topic:"B7", q:"Tế bào nhân sơ có kích thước bao nhiêu và mang lại ưu thế gì?", a:"Kích thước rất nhỏ (thường 1–5 µm) → tỉ lệ diện tích bề mặt/thể tích (S/V) lớn → trao đổi chất nhanh → sinh trưởng và sinh sản nhanh." },
  { id:"fc8", topic:"B7", q:"Thành phần đặc trưng của thành tế bào vi khuẩn và đặc điểm vùng nhân?", a:"Thành tế bào đa số vi khuẩn cấu tạo từ peptidoglycan (bảo vệ, giữ hình dạng). Vùng nhân chứa 1 DNA vòng và KHÔNG có màng nhân bao bọc." },
  { id:"fc9", topic:"B7", q:"Kể tên 4 cấu trúc phụ chỉ có ở một số loài vi khuẩn và chức năng?", a:"(1) Vỏ nhầy: bảo vệ/tránh bạch cầu; (2) Plasmid: DNA vòng nhỏ mang gene bổ sung (kháng thuốc); (3) Lông bám: bám dính; (4) Roi: di chuyển." },
  { id:"fc10", topic:"B8-9", q:"Chuỗi bào quan nào phối hợp tạo và tiết protein ra khỏi tế bào?", a:"Ribosome trên lưới nội chất hạt (tổng hợp) → Túi vận chuyển → Bộ máy Golgi (biến đổi, phân loại, đóng gói) → Túi tiết hòa màng sinh chất (xuất bào)." },
  { id:"fc11", topic:"B8-9", q:"Vì sao màng trong ti thể gấp nếp tạo thành các mào?", a:"Các nếp gấp làm tăng mạnh diện tích bề mặt màng trong, nơi đính nhiều phức hệ enzyme hô hấp và ATP synthase → tăng hiệu suất tổng hợp ATP." },
  { id:"fc12", topic:"B8-9", q:"Quy tắc vàng khi chuyển từ vật kính 10× sang vật kính 40×?", a:"Trường nhìn ở 40× hẹp hơn rất nhiều → luôn đưa vùng tế bào cần xem vào CHÍNH GIỮA thị trường ở vật kính 10× trước khi xoay sang 40×." },
  { id:"fc13", topic:"B10-11", q:"Phân biệt vận chuyển thụ động và vận chuyển chủ động qua màng?", a:"Thụ động: xuôi chiều gradient nồng độ (cao → thấp), không tốn ATP (gồm thẩm thấu nước). Chủ động: ngược chiều (thấp → cao), cần protein mang và tiêu tốn ATP." },
  { id:"fc14", topic:"B10-11", q:"Hiện tượng co nguyên sinh và phản co nguyên sinh chứng minh điều gì?", a:"Môi trường ưu trương làm nước thẩm thấu ra ngoài → màng tách khỏi thành (co nguyên sinh). Thay bằng nước cất, chỉ tế bào sống (màng còn tính thấm chọn lọc) mới phản co được." },
  { id:"fc15", topic:"B10-11", q:"Vì sao củ dền xử lí nhiệt lại làm nước ngâm có màu đỏ đậm hơn mẫu sống?", a:"Nhiệt độ cao làm biến tính protein màng và phá vỡ màng sinh chất, màng không bào → màng mất tính thấm chọn lọc nên sắc tố đỏ thoát ra ngoài nhiều." },
  { id:"fc16", topic:"B12", q:"Nêu đúng thứ tự 3 giai đoạn của quá trình truyền tin tại tế bào đích?", a:"(1) Tiếp nhận tín hiệu (tín hiệu gắn thụ thể đặc hiệu) → (2) Truyền tin nội bào (hoạt hóa chuỗi phân tử) → (3) Đáp ứng tế bào." },
  { id:"fc17", topic:"B13", q:"Cấu tạo của ATP và phương trình giải phóng năng lượng?", a:"ATP gồm Adenine + đường ribose + 3 nhóm phosphate (2 liên kết cao năng). Thủy phân: ATP + H₂O → ADP + Pᵢ + Năng lượng." },
  { id:"fc18", topic:"B13", q:"Cơ chế tác động của enzyme và nguyên nhân bão hòa cơ chất?", a:"Enzyme (E) gắn đặc hiệu cơ chất (S) tại trung tâm hoạt động (E+S ⇌ ES → E+P) làm giảm năng lượng hoạt hóa. Khi mọi trung tâm hoạt động đều đã gắn cơ chất → tốc độ đạt ngưỡng bão hòa." }
];

const ESSAY_10 = [
  {
    "id": "tl1",
    "num": 1,
    "topic": "B7",
    "topicLabel": "Bài 7 · Tế bào nhân sơ",
    "level": "NB",
    "title": "Ưu thế kích thước nhỏ của tế bào nhân sơ",
    "prompt": "Phân tích ưu thế của kích thước nhỏ ở tế bào nhân sơ và nêu vai trò của “màng ngoài (vỏ nhầy)”.",
    "answerBullets": [
      "Tế bào nhân sơ có kích thước rất nhỏ nên tỉ số diện tích bề mặt trên thể tích (S/V) lớn.",
      "S/V lớn giúp hấp thu chất dinh dưỡng, O₂ và đào thải chất thải qua màng sinh chất nhanh, hiệu quả, đáp ứng nhu cầu chuyển hóa cao, giúp vi khuẩn sinh trưởng và phân chia nhanh.",
      "“Màng ngoài (vỏ nhầy)” bảo vệ vi khuẩn khỏi sự tấn công của bạch cầu, chống mất nước và hỗ trợ bám dính vào bề mặt."
    ],
    "keywords": [
      "Nhỏ → S/V lớn → trao đổi chất nhanh → sinh trưởng, phân chia nhanh.",
      "Bảo vệ khỏi bạch cầu – chống mất nước – bám dính."
    ],
    "examTip": "Viết đủ chuỗi giải thích S/V và ba chức năng; không chỉ nêu kích thước nhỏ nên sinh trưởng nhanh.",
    "terminologyNote": "Giữ nguyên cách gọi “màng ngoài (vỏ nhầy)” theo ngân hàng đáp án.",
    "rubricChecks": [
      {
        "label": "Kích thước rất nhỏ → tỉ số S/V lớn",
        "terms": [
          "s/v",
          "diện tích bề mặt",
          "thể tích"
        ]
      },
      {
        "label": "Hấp thu dinh dưỡng, O₂ & đào thải nhanh qua màng sinh chất",
        "terms": [
          "hấp thu",
          "đào thải",
          "trao đổi chất",
          "màng sinh chất"
        ]
      },
      {
        "label": "Đáp ứng chuyển hóa cao → sinh trưởng, phân chia nhanh",
        "terms": [
          "sinh trưởng",
          "phân chia",
          "chuyển hóa"
        ]
      },
      {
        "label": "Màng ngoài (vỏ nhầy): bảo vệ khỏi bạch cầu, chống mất nước, bám dính",
        "terms": [
          "bạch cầu",
          "mất nước",
          "bám dính",
          "vỏ nhầy"
        ]
      }
    ]
  },
  {
    "id": "tl2",
    "num": 2,
    "topic": "B7",
    "topicLabel": "Bài 7 · Tế bào nhân sơ",
    "level": "NB",
    "title": "Thành tế bào và phân biệt vi khuẩn Gram",
    "prompt": "Trình bày cấu tạo, chức năng của thành tế bào vi khuẩn và cách phân biệt vi khuẩn Gram dương với Gram âm.",
    "answerBullets": [
      "Cấu tạo: Thành tế bào nằm ngoài màng sinh chất, dày 10–20 nm; ở đa số vi khuẩn, thành phần hóa học chủ yếu là peptidoglycan.",
      "Chức năng: Quy định hình dạng đặc trưng, bảo vệ tế bào, giúp tế bào không bị vỡ trong môi trường nhược trương.",
      "Phân loại theo cấu tạo thành tế bào: Gồm vi khuẩn Gram dương và Gram âm.",
      "Gram dương (Gram+): Thành tế bào dày, bắt màu tím khi nhuộm Gram.",
      "Gram âm (Gram−): Thành tế bào mỏng, bắt màu đỏ khi nhuộm Gram; bên ngoài thành tế bào có lớp màng ngoài bao bọc."
    ],
    "keywords": [
      "Ngoài màng – 10–20 nm – chủ yếu peptidoglycan.",
      "Định hình – bảo vệ – không vỡ trong nhược trương.",
      "Gram+: dày–tím. Gram−: mỏng–đỏ–màng ngoài."
    ],
    "examTip": "Giữ các từ “đa số”, “chủ yếu”; trình bày đủ cấu tạo, chức năng và phân loại.",
    "terminologyNote": "Lưu ý số liệu 10–20 nm và từ chỉ mức độ “đa số”, “chủ yếu”.",
    "rubricChecks": [
      {
        "label": "Vị trí ngoài màng sinh chất, dày 10–20 nm, chủ yếu peptidoglycan",
        "terms": [
          "10",
          "20 nm",
          "peptidoglycan",
          "đa số",
          "chủ yếu"
        ]
      },
      {
        "label": "Chức năng: hình dạng, bảo vệ, không vỡ trong môi trường nhược trương",
        "terms": [
          "hình dạng",
          "bảo vệ",
          "nhược trương",
          "không bị vỡ"
        ]
      },
      {
        "label": "Gram dương: thành dày, bắt màu tím",
        "terms": [
          "gram dương",
          "dày",
          "tím"
        ]
      },
      {
        "label": "Gram âm: thành mỏng, bắt màu đỏ, có lớp màng ngoài",
        "terms": [
          "gram âm",
          "mỏng",
          "đỏ",
          "màng ngoài"
        ]
      }
    ]
  },
  {
    "id": "tl3",
    "num": 3,
    "topic": "B7",
    "topicLabel": "Bài 7 · Tế bào nhân sơ",
    "level": "NB",
    "title": "Tế bào chất, ribosome và tổng hợp protein",
    "prompt": "Mô tả tế bào chất, ribosome của tế bào nhân sơ và giải thích vì sao vi khuẩn tổng hợp protein nhanh.",
    "answerBullets": [
      "Tế bào chất: Là vùng giữa màng sinh chất và vùng nhân; gồm bào tương dạng keo bán lỏng, chứa nước, chất vô cơ, chất hữu cơ, cùng các cấu trúc như ribosome, hạt dự trữ và vùng nhân. Đây là nơi diễn ra nhiều phản ứng sinh hóa.",
      "Ribosome: Là bào quan không có màng bao bọc, cấu tạo từ rRNA và protein, thuộc loại 70S, thực hiện tổng hợp protein.",
      "Tổng hợp protein nhanh: Do không có màng nhân ngăn cách, phiên mã và dịch mã diễn ra gần như đồng thời trong tế bào chất; kết hợp với kích thước nhỏ, S/V lớn giúp trao đổi vật chất nhanh."
    ],
    "keywords": [
      "Tế bào chất: keo bán lỏng – các thành phần – phản ứng sinh hóa.",
      "Ribosome: không màng – rRNA + protein – 70S – tổng hợp protein.",
      "Không màng nhân → phiên mã, dịch mã gần như đồng thời; nhỏ → S/V lớn → trao đổi nhanh."
    ],
    "examTip": "Không bỏ phần giải thích; không đổi “gần như đồng thời” thành “hoàn toàn đồng thời”.",
    "terminologyNote": "Giữ cách liệt kê “vùng nhân” và cụm “gần như đồng thời” theo ngân hàng.",
    "rubricChecks": [
      {
        "label": "Tế bào chất: keo bán lỏng, giữa màng sinh chất và vùng nhân, nhiều phản ứng sinh hóa",
        "terms": [
          "keo bán lỏng",
          "bào tương",
          "vùng nhân",
          "phản ứng sinh hóa"
        ]
      },
      {
        "label": "Ribosome: không màng bao bọc, rRNA và protein, loại 70S",
        "terms": [
          "không có màng",
          "rrna",
          "70s",
          "tổng hợp protein"
        ]
      },
      {
        "label": "Không có màng nhân → phiên mã và dịch mã gần như đồng thời",
        "terms": [
          "không có màng nhân",
          "phiên mã",
          "dịch mã",
          "gần như đồng thời"
        ]
      },
      {
        "label": "Kích thước nhỏ, S/V lớn → trao đổi vật chất nhanh",
        "terms": [
          "s/v",
          "nhỏ",
          "trao đổi"
        ]
      }
    ]
  },
  {
    "id": "tl4",
    "num": 4,
    "topic": "B8-9",
    "topicLabel": "Bài 8 · Tế bào nhân thực",
    "level": "TH",
    "title": "Cấu tạo phù hợp với chức năng của ti thể",
    "prompt": "Phân tích sự phù hợp giữa cấu tạo và chức năng của ti thể.",
    "answerBullets": [
      "Màng kép: Màng ngoài trơn nhẵn; màng trong gấp nếp thành nhiều mào lõm sâu vào chất nền, tăng diện tích bề mặt gắn các phức hệ enzyme của chuỗi truyền electron, góp phần nâng cao hiệu suất tổng hợp ATP.",
      "Khoang ngoài: Là khoảng không gian giữa hai lớp màng, chứa các ion H⁺ có vai trò trong tổng hợp ATP.",
      "Chất nền – khoang trong: Chứa nhiều enzyme, ribosome, DNA, acid hữu cơ…, giúp các chuỗi phản ứng sinh hóa diễn ra liên tục, hiệu quả.",
      "Có DNA nhỏ, dạng vòng, ribosome và enzyme riêng, giúp ti thể có khả năng tự nhân đôi và tự tổng hợp protein cần thiết cho riêng mình.",
      "Chức năng: Phân giải carbohydrate, giải phóng năng lượng cung cấp cho hoạt động sống; đồng thời tạo sản phẩm trung gian cho chuyển hóa vật chất của tế bào."
    ],
    "keywords": [
      "Màng trong gấp nếp → tăng diện tích → tổng hợp ATP.",
      "Khoang ngoài → H⁺ → tổng hợp ATP.",
      "Chất nền → phản ứng sinh hóa; DNA, ribosome, enzyme riêng → tự nhân đôi, tổng hợp protein.",
      "Chức năng: giải phóng năng lượng – tạo sản phẩm trung gian."
    ],
    "examTip": "Nối đặc điểm cấu tạo với ý nghĩa đối với chức năng; không chỉ liệt kê bộ phận.",
    "terminologyNote": "Giữ ý tổng hợp ATP ở phần kết quả gắn với màng trong và khoang ngoài chứa H⁺.",
    "rubricChecks": [
      {
        "label": "Màng ngoài trơn nhẵn; màng trong gấp nếp thành mào tăng diện tích → tổng hợp ATP",
        "terms": [
          "màng ngoài",
          "màng trong",
          "mào",
          "gấp nếp",
          "atp"
        ]
      },
      {
        "label": "Khoang ngoài chứa ion H⁺ phục vụ tổng hợp ATP",
        "terms": [
          "khoang ngoài",
          "h+",
          "h⁺"
        ]
      },
      {
        "label": "Chất nền chứa enzyme, ribosome, DNA vòng, acid hữu cơ → phản ứng liên tục",
        "terms": [
          "chất nền",
          "dna",
          "ribosome",
          "tự nhân đôi",
          "tổng hợp protein"
        ]
      },
      {
        "label": "Chức năng: phân giải carbohydrate, giải phóng năng lượng & tạo sản phẩm trung gian",
        "terms": [
          "carbohydrate",
          "giải phóng năng lượng",
          "sản phẩm trung gian"
        ]
      }
    ]
  },
  {
    "id": "tl5",
    "num": 5,
    "topic": "B8-9",
    "topicLabel": "Bài 8 · Tế bào nhân thực",
    "level": "NB",
    "title": "Cấu trúc và vai trò điều khiển của nhân",
    "prompt": "Trình bày cấu trúc của nhân tế bào và giải thích vai trò điều khiển mọi hoạt động sống của nhân.",
    "answerBullets": [
      "Nhân gồm ba phần: màng nhân, chất nhiễm sắc và nhân con.",
      "Màng nhân: Là màng kép phospholipid, có nhiều lỗ nhỏ để trao đổi chất giữa nhân và tế bào chất.",
      "Chất nhiễm sắc: Nằm bên trong màng nhân, chứa DNA mang thông tin di truyền của loài.",
      "Nhân con – hạch nhân: Là nơi diễn ra tổng hợp rRNA.",
      "Vai trò điều khiển: Nhân chứa DNA mang thông tin di truyền, quy định tổng hợp các loại protein giữ chức năng cấu trúc và vận hành hoạt động sống của tế bào."
    ],
    "keywords": [
      "Màng nhân → màng kép, có lỗ → trao đổi chất.",
      "Chất nhiễm sắc → DNA → thông tin di truyền. Nhân con → rRNA.",
      "DNA → quy định tổng hợp protein → cấu trúc và hoạt động tế bào."
    ],
    "examTip": "Trình bày đủ ba thành phần và giải thích cơ sở nhân điều khiển tế bào thông qua protein.",
    "terminologyNote": "Đối chiếu đủ cả phần đáp án dạng ảnh trong ngân hàng gốc.",
    "rubricChecks": [
      {
        "label": "Ba phần: màng nhân, chất nhiễm sắc, nhân con",
        "terms": [
          "màng nhân",
          "chất nhiễm sắc",
          "nhân con"
        ]
      },
      {
        "label": "Màng nhân kép phospholipid có lỗ nhỏ trao đổi chất",
        "terms": [
          "màng kép",
          "lỗ",
          "trao đổi chất"
        ]
      },
      {
        "label": "Chất nhiễm sắc chứa DNA; Nhân con tổng hợp rRNA",
        "terms": [
          "dna",
          "thông tin di truyền",
          "rrna"
        ]
      },
      {
        "label": "DNA quy định tổng hợp protein → cấu trúc và vận hành hoạt động sống",
        "terms": [
          "protein",
          "cấu trúc",
          "hoạt động"
        ]
      }
    ]
  },
  {
    "id": "tl6",
    "num": 6,
    "topic": "B8-9",
    "topicLabel": "Bài 8 · Tế bào nhân thực",
    "level": "TH",
    "title": "Cấu trúc phù hợp với chức năng của lục lạp",
    "prompt": "Phân tích cấu trúc phù hợp với chức năng của lục lạp.",
    "answerBullets": [
      "Màng bao: Màng ngoài và màng trong không gấp khúc.",
      "Hạt granum: Gồm các túi dẹp thylakoid xếp chồng lên nhau.",
      "Màng thylakoid: Chứa hệ sắc tố hấp thụ ánh sáng, các enzyme và protein tham gia chuỗi truyền electron, tương tự như ở màng trong của ti thể.",
      "Chất nền – stroma: Bao quanh các granum, chứa hệ enzyme tham gia cố định CO₂ trong quang hợp.",
      "Chức năng: Dùng hệ sắc tố hấp thụ năng lượng ánh sáng để tổng hợp chất hữu cơ từ chất vô cơ đơn giản; chuyển năng lượng ánh sáng thành năng lượng hóa học trong chất hữu cơ – quang hợp."
    ],
    "keywords": [
      "Màng bao: không gấp khúc. Thylakoid xếp chồng → granum.",
      "Màng thylakoid → sắc tố, enzyme, protein → hấp thụ ánh sáng, truyền electron.",
      "Stroma → enzyme cố định CO₂. Quang hợp → chất hữu cơ, năng lượng hóa học."
    ],
    "examTip": "Phân biệt màng bao, màng thylakoid và chất nền; gắn mỗi thành phần với chức năng được nêu trong đáp án.",
    "terminologyNote": "Giữ ý so sánh chuỗi truyền electron ở màng thylakoid tương tự màng trong của ti thể.",
    "rubricChecks": [
      {
        "label": "Màng ngoài và màng trong không gấp khúc",
        "terms": [
          "không gấp khúc",
          "màng ngoài",
          "màng trong"
        ]
      },
      {
        "label": "Hạt granum gồm các túi dẹp thylakoid xếp chồng",
        "terms": [
          "granum",
          "thylakoid",
          "xếp chồng"
        ]
      },
      {
        "label": "Màng thylakoid chứa sắc tố, enzyme, protein truyền electron (tương tự màng trong ti thể)",
        "terms": [
          "sắc tố",
          "chuỗi truyền electron",
          "ti thể"
        ]
      },
      {
        "label": "Stroma chứa enzyme cố định CO₂; quang hợp chuyển quang năng thành hóa năng",
        "terms": [
          "stroma",
          "co2",
          "co₂",
          "quang hợp",
          "hóa học"
        ]
      }
    ]
  },
  {
    "id": "tl7",
    "num": 7,
    "topic": "B8-9",
    "topicLabel": "Bài 8 · Màng sinh chất",
    "level": "TH",
    "title": "Tính động của màng và vai trò cholesterol",
    "prompt": "Nêu ý nghĩa tính động của màng sinh chất và phân tích vai trò của cholesterol trong việc ổn định độ linh động của màng.",
    "answerBullets": [
      "a. Ý nghĩa tính động: Giúp các protein chức năng – kênh vận chuyển, thụ thể, enzyme màng – di chuyển đến vị trí cần thiết và thay đổi cấu hình khi hoạt động.",
      "Giúp màng biến dạng linh hoạt để thực hiện xuất bào, nhập bào – thực bào, ẩm bào; mở rộng diện tích màng khi sinh trưởng hoặc khép kín màng khi phân chia tế bào.",
      "b. Vai trò cholesterol: Là bộ đệm điều hòa độ linh động của màng.",
      "Nhiệt độ cao: Hạn chế chuyển động quá mức → màng không quá lỏng/nhão.",
      "Nhiệt độ thấp: Ngăn các đuôi phospholipid xếp quá khít → màng không đông cứng. Nhờ đó, duy trì trạng thái bán lỏng ổn định."
    ],
    "keywords": [
      "Protein: di chuyển – đổi cấu hình.",
      "Màng: xuất–nhập bào – mở rộng – khép kín.",
      "Cholesterol: nóng không quá lỏng – lạnh không đông cứng → ổn định bán lỏng."
    ],
    "examTip": "Viết đủ hai ý a, b; giải thích cholesterol ở cả nhiệt độ cao và thấp.",
    "terminologyNote": "",
    "rubricChecks": [
      {
        "label": "Protein màng di chuyển & thay đổi cấu hình khi hoạt động",
        "terms": [
          "protein",
          "di chuyển",
          "cấu hình"
        ]
      },
      {
        "label": "Màng biến dạng: xuất bào, nhập bào, mở rộng & khép kín khi phân chia",
        "terms": [
          "xuất bào",
          "nhập bào",
          "phân chia",
          "biến dạng"
        ]
      },
      {
        "label": "Cholesterol ở nhiệt độ cao: hạn chế chuyển động, không quá lỏng/nhão",
        "terms": [
          "nhiệt độ cao",
          "quá lỏng",
          "nhão"
        ]
      },
      {
        "label": "Cholesterol ở nhiệt độ thấp: ngăn đuôi phospholipid xếp khít, không đông cứng",
        "terms": [
          "nhiệt độ thấp",
          "xếp",
          "đông cứng",
          "bán lỏng"
        ]
      }
    ]
  },
  {
    "id": "tl8",
    "num": 8,
    "topic": "B10-11",
    "topicLabel": "Bài 10–11 · Trao đổi chất qua màng",
    "level": "VD",
    "title": "Giải thích hiện tượng ngâm mơ với đường",
    "prompt": "Vận dụng kiến thức về vận chuyển các chất qua màng, hãy giải thích các hiện tượng xảy ra khi ngâm quả mơ với đường.",
    "answerBullets": [
      "Dịch ngâm có nồng độ đường cao hơn nồng độ chất tan trong tế bào quả mơ, tạo môi trường ưu trương.",
      "Nước từ trong tế bào quả mơ đi qua màng sinh chất ra ngoài, từ nơi có nồng độ chất tan thấp đến cao.",
      "Mất nước làm thể tích tế bào giảm, khối chất nguyên sinh co lại → quả mơ teo, nhăn. Nước thoát ra hòa vào đường bên ngoài, làm nước trong bình có vị ngọt chua.",
      "Một số nấm men chịu được nồng độ đường cao gây lên men rượu và sinh khí."
    ],
    "keywords": [
      "Đường ngoài cao → ưu trương → nước ra ngoài → tế bào mất nước → mơ teo, nhăn.",
      "Nước thoát ra hòa vào đường → nước ngâm.",
      "Nấm men chịu đường → lên men rượu – sinh khí."
    ],
    "examTip": "Nêu chênh lệch nồng độ, chiều nước di chuyển và hệ quả đối với tế bào; giữ ý nấm men trong đáp án gốc.",
    "terminologyNote": "Giữ đầy đủ ý nấm men chịu nồng độ đường cao gây lên men rượu và sinh khí.",
    "rubricChecks": [
      {
        "label": "Dịch đường bên ngoài nồng độ cao → môi trường ưu trương",
        "terms": [
          "ưu trương",
          "nồng độ đường cao",
          "chất tan"
        ]
      },
      {
        "label": "Nước từ trong tế bào mơ đi qua màng sinh chất ra ngoài",
        "terms": [
          "ra ngoài",
          "màng sinh chất",
          "nồng độ chất tan thấp"
        ]
      },
      {
        "label": "Tế bào mất nước, chất nguyên sinh co lại → quả mơ teo, nhăn; nước có vị ngọt chua",
        "terms": [
          "co lại",
          "teo",
          "nhăn",
          "ngọt chua"
        ]
      },
      {
        "label": "Nấm men chịu nồng độ đường cao lên men rượu và sinh khí",
        "terms": [
          "nấm men",
          "lên men",
          "sinh khí"
        ]
      }
    ]
  },
  {
    "id": "tl9",
    "num": 9,
    "topic": "B10-11",
    "topicLabel": "Bài 10–11 · Trao đổi chất qua màng",
    "level": "VD",
    "title": "Cây héo sau khi bón phân và cách khắc phục",
    "prompt": "Một người nông dân bón phân cho cây trồng, sau một thời gian thấy cây có biểu hiện héo rũ. Hãy giải thích nguyên nhân và đề xuất cách khắc phục.",
    "answerBullets": [
      "a. Giải thích: Có thể người nông dân đã bón quá nhiều phân, làm môi trường đất trở nên ưu trương → cây không hấp thụ được nước → thiếu nước và bị héo.",
      "b. Khắc phục: Tưới nước cho cây để hòa loãng phân trong đất, tạo môi trường nhược trương → cây dễ hấp thụ nước và tươi trở lại."
    ],
    "keywords": [
      "Có thể bón quá nhiều phân → đất ưu trương → không hút được nước → héo.",
      "Tưới nước → hòa loãng phân → nhược trương → hấp thụ nước → tươi lại."
    ],
    "examTip": "Trình bày nguyên nhân và biện pháp kèm giải thích; giữ cách nêu nguyên nhân “có thể” như ngân hàng.",
    "terminologyNote": "Giữ cách nêu nguyên nhân có điều kiện (“Có thể người nông dân đã bón quá nhiều phân...”).",
    "rubricChecks": [
      {
        "label": "Có thể bón quá nhiều phân → đất thành môi trường ưu trương",
        "terms": [
          "có thể",
          "quá nhiều phân",
          "ưu trương"
        ]
      },
      {
        "label": "Cây không hấp thụ được nước → thiếu nước và bị héo",
        "terms": [
          "không hấp thụ",
          "thiếu nước",
          "héo"
        ]
      },
      {
        "label": "Khắc phục: tưới nước hòa loãng phân trong đất → tạo môi trường nhược trương",
        "terms": [
          "tưới nước",
          "hòa loãng",
          "nhược trương"
        ]
      },
      {
        "label": "Cây dễ hấp thụ nước và tươi trở lại",
        "terms": [
          "hấp thụ nước",
          "tươi"
        ]
      }
    ]
  },
  {
    "id": "tl10",
    "num": 10,
    "topic": "B10-11",
    "topicLabel": "Bài 10–11 · Trao đổi chất qua màng",
    "level": "VD",
    "title": "Hậu quả của xâm nhập mặn đối với cây trồng",
    "prompt": "Giải thích hậu quả của hiện tượng xâm nhập mặn đối với cây trồng trên đất nhiễm mặn và khả năng gieo trồng lại trên vùng đất đó.",
    "answerBullets": [
      "Đất nhiễm mặn có nồng độ khoáng cao hơn nồng độ chất tan trong tế bào.",
      "Cây khó, thậm chí không thể hút nước từ đất vào rễ, nên khó tồn tại và phát triển.",
      "Những cây đang sinh trưởng bình thường trên đất bị nhiễm mặn có thể chết hàng loạt.",
      "Không thể tiếp tục gieo trồng những giống cây đó trên đất đã nhiễm mặn nếu không có biện pháp “rửa mặn” để cải tạo đất."
    ],
    "keywords": [
      "Đất nhiễm mặn → nồng độ khoáng cao → rễ khó hút nước → cây có thể chết.",
      "Không rửa mặn, cải tạo đất → không gieo trồng lại được những giống cây đó."
    ],
    "examTip": "Giải thích cả hậu quả cây có thể chết hàng loạt và việc không tiếp tục gieo trồng được những giống cây đó khi chưa cải tạo đất.",
    "terminologyNote": "Giữ cụm “có thể chết hàng loạt” và phạm vi “những giống cây đó”.",
    "rubricChecks": [
      {
        "label": "Đất nhiễm mặn có nồng độ khoáng cao hơn chất tan trong tế bào",
        "terms": [
          "nồng độ khoáng",
          "chất tan",
          "nhiễm mặn"
        ]
      },
      {
        "label": "Rễ cây khó hoặc không thể hút nước → khó tồn tại, phát triển",
        "terms": [
          "khó",
          "hút nước",
          "rễ"
        ]
      },
      {
        "label": "Cây đang sinh trưởng trên đất nhiễm mặn có thể chết hàng loạt",
        "terms": [
          "có thể chết hàng loạt",
          "chết hàng loạt"
        ]
      },
      {
        "label": "Không thể gieo trồng những giống cây đó nếu không “rửa mặn” cải tạo đất",
        "terms": [
          "những giống cây đó",
          "rửa mặn",
          "cải tạo đất"
        ]
      }
    ]
  }
];
