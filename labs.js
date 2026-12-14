// ==========================================================================
// BioLab 10 · Interactive Cell Explorer & 4 Virtual BioLab Simulations
// ==========================================================================

let explorerMode = "prokaryote";
let explorerPartId = "pro_wall";
let explorerMemTemp = 37;

const EXPLORER_DATA = {
  prokaryote: {
    parts: [
      { id: "pro_capsule", label: "Màng ngoài (vỏ nhầy)", title: "Màng ngoài (vỏ nhầy) — Câu 1 Tự luận",
        desc: "Cấu trúc phụ ở một số vi khuẩn. Bảo vệ vi khuẩn khỏi sự tấn công của bạch cầu, chống mất nước và hỗ trợ bám dính vào bề mặt.",
        keywords: "Bảo vệ khỏi bạch cầu · Chống mất nước · Bám dính" },
      { id: "pro_wall", label: "Thành tế bào (10–20 nm)", title: "Thành tế bào vi khuẩn — Câu 2 Tự luận",
        desc: "Nằm ngoài màng sinh chất, dày 10–20 nm; ở đa số vi khuẩn thành phần hóa học chủ yếu là peptidoglycan. Quy định hình dạng, bảo vệ tế bào, giúp tế bào không bị vỡ trong môi trường nhược trương. Gram+: dày, bắt màu tím; Gram−: mỏng, bắt màu đỏ và có lớp màng ngoài.",
        keywords: "10–20 nm · Chủ yếu peptidoglycan · Không vỡ trong nhược trương · Gram+ tím / Gram− đỏ" },
      { id: "pro_membrane", label: "Màng sinh chất", title: "Màng sinh chất",
        desc: "Cấu tạo từ lớp kép phospholipid và protein. Kiểm soát sự trao đổi chất giữa tế bào với môi trường; là nơi diễn ra một số quá trình chuyển hóa năng lượng.",
        keywords: "Phospholipid + Protein · Kiểm soát trao đổi chất" },
      { id: "pro_cyto", label: "Tế bào chất & Ribosome 70S", title: "Tế bào chất & Ribosome 70S — Câu 3 Tự luận",
        desc: "Vùng giữa màng sinh chất và vùng nhân; bào tương dạng keo bán lỏng chứa nước, chất vô cơ, chất hữu cơ, ribosome, hạt dự trữ và vùng nhân — nơi diễn ra nhiều phản ứng sinh hóa. Ribosome không có màng bao bọc (rRNA + protein, loại 70S) tổng hợp protein. Do không có màng nhân, phiên mã và dịch mã diễn ra gần như đồng thời.",
        keywords: "Keo bán lỏng · Ribosome 70S không màng · Phiên mã & dịch mã gần như đồng thời" },
      { id: "pro_nucleoid", label: "Vùng nhân & Plasmid", title: "Vùng nhân & Plasmid",
        desc: "Vùng nhân chứa 1 phân tử DNA xoắn kép dạng vòng, không có màng nhân bao bọc. Một số vi khuẩn có thêm plasmid (DNA vòng nhỏ mang gene bổ sung như gene kháng kháng sinh).",
        keywords: "DNA vòng · Không màng nhân · Plasmid mang gene kháng kháng sinh" }
    ]
  },
  eukaryote: {
    parts: [
      { id: "euk_mito_inner", label: "Màng trong ti thể (Mào)", title: "Ti thể: Màng kép & Mào — Câu 4 Tự luận",
        desc: "Màng ngoài trơn nhẵn; màng trong gấp nếp thành nhiều mào lõm sâu vào chất nền, làm tăng diện tích bề mặt gắn các phức hệ enzyme của chuỗi truyền electron, góp phần nâng cao hiệu suất tổng hợp ATP.",
        keywords: "Màng ngoài trơn · Màng trong gấp nếp thành mào · Tăng diện tích tổng hợp ATP" },
      { id: "euk_mito_space", label: "Khoang ngoài & Chất nền ti thể", title: "Ti thể: Khoang ngoài (H⁺) & Chất nền — Câu 4 Tự luận",
        desc: "Khoang ngoài chứa các ion H⁺ có vai trò trong tổng hợp ATP. Chất nền chứa nhiều enzyme, ribosome, DNA nhỏ dạng vòng, acid hữu cơ… giúp chuỗi phản ứng sinh hóa diễn ra liên tục và giúp ti thể tự nhân đôi, tự tổng hợp protein riêng. Chức năng: phân giải carbohydrate, giải phóng năng lượng và tạo sản phẩm trung gian.",
        keywords: "Khoang ngoài chứa H⁺ · Chất nền tự nhân đôi · Giải phóng năng lượng & sản phẩm trung gian" },
      { id: "euk_chloro_thy", label: "Granum & Màng Thylakoid", title: "Lục lạp: Hạt Granum & Thylakoid — Câu 6 Tự luận",
        desc: "Màng ngoài và màng trong của lục lạp không gấp khúc. Hạt granum gồm các túi dẹp thylakoid xếp chồng lên nhau. Màng thylakoid chứa hệ sắc tố hấp thụ ánh sáng, các enzyme và protein tham gia chuỗi truyền electron, tương tự như ở màng trong của ti thể.",
        keywords: "Màng bao không gấp khúc · Granum = thylakoid xếp chồng · Truyền electron tương tự màng trong ti thể" },
      { id: "euk_chloro_stroma", label: "Chất nền Stroma", title: "Lục lạp: Chất nền Stroma & Quang hợp — Câu 6 Tự luận",
        desc: "Chất nền (stroma) bao quanh các granum, chứa hệ enzyme tham gia cố định CO₂ trong quang hợp. Chức năng chung: hấp thụ năng lượng ánh sáng để tổng hợp chất hữu cơ từ chất vô cơ đơn giản, chuyển quang năng thành hóa năng.",
        keywords: "Stroma chứa enzyme cố định CO₂ · Quang năng → Hóa năng trong chất hữu cơ" }
    ]
  }
};

function setCellExplorer(mode) {
  explorerMode = mode;
  document.querySelectorAll("#cell-explorer-card .seg-btn").forEach(b => {
    b.classList.toggle("active", b.dataset.cell === mode);
  });
  if (mode !== "membrane") {
    explorerPartId = EXPLORER_DATA[mode].parts[0].id;
  }
  renderCellExplorer();
}

function selectExplorerPart(partId) {
  explorerPartId = partId;
  renderCellExplorer();
}

function renderCellExplorer() {
  const stage = document.getElementById("cell-explorer-stage");
  if (!stage) return;

  if (explorerMode === "membrane") {
    const t = explorerMemTemp;
    let status = "Trạng thái bán lỏng ổn định (37°C)";
    let badgeCls = "ok";
    let gap = 16;
    let tilt = 4;
    let msg = "Ở nhiệt độ sinh lí bình thường, lớp kép phospholipid chuyển động linh hoạt vừa phải; các protein kênh, thụ thể, enzyme màng di chuyển và đổi cấu hình thuận lợi.";
    if (t >= 48) {
      status = "Nhiệt độ cao (" + t + "°C) — Cholesterol hãm chuyển động quá mức";
      badgeCls = "warn";
      gap = 22;
      tilt = 14;
      msg = "Ở nhiệt độ cao, cholesterol hạn chế sự chuyển động quá mức của các phân tử phospholipid → giúp màng không trở nên quá lỏng/nhão.";
    } else if (t <= 15) {
      status = "Nhiệt độ thấp (" + t + "°C) — Cholesterol ngăn xếp quá khít";
      badgeCls = "info";
      gap = 12;
      tilt = 1;
      msg = "Ở nhiệt độ thấp, cholesterol chen giữa các đuôi kị nước, ngăn các đuôi phospholipid xếp quá khít → giúp màng không bị đông cứng, duy trì trạng thái bán lỏng ổn định.";
    }

    let lipidHtml = "";
    for (let i = 0; i < 9; i++) {
      const x = 35 + i * (gap * 2.1);
      if (x > 400) break;
      lipidHtml += `
        <g transform="translate(${x},65) rotate(${i % 2 === 0 ? tilt : -tilt})">
          <circle cx="0" cy="0" r="8" fill="#0b6e72" stroke="#084c4f" stroke-width="1.5"/>
          <path d="M-3,8 Q-5,22 -2,34 M3,8 Q5,22 2,34" stroke="#d97706" stroke-width="2.2" fill="none"/>
        </g>
        <g transform="translate(${x},155) rotate(${i % 2 === 0 ? -tilt : tilt})">
          <circle cx="0" cy="0" r="8" fill="#0b6e72" stroke="#084c4f" stroke-width="1.5"/>
          <path d="M-3,-8 Q-5,-22 -2,-34 M3,-8 Q5,-22 2,-34" stroke="#d97706" stroke-width="2.2" fill="none"/>
        </g>`;
      if (i === 2 || i === 6) {
        lipidHtml += `<rect x="${x + 14}" y="76" width="10" height="28" rx="4" fill="#f59e0b" stroke="#92400e" stroke-width="1.3"/>`;
      }
    }

    stage.innerHTML = `
      <div class="hotspot-svg-box">
        <svg viewBox="0 0 430 220" width="100%" style="max-width:460px;">
          <rect x="8" y="8" width="414" height="204" rx="14" fill="var(--surface)" stroke="var(--border)"/>
          <text x="20" y="28" font-size="12" font-weight="700" fill="var(--primary)">Mô hình Khảm động · Màng sinh chất &amp; Cholesterol</text>
          ${lipidHtml}
          <rect x="180" y="50" width="36" height="120" rx="14" fill="#2563eb" opacity="0.88" stroke="#1e3a8a" stroke-width="1.8"/>
          <text x="198" y="114" font-size="10" font-weight="700" fill="#fff" text-anchor="middle">Protein</text>
          <text x="20" y="200" font-size="10.5" fill="var(--muted)">● Đầu ưa nước &nbsp; 〰 Đuôi kị nước &nbsp; ▮ Cholesterol (vàng) &nbsp; ▬ Protein xuyên màng</text>
        </svg>
      </div>
      <div class="hotspot-info-card">
        <h3 style="margin:0 0 6px;font-size:0.98rem;">Câu 7 Tự luận · Tính động &amp; Vai trò Cholesterol</h3>
        <label class="range-label">Điều chỉnh nhiệt độ môi trường: <strong class="mono">${t} °C</strong></label>
        <input type="range" min="0" max="65" value="${t}" oninput="explorerMemTemp=Number(this.value);renderCellExplorer();" />
        <div class="callout ${badgeCls}" style="margin:10px 0;">
          <strong>${status}</strong><br>${msg}
        </div>
        <div class="muted-sm"><strong>Ý nghĩa tính động của màng:</strong> Protein chức năng (kênh, thụ thể, enzyme) di chuyển &amp; đổi cấu hình; màng biến dạng để xuất bào, nhập bào, mở rộng khi sinh trưởng và khép kín khi phân chia tế bào.</div>
      </div>`;
    return;
  }

  const data = EXPLORER_DATA[explorerMode];
  const active = data.parts.find(p => p.id === explorerPartId) || data.parts[0];
  const pillsHtml = data.parts.map(p =>
    `<button class="hotspot-pill ${p.id === active.id ? "active" : ""}" onclick="selectExplorerPart('${p.id}')">${p.label}</button>`
  ).join("");

  let svgHtml = "";
  if (explorerMode === "prokaryote") {
    svgHtml = `
      <svg viewBox="0 0 430 240" width="100%" style="max-width:460px;">
        <g class="hotspot-node ${active.id === "pro_capsule" ? "active" : ""}" onclick="selectExplorerPart('pro_capsule')">
          <rect x="40" y="34" width="320" height="162" rx="81" fill="#d1fae5" stroke="#059669" stroke-width="2.5" stroke-dasharray="6 3"/>
        </g>
        <g class="hotspot-node ${active.id === "pro_wall" ? "active" : ""}" onclick="selectExplorerPart('pro_wall')">
          <rect x="52" y="46" width="296" height="138" rx="69" fill="#fef3c7" stroke="#d97706" stroke-width="3"/>
        </g>
        <g class="hotspot-node ${active.id === "pro_membrane" ? "active" : ""}" onclick="selectExplorerPart('pro_membrane')">
          <rect x="64" y="58" width="272" height="114" rx="57" fill="#e0f2fe" stroke="#0284c7" stroke-width="2.5"/>
        </g>
        <g class="hotspot-node ${active.id === "pro_cyto" ? "active" : ""}" onclick="selectExplorerPart('pro_cyto')">
          <rect x="72" y="66" width="256" height="98" rx="49" fill="#f0fdf4" stroke="none"/>
          <circle cx="115" cy="96" r="5" fill="#0b6e72"/><circle cx="128" cy="138" r="5" fill="#0b6e72"/>
          <circle cx="282" cy="94" r="5" fill="#0b6e72"/><circle cx="295" cy="135" r="5" fill="#0b6e72"/>
        </g>
        <g class="hotspot-node ${active.id === "pro_nucleoid" ? "active" : ""}" onclick="selectExplorerPart('pro_nucleoid')">
          <path d="M165,112 C175,86 218,86 226,112 C234,138 190,145 178,125 C170,112 204,96 215,118" fill="none" stroke="#7c3aed" stroke-width="3.5"/>
          <circle cx="255" cy="126" r="10" fill="none" stroke="#db2777" stroke-width="2.5"/>
        </g>
        <path d="M360,115 Q395,92 415,115 T428,110" fill="none" stroke="#059669" stroke-width="3"/>
        <text x="45" y="218" font-size="11" fill="var(--muted)">Nhấp trực tiếp vào từng lớp hoặc nút chọn để xem cấu tạo &amp; chức năng</text>
      </svg>`;
  } else {
    svgHtml = `
      <svg viewBox="0 0 430 240" width="100%" style="max-width:460px;">
        <g class="hotspot-node ${active.id === "euk_mito_space" ? "active" : ""}" onclick="selectExplorerPart('euk_mito_space')">
          <rect x="20" y="42" width="185" height="130" rx="60" fill="#fee2e2" stroke="#dc2626" stroke-width="2.5"/>
        </g>
        <g class="hotspot-node ${active.id === "euk_mito_inner" ? "active" : ""}" onclick="selectExplorerPart('euk_mito_inner')">
          <path d="M40,107 C40,68 72,62 86,88 C94,104 102,66 116,66 C130,66 132,108 144,108 C156,108 156,66 172,72 C190,80 190,134 172,142 C156,148 156,114 142,114 C128,114 128,148 112,148 C96,148 94,116 82,128 C66,144 40,138 40,107 Z" fill="#fecaca" stroke="#991b1b" stroke-width="2.4"/>
        </g>
        <text x="112" y="28" font-size="12" font-weight="700" fill="#dc2626" text-anchor="middle">Ti thể (Câu 4)</text>
        <g class="hotspot-node ${active.id === "euk_chloro_stroma" ? "active" : ""}" onclick="selectExplorerPart('euk_chloro_stroma')">
          <rect x="225" y="42" width="185" height="130" rx="60" fill="#dcfce7" stroke="#059669" stroke-width="2.5"/>
          <rect x="234" y="51" width="167" height="112" rx="52" fill="#bbf7d0" stroke="#16a34a" stroke-width="1.8"/>
        </g>
        <g class="hotspot-node ${active.id === "euk_chloro_thy" ? "active" : ""}" onclick="selectExplorerPart('euk_chloro_thy')">
          <rect x="262" y="76" width="32" height="10" rx="4" fill="#15803d"/><rect x="262" y="90" width="32" height="10" rx="4" fill="#15803d"/>
          <rect x="262" y="104" width="32" height="10" rx="4" fill="#15803d"/><rect x="262" y="118" width="32" height="10" rx="4" fill="#15803d"/>
          <rect x="336" y="82" width="32" height="10" rx="4" fill="#15803d"/><rect x="336" y="96" width="32" height="10" rx="4" fill="#15803d"/>
          <rect x="336" y="110" width="32" height="10" rx="4" fill="#15803d"/>
          <line x1="294" y1="95" x2="336" y2="101" stroke="#15803d" stroke-width="3"/>
        </g>
        <text x="317" y="28" font-size="12" font-weight="700" fill="#059669" text-anchor="middle">Lục lạp (Câu 6)</text>
        <text x="215" y="205" font-size="11" fill="var(--muted)" text-anchor="middle">Chạm vào Ti thể hoặc Lục lạp để đối chiếu cấu tạo &amp; chức năng</text>
      </svg>`;
  }

  stage.innerHTML = `
    <div class="hotspot-svg-box">${svgHtml}</div>
    <div class="hotspot-info-card">
      <div class="hotspot-pills">${pillsHtml}</div>
      <h3 style="margin:4px 0 8px;font-size:1rem;color:var(--primary);">${active.title}</h3>
      <p style="margin:0 0 10px;font-size:0.89rem;">${active.desc}</p>
      <div class="callout warn" style="font-size:0.82rem;"><strong>Từ khóa ghi điểm:</strong> ${active.keywords}</div>
    </div>`;
}

// ==========================================================================
// LAB SWITCHER
// ==========================================================================
function switchLab(labId) {
  document.querySelectorAll(".lab-tab-btn").forEach(b => b.classList.toggle("active", b.dataset.lab === labId));
  document.querySelectorAll(".lab-pane").forEach(p => p.classList.toggle("active", p.id === labId));
  if (labId === "lab-enzyme") updateEnzymeLab();
  if (labId === "lab-microscope") updateMicroscopeLab();
}

// ==========================================================================
// LAB 1: OSMOSIS, PLASMOLYSIS & PRACTICAL SCENARIOS (CÂU 8, 9, 10)
// ==========================================================================
let osmScenario = "normal";

function applyOsmosisPreset(conc, scenario) {
  osmScenario = scenario;
  const slider = document.getElementById("osm-slider");
  if (slider) slider.value = String(conc);
  updateOsmosisLab();
}

function updateOsmosisLab() {
  const slider = document.getElementById("osm-slider");
  if (!slider) return;
  const conc = Number(slider.value);
  document.getElementById("osm-conc-val").textContent = conc + "%";

  let envType = "Đẳng trương";
  let flux = "Cân bằng (vào = ra)";
  let plantState = "Bình thường";
  let rbcState = "Bình thường (đĩa lõm 2 mặt)";
  let explain = "Nồng độ chất tan bên ngoài cân bằng với trong tế bào. Tốc độ nước đi vào và đi ra qua màng sinh chất xấp xỉ bằng nhau.";
  let badgeCls = "info";
  let vacuoleScale = 1.0;
  let membraneShrink = 0;
  let rbcRx = 34, rbcRy = 20;

  if (conc < 26) {
    envType = "Nhược trương";
    flux = "Nước đi VÀO tế bào";
    plantState = "Trương nước (không vỡ nhờ thành cellulose)";
    rbcState = "Trương phồng → có thể vỡ tan";
    badgeCls = "ok";
    vacuoleScale = 1.18;
    rbcRx = 40; rbcRy = 34;
    explain = "Môi trường nhược trương (nồng độ chất tan ngoài thấp hơn trong tế bào): nước thẩm thấu từ ngoài vào tế bào. Tế bào thực vật trương cứng nhưng không vỡ nhờ thành cellulose; tế bào động vật không có thành nên dễ bị vỡ.";
  } else if (conc > 35) {
    envType = "Ưu trương";
    flux = "Nước đi RA ngoài tế bào";
    plantState = "Co nguyên sinh (màng tách khỏi thành)";
    rbcState = "Co rút, nhăn nheo";
    badgeCls = "warn";
    const severity = (conc - 35) / 60;
    vacuoleScale = Math.max(0.45, 0.95 - severity * 0.5);
    membraneShrink = Math.min(20, Math.round(severity * 20));
    rbcRx = 26; rbcRy = 14;
    explain = "Môi trường ưu trương (nồng độ chất tan ngoài cao hơn trong tế bào): nước từ trong tế bào đi qua màng sinh chất ra ngoài. Thể tích tế bào giảm, chất nguyên sinh co lại (co nguyên sinh).";
  }

  if (osmScenario === "plum" && conc > 50) {
    explain = "<strong>Tình huống Câu 8 (Ngâm mơ với đường):</strong> Dịch đường nồng độ cao tạo môi trường ưu trương → nước từ tế bào quả mơ đi ra ngoài → chất nguyên sinh co lại, quả mơ teo nhăn, nước ngâm có vị ngọt chua; một số nấm men chịu đường cao gây lên men rượu và sinh khí.";
  } else if (osmScenario === "fertilizer" && conc > 50) {
    explain = "<strong>Tình huống Câu 9 (Bón quá nhiều phân):</strong> Có thể người nông dân đã bón quá nhiều phân khiến môi trường đất trở nên ưu trương → cây không hấp thụ được nước → thiếu nước và héo. <em>Khắc phục:</em> Tưới nước hòa loãng phân để tạo môi trường nhược trương (bấm nút Nước tinh khiết để xem cây tươi lại!).";
  } else if (osmScenario === "salinity" && conc > 50) {
    explain = "<strong>Tình huống Câu 10 (Xâm nhập mặn):</strong> Đất nhiễm mặn có nồng độ khoáng cao hơn nồng độ chất tan trong tế bào → rễ cây khó hoặc không thể hút nước → cây đang sinh trưởng có thể chết hàng loạt. Không thể tiếp tục gieo trồng những giống cây đó nếu chưa “rửa mặn” để cải tạo đất.";
  }

  document.getElementById("osm-telemetry").innerHTML = `
    <div class="tele-cell"><small>Môi trường</small><strong>${envType}</strong></div>
    <div class="tele-cell"><small>Chiều nước H₂O</small><strong>${flux}</strong></div>
    <div class="tele-cell"><small>TB Thực vật</small><strong>${plantState.split(" ")[0]} ${plantState.split(" ")[1] || ""}</strong></div>`;

  const explainBox = document.getElementById("osm-explain");
  explainBox.className = "callout " + badgeCls;
  explainBox.innerHTML = explain;

  const px = 42 + membraneShrink;
  const py = 46 + membraneShrink * 0.7;
  const pw = 156 - membraneShrink * 2;
  const ph = 116 - membraneShrink * 1.4;
  const vw = Math.round(78 * vacuoleScale);
  const vh = Math.round(62 * vacuoleScale);

  const arrowIn = conc < 26 ? `<path d="M18,104 L46,104 M40,99 L46,104 L40,109" stroke="#0284c7" stroke-width="3" fill="none"/><path d="M222,104 L194,104 M200,99 L194,104 L200,109" stroke="#0284c7" stroke-width="3" fill="none"/>` : "";
  const arrowOut = conc > 35 ? `<path d="M46,104 L16,104 M22,99 L16,104 L22,109" stroke="#dc2626" stroke-width="3" fill="none"/><path d="M194,104 L224,104 M218,99 L224,104 L218,109" stroke="#dc2626" stroke-width="3" fill="none"/>` : "";

  document.getElementById("osm-visual").innerHTML = `
    <svg viewBox="0 0 440 215" width="100%" style="max-width:480px;">
      <rect x="6" y="6" width="228" height="203" rx="14" fill="var(--surface)" stroke="var(--border)"/>
      <text x="120" y="25" font-size="11.5" font-weight="700" fill="var(--primary)" text-anchor="middle">Tế bào Thực vật (Thành cellulose)</text>
      <rect x="34" y="38" width="172" height="132" rx="18" fill="#fef3c7" stroke="#15803d" stroke-width="5"/>
      <rect x="${px}" y="${py}" width="${pw}" height="${ph}" rx="12" fill="#dcfce7" stroke="#0b6e72" stroke-width="2.4"/>
      <ellipse cx="120" cy="104" rx="${vw/2}" ry="${vh/2}" fill="#bae6fd" stroke="#0284c7" stroke-width="2"/>
      <text x="120" y="108" font-size="10.5" font-weight="700" fill="#0369a1" text-anchor="middle">Không bào</text>
      ${arrowIn}${arrowOut}
      <text x="120" y="192" font-size="10.5" fill="var(--text)" text-anchor="middle">${plantState}</text>

      <rect x="244" y="6" width="190" height="203" rx="14" fill="var(--surface)" stroke="var(--border)"/>
      <text x="339" y="25" font-size="11.5" font-weight="700" fill="#dc2626" text-anchor="middle">Tế bào Động vật (Hồng cầu)</text>
      <ellipse cx="339" cy="105" rx="${rbcRx}" ry="${rbcRy}" fill="#fca5a5" stroke="#b91c1c" stroke-width="2.5" ${conc < 26 ? 'stroke-dasharray="5 3"' : ''}/>
      <ellipse cx="339" cy="105" rx="${Math.max(8, rbcRx*0.42)}" ry="${Math.max(4, rbcRy*0.35)}" fill="#fecaca"/>
      <text x="339" y="192" font-size="10.5" fill="var(--text)" text-anchor="middle">${rbcState}</text>
    </svg>`;
}

// ==========================================================================
// LAB 2: VIRTUAL MICROSCOPE & GRAM STAIN
// ==========================================================================
let scopeSpec = "onion";
let scopeObj = 4;

function setMicroscopeSpec(spec) {
  scopeSpec = spec;
  document.querySelectorAll("#scope-specimen-btns .btn").forEach(b => {
    b.classList.toggle("btn-primary", b.dataset.spec === spec);
  });
  updateMicroscopeLab();
}

function setMicroscopeObj(obj) {
  scopeObj = obj;
  document.querySelectorAll("#scope-obj-btns .seg-btn").forEach(b => {
    b.classList.toggle("active", Number(b.dataset.obj) === obj);
  });
  updateMicroscopeLab();
}

function centerMicroscopeSpecimen() {
  const pan = document.getElementById("scope-pan-x");
  if (pan) pan.value = "0";
  updateMicroscopeLab();
}

function updateMicroscopeLab() {
  const panEl = document.getElementById("scope-pan-x");
  if (!panEl) return;
  const pan = Number(panEl.value);
  document.getElementById("scope-pan-val").textContent = (pan > 0 ? "+" : "") + pan + "%";

  const zoomFactor = scopeObj === 4 ? 1 : scopeObj === 10 ? 1.85 : 3.4;
  const totalMag = 10 * scopeObj;
  const offCenter = Math.abs(pan) > 22 && scopeObj === 40;

  let specLabel = "Biểu bì vảy hành tím (1 lớp tế bào, thành rõ, có nhân)";
  let explain = "";
  if (scopeSpec === "gram") {
    specLabel = "Tiêu bản nhuộm Gram: Cầu khuẩn Gram+ (tím) & Trực khuẩn Gram− (đỏ)";
    explain = "<strong>Nhuộm Gram (Câu 2 Tự luận):</strong> Vi khuẩn Gram dương có thành peptidoglycan dày bắt màu <strong>tím</strong>; vi khuẩn Gram âm có thành mỏng bắt màu <strong>đỏ</strong> và có lớp màng ngoài bao bọc.";
  } else if (scopeSpec === "cheek") {
    specLabel = "Tế bào niêm mạc miệng nhuộm xanh methylene (nhân bắt màu xanh đậm)";
    explain = "<strong>Tế bào động vật (Bài 9):</strong> Không có thành tế bào và lục lạp; hình dạng đa giác/không đều, nhân bắt màu xanh methylene rõ ở trung tâm.";
  } else {
    explain = "<strong>Thao tác chuẩn (Bài 9 · I.7–I.8):</strong> Luôn quan sát toàn tiêu bản ở vật kính <strong>4× / 10×</strong>, tìm vùng <strong>1 lớp tế bào tách rời</strong>, đưa cụm tế bào vào <strong>chính giữa thị trường</strong> rồi mới xoay sang <strong>40×</strong>.";
  }

  if (offCenter) {
    explain = `<span style="color:var(--danger);font-weight:700;">⚠️ Mất mẫu khỏi thị trường 40×!</span> Do ở vật kính nhỏ mẫu đang lệch tâm (${pan}%), khi chuyển sang 40× vùng nhìn thu hẹp nên cụm tế bào lọt ra ngoài. Hãy <strong>quay về 10×</strong> và bấm <strong>“Đưa mẫu vào giữa thị trường”</strong>!`;
  }

  document.getElementById("scope-explain").innerHTML = explain;

  let cellsSvg = "";
  const tx = 130 + pan * 2.2;
  if (scopeSpec === "onion") {
    cellsSvg = `
      <g transform="translate(${tx},130) scale(${zoomFactor}) translate(-130,-130)">
        <rect x="82" y="92" width="46" height="24" rx="4" fill="#f3e8ff" stroke="#7e22ce" stroke-width="1.6"/>
        <circle cx="105" cy="104" r="4.5" fill="#6b21a8"/>
        <rect x="128" y="92" width="46" height="24" rx="4" fill="#f3e8ff" stroke="#7e22ce" stroke-width="1.6"/>
        <circle cx="151" cy="104" r="4.5" fill="#6b21a8"/>
        <rect x="94" y="116" width="46" height="24" rx="4" fill="#e9d5ff" stroke="#7e22ce" stroke-width="1.6"/>
        <circle cx="117" cy="128" r="4.5" fill="#6b21a8"/>
        <rect x="140" y="116" width="46" height="24" rx="4" fill="#e9d5ff" stroke="#7e22ce" stroke-width="1.6"/>
        <circle cx="163" cy="128" r="4.5" fill="#6b21a8"/>
      </g>`;
  } else if (scopeSpec === "gram") {
    cellsSvg = `
      <g transform="translate(${tx},130) scale(${zoomFactor}) translate(-130,-130)">
        <circle cx="105" cy="110" r="6" fill="#7e22ce"/><circle cx="118" cy="114" r="6" fill="#7e22ce"/>
        <circle cx="111" cy="124" r="6" fill="#7e22ce"/>
        <rect x="140" y="108" width="22" height="8" rx="4" fill="#dc2626" transform="rotate(-15 151 112)"/>
        <rect x="135" y="128" width="22" height="8" rx="4" fill="#dc2626" transform="rotate(20 146 132)"/>
      </g>`;
  } else {
    cellsSvg = `
      <g transform="translate(${tx},130) scale(${zoomFactor}) translate(-130,-130)">
        <path d="M100,105 Q120,88 145,102 Q158,125 138,142 Q110,148 98,126 Z" fill="#dbeafe" stroke="#2563eb" stroke-width="1.6"/>
        <circle cx="124" cy="118" r="6.5" fill="#1d4ed8"/>
        <path d="M148,122 Q168,112 182,130 Q176,154 152,150 Z" fill="#dbeafe" stroke="#2563eb" stroke-width="1.6"/>
        <circle cx="164" cy="134" r="5.5" fill="#1d4ed8"/>
      </g>`;
  }

  document.getElementById("scope-visual").innerHTML = `
    <div style="text-align:center;">
      <svg viewBox="0 0 260 260" width="248" height="248">
        <defs><clipPath id="scope-lens"><circle cx="130" cy="130" r="114"/></clipPath></defs>
        <circle cx="130" cy="130" r="122" fill="#0f172a"/>
        <circle cx="130" cy="130" r="114" fill="#f8fafc"/>
        <g clip-path="url(#scope-lens)">
          ${cellsSvg}
          <line x1="130" y1="16" x2="130" y2="244" stroke="#94a3b8" stroke-width="0.7" stroke-dasharray="3 3"/>
          <line x1="16" y1="130" x2="244" y2="130" stroke="#94a3b8" stroke-width="0.7" stroke-dasharray="3 3"/>
        </g>
        <circle cx="130" cy="130" r="114" fill="none" stroke="#334155" stroke-width="3"/>
      </svg>
      <div class="mono muted-sm" style="margin-top:6px;">Độ phóng đại: <strong>${totalMag}×</strong> (Thị kính 10× · Vật kính ${scopeObj}×)</div>
      <div class="muted-sm">${specLabel}</div>
    </div>`;
}

// ==========================================================================
// LAB 3: ENZYME KINETICS CANVAS
// ==========================================================================
let enzType = "amylase";

function setEnzymeType(tp) {
  enzType = tp;
  document.querySelectorAll("#enz-type-btns .seg-btn").forEach(b => {
    b.classList.toggle("active", b.dataset.enz === tp);
  });
  const phEl = document.getElementById("enz-ph");
  if (phEl) phEl.value = tp === "pepsin" ? "2" : tp === "trypsin" ? "8" : "7";
  updateEnzymeLab();
}

function calcEnzymeRate(tp, temp, ph, sub) {
  const optTemp = 37;
  const optPh = tp === "pepsin" ? 2.0 : tp === "trypsin" ? 8.0 : 7.0;
  let tFactor = 0;
  if (temp <= optTemp) tFactor = Math.exp(-Math.pow((temp - optTemp) / 21, 2));
  else if (temp < 68) tFactor = Math.max(0, 1 - Math.pow((temp - optTemp) / 26, 2));
  else tFactor = 0;

  const phSpread = tp === "pepsin" ? 1.5 : 1.9;
  const pFactor = Math.exp(-Math.pow((ph - optPh) / phSpread, 2));
  const sFactor = sub / (sub + 22);
  const raw = tFactor * pFactor * (sFactor / (100 / 122));
  return Math.round(Math.max(0, Math.min(100, raw * 100)));
}

function updateEnzymeLab() {
  const tempEl = document.getElementById("enz-temp");
  if (!tempEl) return;
  const temp = Number(tempEl.value);
  const ph = Number(document.getElementById("enz-ph").value);
  const sub = Number(document.getElementById("enz-sub").value);

  document.getElementById("enz-temp-val").textContent = temp + " °C";
  document.getElementById("enz-ph-val").textContent = ph.toFixed(1);
  document.getElementById("enz-sub-val").textContent = sub + "%";

  const optPh = enzType === "pepsin" ? 2.0 : enzType === "trypsin" ? 8.0 : 7.0;
  const rate = calcEnzymeRate(enzType, temp, ph, sub);
  const denatured = temp >= 65 || Math.abs(ph - optPh) >= 3.8;
  const status = denatured ? "Biến tính (mất TTHĐ)" : rate >= 70 ? "Hoạt động mạnh" : rate >= 30 ? "Trung bình" : "Rất chậm";

  document.getElementById("enz-telemetry").innerHTML = `
    <div class="tele-cell"><small>Hoạt tính tương đối</small><strong>${rate}%</strong></div>
    <div class="tele-cell"><small>pH tối ưu</small><strong>${optPh.toFixed(1)}</strong></div>
    <div class="tele-cell"><small>Trạng thái Enzyme</small><strong>${status}</strong></div>`;

  const exp = document.getElementById("enz-explain");
  if (denatured) {
    exp.className = "callout bad";
    exp.innerHTML = `<strong>Biến tính không thuận nghịch / Mất hoạt tính:</strong> Nhiệt độ quá cao (≥ 65°C) hoặc pH lệch quá xa ngưỡng tối ưu (${optPh.toFixed(1)}) làm phá vỡ cấu trúc không gian của protein enzyme → trung tâm hoạt động biến dạng, không khớp cơ chất.`;
  } else if (temp < 15) {
    exp.className = "callout info";
    exp.innerHTML = `<strong>Nhiệt độ thấp (${temp}°C):</strong> Enzyme bị ức chế tạm thời (chuyển động phân tử chậm) chứ chưa biến tính; khi ấm trở lại enzyme hoạt động bình thường.`;
  } else {
    exp.className = "callout ok";
    exp.innerHTML = `<strong>Điều kiện xúc tác thuận lợi:</strong> Trung tâm hoạt động của enzyme khớp đặc hiệu với cơ chất (E + S ⇌ ES → E + P). Khi tăng cơ chất [S] cao, các trung tâm hoạt động bị bão hòa nên tốc độ tiến tới giới hạn cực đại.`;
  }

  const canvas = document.getElementById("enz-chart-canvas");
  if (canvas) {
    const ctx = canvas.getContext("2d");
    const w = canvas.width, h = canvas.height;
    ctx.clearRect(0, 0, w, h);

    const drawSubPlot = (ox, oy, pw, phBox, title, xMax, curX, fnVal) => {
      ctx.strokeStyle = "#94a3b8";
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.moveTo(ox, oy); ctx.lineTo(ox, oy + phBox); ctx.lineTo(ox + pw, oy + phBox);
      ctx.stroke();

      ctx.fillStyle = "#0b6e72";
      ctx.font = "bold 12px sans-serif";
      ctx.fillText(title, ox + 6, oy - 6);

      ctx.strokeStyle = "#059669";
      ctx.lineWidth = 2.6;
      ctx.beginPath();
      for (let i = 0; i <= 50; i++) {
        const xv = (i / 50) * xMax;
        const yv = fnVal(xv);
        const px = ox + (i / 50) * pw;
        const py = oy + phBox - (yv / 100) * (phBox - 8);
        if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
      }
      ctx.stroke();

      const cx = ox + (curX / xMax) * pw;
      const cy = oy + phBox - (fnVal(curX) / 100) * (phBox - 8);
      ctx.fillStyle = denatured ? "#dc2626" : "#d97706";
      ctx.beginPath();
      ctx.arc(cx, cy, 5.5, 0, Math.PI * 2);
      ctx.fill();
    };

    drawSubPlot(24, 30, 215, 200, "Đường cong Nhiệt độ (0–85°C)", 85, temp, x => calcEnzymeRate(enzType, x, ph, sub));
    drawSubPlot(278, 30, 215, 200, "Đường cong pH (1–12)", 12, ph, x => calcEnzymeRate(enzType, temp, x, sub));
  }

  document.getElementById("enz-model-svg").innerHTML = `
    <svg viewBox="0 0 420 76" width="100%" style="max-width:440px;">
      <path d="M30,14 L104,14 L104,62 L30,62 L30,44 L${denatured ? "62,50" : "54,38"} L30,32 Z" fill="${denatured ? "#fecaca" : "#ccfbf1"}" stroke="${denatured ? "#dc2626" : "#0b6e72"}" stroke-width="2"/>
      <text x="68" y="42" font-size="11" font-weight="700" fill="${denatured ? "#991b1b" : "#0b6e72"}" text-anchor="middle">${denatured ? "E (Biến dạng)" : "Enzyme (E)"}</text>
      <polygon points="130,26 164,26 176,38 164,50 130,50" fill="#fde68a" stroke="#d97706" stroke-width="2"/>
      <text x="150" y="42" font-size="10.5" font-weight="700" fill="#92400e" text-anchor="middle">S</text>
      <text x="200" y="42" font-size="16" font-weight="700" fill="var(--muted)">→</text>
      <rect x="225" y="18" width="175" height="40" rx="10" fill="var(--surface)" stroke="var(--border)"/>
      <text x="312" y="42" font-size="11.5" font-weight="700" fill="${denatured ? "#dc2626" : "#059669"}" text-anchor="middle">
        ${denatured ? "Không tạo được phức hợp ES" : "Phức hợp ES → Giải phóng sản phẩm P"}
      </text>
    </svg>`;
}

// ==========================================================================
// LAB 4: DNA FINGERPRINT & NUTRITION CALCULATOR
// ==========================================================================
let dnaPicked = null;
const DNA_CASE = {
  loci: [
    { name: "Locus A", mom: [12, 16], child: [12, 18], f1: [14, 18], f2: [15, 18], f3: [12, 16] },
    { name: "Locus B", mom: [20, 24], child: [24, 28], f1: [22, 26], f2: [20, 28], f3: [24, 28] },
    { name: "Locus C", mom: [31, 35], child: [35, 39], f1: [33, 39], f2: [35, 39], f3: [31, 37] }
  ],
  answer: 2
};

function pickDnaFather(idx) {
  dnaPicked = idx;
  renderDnaLab();
}

function renderDnaLab() {
  const el = document.getElementById("dna-lab-stage");
  if (!el) return;
  const rows = DNA_CASE.loci.map(l => `
    <tr>
      <td><strong>${l.name}</strong></td>
      <td class="mono">${l.mom.join(" / ")}</td>
      <td class="mono"><strong>${l.child.join(" / ")}</strong></td>
      <td class="mono">${l.f1.join(" / ")}</td>
      <td class="mono">${l.f2.join(" / ")}</td>
      <td class="mono">${l.f3.join(" / ")}</td>
    </tr>`).join("");

  let feedback = `<div class="callout info" style="margin-top:10px;">Chọn 1 trong 3 ứng viên Cha bên dưới để kiểm tra tính khớp tại <strong>cả 3 locus</strong>.</div>`;
  if (dnaPicked !== null) {
    if (dnaPicked === 2) {
      feedback = `<div class="callout ok" style="margin-top:10px;"><strong>Chính xác! Ứng viên Cha 2</strong> mang đủ cả 3 allele bắt buộc từ cha: Locus A (18), Locus B (28), Locus C (39).</div>`;
    } else if (dnaPicked === 1) {
      feedback = `<div class="callout bad" style="margin-top:10px;"><strong>Chưa khớp (Cha 1 bị loại):</strong> Khớp ở Locus A (18) và C (39) nhưng ở Locus B thiếu allele bắt buộc <strong>28</strong>!</div>`;
    } else {
      feedback = `<div class="callout bad" style="margin-top:10px;"><strong>Chưa khớp (Cha 3 bị loại):</strong> Ở Locus A thiếu allele <strong>18</strong> và ở Locus C thiếu allele <strong>39</strong>.</div>`;
    }
  }

  el.innerHTML = `
    <div class="table-wrap">
      <table>
        <thead><tr><th>Vị trí</th><th>Mẹ</th><th>Con</th><th>Cha 1</th><th>Cha 2</th><th>Cha 3</th></tr></thead>
        <tbody>${rows}</tbody>
      </table>
    </div>
    <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:10px;">
      <button class="btn btn-sm ${dnaPicked===1?"btn-primary":""}" onclick="pickDnaFather(1)">Chọn Cha 1</button>
      <button class="btn btn-sm ${dnaPicked===2?"btn-primary":""}" onclick="pickDnaFather(2)">Chọn Cha 2</button>
      <button class="btn btn-sm ${dnaPicked===3?"btn-primary":""}" onclick="pickDnaFather(3)">Chọn Cha 3</button>
    </div>
    ${feedback}`;
}

const FOOD_ITEMS = [
  { id: "rice", name: "Cơm trắng", carb: 28, prot: 2.7, fat: 0.3, unit: 100 },
  { id: "chicken", name: "Ức gà hấp", carb: 0, prot: 23, fat: 2.5, unit: 100 },
  { id: "egg", name: "Trứng luộc", carb: 1.1, prot: 12.6, fat: 10.6, unit: 100 },
  { id: "oil", name: "Dầu lạc", carb: 0, prot: 0, fat: 100, unit: 10 }
];
const foodGrams = { rice: 150, chicken: 80, egg: 50, oil: 5 };

function updateFoodGram(id, val) {
  foodGrams[id] = Number(val);
  renderNutritionLab();
}

function renderNutritionLab() {
  const el = document.getElementById("nutrition-lab-stage");
  if (!el) return;
  let totC = 0, totP = 0, totF = 0;
  const sliders = FOOD_ITEMS.map(f => {
    const g = foodGrams[f.id];
    totC += (g / 100) * f.carb;
    totP += (g / 100) * f.prot;
    totF += (g / 100) * f.fat;
    return `
      <div style="margin-bottom:8px;">
        <div class="range-label" style="display:flex;justify-content:space-between;">
          <span>${f.name}</span><strong class="mono">${g} g</strong>
        </div>
        <input type="range" min="0" max="${f.id === "oil" ? 25 : 300}" step="${f.id === "oil" ? 5 : 10}" value="${g}" oninput="updateFoodGram('${f.id}', this.value)" />
      </div>`;
  }).join("");

  const ok = totP >= 18 && totF <= 10;
  el.innerHTML = `
    ${sliders}
    <div class="telemetry-box">
      <div class="tele-cell"><small>Carbohydrate</small><strong>${totC.toFixed(1)} g</strong></div>
      <div class="tele-cell"><small>Protein (≥ 18g)</small><strong style="color:${totP>=18?"var(--emerald)":"var(--danger)"}">${totP.toFixed(1)} g</strong></div>
      <div class="tele-cell"><small>Lipid (≤ 10g)</small><strong style="color:${totF<=10?"var(--emerald)":"var(--danger)"}">${totF.toFixed(1)} g</strong></div>
    </div>
    <div class="callout ${ok ? "ok" : "warn"}">
      ${ok ? "<strong>Đạt chuẩn khẩu phần!</strong> Đủ protein tạo hình/enzyme và kiểm soát tốt lượng lipid." : "<strong>Chưa đạt mục tiêu:</strong> Hãy điều chỉnh tăng nguồn đạm ít béo (ức gà) hoặc giảm dầu lạc/trứng để Protein ≥ 18g và Lipid ≤ 10g."}
    </div>`;
}
