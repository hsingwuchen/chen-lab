const PUBLICATIONS = [
  // Journal Articles (10)
  {
    type: 'journal',
    year: 2026,
    topic: 'immunotherapy',
    role: 'Corresponding Author',
    title: 'BRAF and MEK inhibitor-induced acute necrotizing pancreatitis: A case report and literature review.',
    authors: 'Lin TJ, <strong>Chen HW*</strong>.',
    venue: '<em>J Cancer Res Pract</em>. 2026;13:113–117.',
    doi: '10.4103/ejcrp.eJCRP-D-25-00037'
  },
  {
    type: 'journal',
    year: 2024,
    topic: 'breast',
    role: 'First Author',
    title: 'Interaction of base excision repair gene polymorphism and estrogen-DNA adducts in breast cancer risk among East Asian women.',
    authors: '<strong>Hsing-Wu Chen</strong>, Wen-Hung Kuo, Yen-Shen Lu, I-Chun Chen, Fu-Chang Hu, Ming-Yang Wang, Muhammad Zahid, Eleanor G Rogan, Ann-Lii Cheng, Ching-Hung Lin.',
    venue: '<em>Breast Cancer Res Treat</em>. 2024 Nov;208(2):283-292.',
    doi: ''
  },
  {
    type: 'journal',
    year: 2024,
    topic: 'immunotherapy',
    role: 'First Author',
    title: 'Increased Tuberculosis Reactivation Risk in Patients Receiving Immune Checkpoint Inhibitor-Based Therapy.',
    authors: '<strong>Hsing-Wu Chen</strong>, Yao-Wen Kuo, Chung-Yu Chen, Chin-Hao Chang, Su-Mei Wang, Ying-Chun Chien, Wei-Chen Lu, Jo-Pai Chen, Cheng-Yu Chang, Yu-Feng Wei, Shih-Chieh Chang, Chin-Chung Shu, Jann-Yuan Wang, Wei-Yu Liao, Hao-Chien Wang, Chong-Jen Yu.',
    venue: '<em>The Oncologist</em>. 2024 Apr;29(4):e498-e506.',
    doi: ''
  },
  {
    type: 'journal',
    year: 2024,
    topic: 'sarcoma',
    role: 'Co-Author',
    title: 'Sequential multimodal treatments with chemotherapy and surgery for advanced soft tissue sarcoma may be associated with better survival than chemotherapy.',
    authors: 'Chen CT, <strong>Chen HW</strong>, Lin WH et al.',
    venue: '<em>J Formos Med Assoc</em>. 2024.',
    doi: '10.1016/j.jfma.2024.03.007'
  },
  {
    type: 'journal',
    year: 2024,
    topic: 'gi-other',
    role: 'Corresponding Author',
    title: 'An Anaplastic Lymphoma Kinase-positive Inflammatory Myofibroblastic Tumor with Rapidly Acquired Resistance to First-line Anaplastic Lymphoma Kinase Inhibitor: A Case and Literature Review.',
    authors: 'Wu SC, <strong>Chen HW*</strong>.',
    venue: '<em>J Cancer Res Pract</em>. 2024;11:44-48.',
    doi: '10.4103/ejcrp.eJCRP-D-23-00032'
  },
  {
    type: 'journal',
    year: 2022,
    topic: 'breast',
    role: 'First Author',
    title: 'Revisiting adjuvant hormone therapy in premenopausal women with breast cancer: Escalation and de-escalation.',
    authors: '<strong>Chen HW</strong>, Chen TW.',
    venue: '<em>JCO Oncol Pract</em>. 2022 Mar;18(3):221-223.',
    doi: ''
  },
  {
    type: 'journal',
    year: 2020,
    topic: 'sarcoma',
    role: 'First Author',
    title: 'Genomic-guided precision therapy for soft tissue sarcoma.',
    authors: '<strong>Chen HW</strong>, Chen TW.',
    venue: '<em>ESMO Open</em>. 2020 Mar;5(2):e000626.',
    doi: '10.1136/esmoopen-2019-000626'
  },
  {
    type: 'journal',
    year: 2020,
    topic: 'gi-other',
    role: 'First Author',
    title: 'S-1–Associated Hypertriglyceridemia in a Patient With Pancreatic Adenocarcinoma.',
    authors: '<strong>Chen HW</strong>, Kuo HY, Chen BB, Tien YW, Kuo SH, Yang SH.',
    venue: '<em>JCO Oncol Pract</em>. 2020 Jan;16(1):45–47.',
    doi: '10.1200/JOP.19.00204'
  },
  {
    type: 'journal',
    year: 2019,
    topic: 'gi-other',
    role: 'Co-Author',
    title: 'Weaning outcome of solid cancer patients requiring mechanical ventilation in the intensive care unit.',
    authors: 'Hsiue EH, Lee PL, Chen YH, Wu TH, Cheng CF, Cheng KM, Yang PC, <strong>Chen HW</strong>, Lin PY, Chiang DL, Wu HD, Yang JC, Yu CJ.',
    venue: '<em>J Formos Med Assoc</em>. 2019;118:995-1004.',
    doi: ''
  },
  {
    type: 'journal',
    year: 2019,
    topic: 'gi-other',
    role: 'First Author',
    title: 'Paraneoplastic Systemic Sclerosis in a Patient with Metastatic Thymic Carcinoma.',
    authors: '<strong>Chen HW</strong>, Li KJ, Kuo HY.',
    venue: '<em>J Cancer Res Pract</em>. 2019;6:45-9.',
    doi: ''
  },

  // Conference Presentations and Posters (10)
  {
    type: 'conference',
    year: 2026,
    topic: 'breast',
    role: 'Selected Presentation Award',
    title: 'False Estradiol Elevation During Abemaciclib Therapy: Clinical and Ex Vivo Evidence of Platform-Specific Immunoassay Interference.',
    authors: 'Chang-Yu Chang, <strong>Hsing-Wu Chen</strong>, Ching-Hung Lin, Yen-Shen Lu.',
    venue: 'E-poster C064, Taipei International Breast Cancer Symposium (TIBCS), Taiwan.',
    doi: ''
  },
  {
    type: 'conference',
    year: 2025,
    topic: 'breast',
    role: 'Co-First Author · Oral Selection',
    title: 'Immunogenic Effect of PIK3CA Mutations in Breast Cancer: Implications for Neoantigens, HLA Types, and Immune Microenvironment.',
    authors: '<strong>Hsing-Wu Chen†</strong>, Chia-Lang Hsu†, Jia-Wern Pan, Yuan-Ching Chang, Wen-Hung Kuo, Jih-Hsiang Lee, Sung-Chao Chu, Kuo-Ting Lee, Ming-Yang Wang, Po-Sheng Yang, Ming-Jenn Chen, Dar-Ren Chen, Guo-Shiou Liao, Zhi-Jie Hong, Ming-Shen Dai, Min-Hui Tan, Chieh-Wei Huang, Ming Chao, Suffian Azizan, Jyh-Cherng Yu*, Soo-Hwang Teo*, Ching-Hung Lin*, Yen-Shen Lu.',
    venue: 'Poster selected for oral presentation, Taipei International Breast Cancer Symposium (TIBCS), Taipei, Taiwan.',
    doi: ''
  },
  {
    type: 'conference',
    year: 2023,
    topic: 'gi-other',
    role: 'Co-Author',
    title: 'The smart options of induction therapy for locally advanced betel-nuts related HNSCC in Taiwan.',
    authors: 'Jo-Pai Chen, Wei-Chen Lu, Keng-Man Chiang, <strong>Hsing-Wu Chen</strong>, Huai-Cheng Huang, Chen-Han Chang, Sung-Hsin Kuo.',
    venue: '<em>Journal of Clinical Oncology</em>. 41. e18080-e18080.',
    doi: '10.1200/JCO.2023.41.16_suppl.e18080'
  },
  {
    type: 'conference',
    year: 2022,
    topic: 'immunotherapy',
    role: 'First Author · Poster Award',
    title: 'Latent tuberculosis infection among cancer patients receiving immune checkpoint inhibitors: A multicenter study in Taiwan.',
    authors: '<strong>Hsing-Wu Chen</strong>, Yao-Wen Kuo, Chung-Yu Chen, Chin-Hao Chang, Su-Mei Wang, Ying-Chun Chien, Wei-Chen Lu, Jo-Pai Chen, Cheng-Yu Chang, Yu-Feng Wei, Shih-Chieh Chang, Chin-Chung Shu, Jann-Yuan Wang, Wei-Yu Liao, Hao-Chien Wang, Chong-Jen Yu.',
    venue: 'Oral presentation and poster award, Taiwan Society of Pulmonary and Critical Care Medicine (TSPCCM), Kaohsiung, Taiwan.',
    doi: ''
  },
  {
    type: 'conference',
    year: 2022,
    topic: 'immunotherapy',
    role: 'Co-Author',
    title: 'Multiple combinational strategies of immunotherapy for esophageal squamous cell carcinoma: One institutional experience in Taiwan since 2016.',
    authors: 'Jo-Pai Chen, Wei-Chen Lu, Hsu Wu, Tsui-Mai Kao, Keng-Man Chiang, <strong>Hsing-Wu Chen</strong>, Sung-Hsin Kuo.',
    venue: '<em>Journal of Clinical Oncology</em>. 40. 328-328.',
    doi: '10.1200/JCO.2022.40.4_suppl.328'
  },
  {
    type: 'conference',
    year: 2021,
    topic: 'immunotherapy',
    role: 'Co-Author',
    title: 'Metronomic oral cyclophosphamide & low dose nivolumab for advanced hepatocellular carcinoma (HCC).',
    authors: 'Jo-Pai Chen, Tsui-Mai Kao, Fu-Jen Hsueh, Wei-Chen Lu, Wei Li Ma, Hsu Wu, Keng-Man Chiang, <strong>Hsing-Wu Chen</strong>, Sung-Hsin Kuo.',
    venue: '<em>Journal of Clinical Oncology</em>. 39. e16190-e16190.',
    doi: '10.1200/JCO.2021.39.15_suppl.e16190'
  },
  {
    type: 'conference',
    year: 2019,
    topic: 'sarcoma',
    role: 'Presenter',
    title: 'Treatment patterns and outcomes of elderly patients with metastatic soft tissue sarcomas (mSTS).',
    authors: 'Yu-Ju Kuo, Tom Wei-Wu Chen, <strong>Hsing-Wu Chen*</strong>, Che-Yu Hsu, Wei-Hsin Lin, Pei-Ming Huang, Jen-Chieh Lee, Ho-Min Chen, Kuo-How Huang, Ching-Yao Yang, Chih-Chi Chang, Rong-Sen Yang, Ruey-Long Hong.',
    venue: 'Poster presented at ESMO Asia 2019 Congress, Nov 21–24, Singapore.',
    doi: ''
  },
  {
    type: 'conference',
    year: 2019,
    topic: 'sarcoma',
    role: 'Co-Author',
    title: 'Focal treatments for metastatic soft tissue sarcoma (mSTS) is associated with improved overall survival.',
    authors: 'C.T. Chen, T.W.-W. Chen, <strong>Hsing-Wu Chen</strong>, C.-Y. Hsu, W.-H. Lin, P.-M. Huang, J.-C. Lee, K.-H. Huang, R.-S. Yang, R.-L. Hong, H.-M. Chen, C.Y. Yang, C.-C. Chang.',
    venue: 'Poster presented at ESMO Asia 2019 Congress, Nov 21–24, Singapore.',
    doi: ''
  },
  {
    type: 'conference',
    year: 2014,
    topic: 'gi-other',
    role: 'First Author',
    title: 'The prevalence of microalbuminuria or proteinuria among the diabetic patients: the difference of race, gender and location.',
    authors: '<strong>Hsing-Wu Chen</strong>, Chia-Fen Mu, Chao-Yu Hsu.',
    venue: '19th World Organization of Family Doctors (WONCA) Conference, July 2–5, 2014, Lisbon, Portugal.',
    doi: ''
  },
  {
    type: 'conference',
    year: 2014,
    topic: 'gi-other',
    role: 'First Author',
    title: 'The Progression of Microalbuminuria or Proteinuria in Diabetic Patients.',
    authors: '<strong>Hsing-Wu Chen</strong>, Chia-Fen Mu, Chao-Yu Hsu.',
    venue: 'WONCA Asia Pacific Regional Conference 2014, May 21–24, Kuching, Sarawak, Malaysia.',
    doi: ''
  }
];

let activeType = 'all';
let activeTopic = 'all';
let searchQuery = '';

const pubListEl = document.getElementById('pubList');
const pubCountEl = document.getElementById('pubCount');
const topicFilterEl = document.getElementById('topicFilter');
const pubSearchEl = document.getElementById('pubSearch');

function renderPublications() {
  const filtered = PUBLICATIONS.filter((item) => {
    const matchType = activeType === 'all' || item.type === activeType;
    const matchTopic = activeTopic === 'all' || item.topic === activeTopic;
    const haystack = `${item.title} ${item.authors} ${item.venue} ${item.role}`.toLowerCase();
    const matchSearch = !searchQuery || haystack.includes(searchQuery.toLowerCase());
    return matchType && matchTopic && matchSearch;
  });

  pubCountEl.textContent = `Showing ${filtered.length} of ${PUBLICATIONS.length} records`;

  if (filtered.length === 0) {
    pubListEl.innerHTML = '<div class="pub-item"><p class="pub-authors">No matching publications found. Try clearing your filter or search query.</p></div>';
    return;
  }

  pubListEl.innerHTML = filtered
    .map((item) => {
      const typeLabel = item.type === 'journal' ? 'Journal Article' : 'Conference / Poster';
      const typeClass = item.type === 'journal' ? 'badge-journal' : 'badge-conference';
      const doiHtml = item.doi
        ? `<a href="https://doi.org/${item.doi}" target="_blank" rel="noopener noreferrer">DOI: ${item.doi} &nearr;</a>`
        : '';

      return `
        <article class="pub-item">
          <div class="pub-meta">
            <span class="pub-year">${item.year}</span>
            <span class="pub-badge ${typeClass}">${typeLabel}</span>
            ${item.role ? `<span class="pub-badge badge-role">${item.role}</span>` : ''}
          </div>
          <div class="pub-title">${item.title}</div>
          <div class="pub-authors">${item.authors}</div>
          <div class="pub-venue">${item.venue} ${doiHtml}</div>
        </article>
      `;
    })
    .join('');
}

document.querySelectorAll('.filter-btn').forEach((btn) => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.filter-btn').forEach((b) => b.classList.remove('active'));
    btn.classList.add('active');
    activeType = btn.dataset.type;
    renderPublications();
  });
});

topicFilterEl.addEventListener('change', (e) => {
  activeTopic = e.target.value;
  renderPublications();
});

pubSearchEl.addEventListener('input', (e) => {
  searchQuery = e.target.value.trim();
  renderPublications();
});

renderPublications();

// Mobile nav toggle
const navToggle = document.getElementById('navToggle');
const navLinks = document.getElementById('navLinks');
navToggle.addEventListener('click', () => {
  const isOpen = navLinks.classList.toggle('open');
  navToggle.setAttribute('aria-expanded', String(isOpen));
});

navLinks.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('open');
    navToggle.setAttribute('aria-expanded', 'false');
  });
});

// Copy email button
const copyEmailBtn = document.getElementById('copyEmailBtn');
copyEmailBtn.addEventListener('click', async () => {
  try {
    await navigator.clipboard.writeText('Hsingwuc@gmail.com');
    copyEmailBtn.textContent = 'Copied!';
    setTimeout(() => {
      copyEmailBtn.textContent = 'Copy';
    }, 1800);
  } catch {
    copyEmailBtn.textContent = 'Hsingwuc@gmail.com';
  }
});

// Molecular network canvas in hero
const canvas = document.getElementById('molecularCanvas');
const ctx = canvas.getContext('2d');
let nodes = [];

function resizeCanvas() {
  canvas.width = canvas.offsetWidth;
  canvas.height = canvas.offsetHeight;
  const count = Math.min(44, Math.floor((canvas.width * canvas.height) / 24000));
  nodes = Array.from({ length: count }, () => ({
    x: Math.random() * canvas.width,
    y: Math.random() * canvas.height,
    vx: (Math.random() - 0.5) * 0.4,
    vy: (Math.random() - 0.5) * 0.4,
    r: Math.random() * 2 + 1.2
  }));
}

function drawNetwork() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  for (let i = 0; i < nodes.length; i++) {
    const n = nodes[i];
    n.x += n.vx;
    n.y += n.vy;
    if (n.x < 0 || n.x > canvas.width) n.vx *= -1;
    if (n.y < 0 || n.y > canvas.height) n.vy *= -1;

    ctx.beginPath();
    ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(56, 189, 248, 0.55)';
    ctx.fill();

    for (let j = i + 1; j < nodes.length; j++) {
      const m = nodes[j];
      const dx = n.x - m.x;
      const dy = n.y - m.y;
      const dist = Math.hypot(dx, dy);
      if (dist < 145) {
        ctx.beginPath();
        ctx.moveTo(n.x, n.y);
        ctx.lineTo(m.x, m.y);
        ctx.strokeStyle = `rgba(212, 168, 83, ${(1 - dist / 145) * 0.28})`;
        ctx.lineWidth = 1;
        ctx.stroke();
      }
    }
  }
  requestAnimationFrame(drawNetwork);
}

resizeCanvas();
window.addEventListener('resize', resizeCanvas);
drawNetwork();
