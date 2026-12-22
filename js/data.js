/* ==========================================================================
   MDL 홈페이지 내용 파일  —  평소 업데이트는 이 파일 하나만 고치면 됩니다.
   --------------------------------------------------------------------------
   찾아가기 (Ctrl+F 로 번호를 검색하세요)
     [1] 최종 수정일
     [2] 소식        NEWS
     [3] 논문        PUBS
     [4] 구성원      PI 제외 (교수님 소개는 index.html 의 [구성원] 부분)
     [5] 장비        FACILITIES
     [6] 방문 분석   GA_ID

   고칠 때 규칙
     - 글자는 작은따옴표나 큰따옴표로 감싸고, 항목 끝에는 쉼표(,)를 붙입니다.
     - 따옴표 안에 같은 따옴표를 쓰려면 앞에 \ 를 붙입니다.  예) "He said \"hi\""
     - 사진은 img 폴더에 올린 뒤 파일 이름만 적습니다. 대소문자까지 같아야 합니다.
     - 첨자는 이렇게 적습니다.  아래: Mg_3Bi_2, Al_{0.5}  위: Fe^{3+}, cm^{-1}
     - 화면이 비어 보이면 대개 쉼표나 따옴표가 빠진 것입니다.
     - 이 파일을 직접 고쳐도 화면은 바로 바뀝니다. 다만 AI 와 검색엔진이 읽는 글(index.html 의 auto 구역)은
       수정용 페이지(edit.html)에서 저장한 파일을 올려야 함께 갱신됩니다.
   ========================================================================== */


/* ==========================================================================
   [1] 최종 수정일  —  내용을 고칠 때마다 함께 바꿔 주세요. 모든 페이지 맨 아래에 표시됩니다.
   ========================================================================== */
window.SITE_UPDATED = "December 23, 2026";


/* ==========================================================================
   [2] 소식   (바꿀 때: 새 소식이 있을 때마다)
   --------------------------------------------------------------------------
   새 소식은 해당 달의 맨 위에 넣습니다. 새 달이면 달 묶음을 맨 위에 추가합니다.

   복사해서 쓰는 양식 (달 묶음):
     { month: "January 2027", items: [
       { text: "소식 내용", photos: ["2027-01-beamtime-1.jpg", "2027-01-beamtime-2.jpg"] },
       { text: "사진이 없는 소식", photos: [] },
     ]},

   home: "사진.jpg" 를 붙이면 홈 화면 "Latest news" 에 그 사진으로 나옵니다.
   위에서부터 3개만 나오므로, 새 소식에 붙이면 오래된 것은 자동으로 빠집니다.
   ========================================================================== */
window.NEWS = [

  /* ---------- November 2026 ---------- */
  { month: "November 2026", items: [
    { text: "Our group successfully carried out its first overseas synchrotron experiment at the 18-ID beamline of NSLS-II, Brookhaven National Laboratory!",
      photos: ["news-0.jpg", "news-1.jpg", "news-2.jpg", "news-3.jpg", "news-4.jpg", "news-5.jpg"], home: "news-5.jpg" },
    { text: "Ahyeon joined the Microstructure Design Laboratory as undergraduate researcher. Welcome!",
      photos: [] },
    { text: "Happy birthday to Prof. Insung Han! Thank you for your guidance and support.",
      photos: ["news-6.jpg"] },
  ]},

  /* ---------- October 2026 ---------- */
  { month: "October 2026", items: [
    { text: "Our new graduate student, Anthony, has successfully completed his first synchrotron experiment.",
      photos: ["news-8.jpg"], home: "news-8.jpg" },
    { text: "We attended the Fall Annual Conference of the Korean Institute of Metals and Materials.",
      photos: [] },
    { text: "Members of the MDL lab presented their research across various sessions at the conference.",
      photos: ["news-9.jpg", "news-10.jpg", "news-11.jpg", "news-12.jpg", "news-13.jpg", "news-14.jpg", "news-15.jpg"], home: "news-14.jpg" },
  ]},

  /* ---------- September 2026 ---------- */
  { month: "September 2026", items: [
    { text: "Anthony joined the Microstructure Design Laboratory as graduate student. Welcome!",
      photos: [] },
  ]},

  /* ---------- August 2026 ---------- */
  { month: "August 2026", items: [
    { text: "We have been selected for the third beamtime of 2026 at the Pohang Accelerator Laboratory (PAL) and will conduct synchrotron experiments across October and November 2026.",
      photos: ["news-16.jpg"] },
    { text: "We have relocated our laboratory to Rooms 402 and 403 in Engineering Building 3. Please feel free to visit us anytime if you have any questions!",
      photos: ["news-17.jpg"] },
  ]},

  /* ---------- July 2026 ---------- */
  { month: "July 2026", items: [
    { text: "Woobin, Woosol, and Wonjun attended the summer school held at the Pohang Accelerator Laboratory.",
      photos: ["news-18.jpg", "news-19.jpg"] },
  ]},

  /* ---------- June 2026 ---------- */
  { month: "June 2026", items: [
    { text: "We wrapped up the semester with a team dinner, welcoming Anthony who will join us as a graduate student next semester. Welcome, Anthony!",
      photos: ["news-20.jpg"] },
    { text: "Minhyeok joined the Microstructure Design Laboratory as undergraduate researcher. Welcome!",
      photos: [] },
  ]},

  /* ---------- May 2026 ---------- */
  { month: "May 2026", items: [
    { text: "Wonjun received the Best Oral Award at the Spring Meeting of the Korean Institute of Metals and Materials!",
      photos: ["news-22.jpg"] },
    { text: "On Teacher's Day, MDL members expressed their appreciation and gratitude to Prof. Insung Han!",
      photos: ["news-23.jpg"] },
    { text: "Dohyeon joined the Microstructure Design Laboratory as undergraduate researcher. Welcome!",
      photos: [] },
    { text: "Our lab successfully carried out a 4-day synchrotron beamtime at the Pohang Accelerator Laboratory.",
      photos: ["news-24.jpg", "news-25.jpg"] },
  ]},

  /* ---------- April 2026 ---------- */
  { month: "April 2026", items: [
    { text: "We have been selected for the second beamtime of 2026 at the Pohang Accelerator Laboratory (PAL) and will conduct synchrotron experiments across May, June and July 2026.",
      photos: [] },
    { text: "Our member Wonjun participated in the orientation of the Accelerator Application Support Project at PLS-II.",
      photos: ["news-26.jpg", "news-27.jpg"] },
    { text: "Our research group successfully conducted its first experiment at the 7C beamline (nano-imaging beamline) of PLS-II.",
      photos: ["news-28.jpg"] },
    { text: "We attended the Spring Annual Conference of the Korean Institute of Metals and Materials.",
      photos: [] },
    { text: "Members of the MDL lab presented their research across various sessions at the conference.",
      photos: ["news-29.jpg", "news-30.jpg", "news-31.jpg", "news-32.jpg", "news-33.jpg", "news-34.jpg", "news-35.jpg"] },
  ]},

  /* ---------- March 2026 ---------- */
  { month: "March 2026", items: [
    { text: "Our member Minhyuk held a small saxophone recital for us!",
      photos: ["news-36.jpg"] },
    { text: "Our lab member, Woobin, has been selected for the department scholarship! Congratulations!",
      photos: ["news-37.jpg", "news-38.jpg"] },
    { text: "Our lab has been selected for the Hyundai Motor Group Future Technology Research Program(현대자동차그룹 미래기술공모과제)! Research activities will commence in April. Congratulations!",
      photos: ["news-39.jpg"] },
    { text: "Our lab has been selected for the Accelerator Application Support Project(방사광가속기활용지원사업)! Congratulations!",
      photos: ["news-40.jpg"] },
    { text: "Jaeik joined the Microstructure Design Laboratory as undergraduate researcher. Welcome!",
      photos: [] },
    { text: "We went on a picnic at the beginning of the semester.",
      photos: ["news-41.jpg", "news-42.jpg"] },
  ]},

  /* ---------- February 2026 ---------- */
  { month: "February 2026", items: [
    { text: "Woobin, our undergraduate student member, has graduated with a bachelor’s degree. Congratulations!",
      photos: ["news-43.jpg", "news-44.jpg"] },
  ]},

  /* ---------- January 2026 ---------- */
  { month: "January 2026", items: [
    { text: "We have been selected for the first beamtime of 2026 at the Pohang Accelerator Laboratory (PAL) and will conduct synchrotron experiments across March and April 2026.",
      photos: ["news-45.jpg"] },
    { text: "Minhyuk and Woosol joined the Microstructure Design Laboratory as undergraduate researcher. Welcome!",
      photos: [] },
  ]},

  /* ---------- December 2025 ---------- */
  { month: "December 2025", items: [
    { text: "Prof. Insung Han gave a presentation, and Wonjun gave a poster presentation at the Daegu–Gyeongbuk Regional Conference of The Korean Institute of Metals and Materials.",
      photos: [] },
    { text: "We visited the Daegyeong Technology Application Division of KITECH and toured facilities equipped with metal 3D printers using DED and Powder Bed Fusion technologies.",
      photos: ["news-46.jpg", "news-47.jpg"] },
    { text: "We enjoyed a team lunch with everyone from the lab.",
      photos: ["news-48.jpg"] },
    { text: "Wonjun received the Best Poster Award at the Daegu–Gyeongbuk Regional Conference of the Korean Institute of Metals and Materials.",
      photos: ["news-49.jpg", "news-50.jpg"] },
  ]},

  /* ---------- November 2025 ---------- */
  { month: "November 2025", items: [
    { text: "We successfully conducted our first synchrotron experiment at the Pohang Accelerator Laboratory.",
      photos: ["news-51.jpg", "news-52.jpg"] },
    { text: "Prof. Insung Han gave a presentation at the X-ray Imaging Symposium of the Korean Society of Microscopy.",
      photos: [] },
    { text: "We have been selected for the 15 shifts (5 days) at the National Synchrotron Light Source II and will conduct synchrotron experiments in 2026.",
      photos: [] },
    { text: "We celebrated his birthday by expressing our appreciation to Prof. Insung Han.",
      photos: ["news-53.jpg"] },
  ]},

  /* ---------- October 2025 ---------- */
  { month: "October 2025", items: [
    { text: "We attended the Fall Annual Conference of the Korean Institute of Metals and Materials.",
      photos: [] },
    { text: "Prof. Insung Han delivered a presentation in the Aluminium Session at the conference.",
      photos: ["news-54.jpg", "news-55.jpg"] },
  ]},

  /* ---------- September 2025 ---------- */
  { month: "September 2025", items: [
    { text: "We have relocated our laboratory to Rooms 411 and 419 in Engineering Building 3. Please feel free to visit us anytime if you have any questions!",
      photos: ["news-56.jpg", "news-57.jpg"] },
    { text: "Namjune joined the Microstructure Design Laboratory as undergraduate researcher. Welcome!",
      photos: [] },
  ]},

  /* ---------- August 2025 ---------- */
  { month: "August 2025", items: [
    { text: "Younga and Minwoo joined the Microstructure Design Laboratory as undergraduate researchers. Welcome!",
      photos: [] },
    { text: "Donghwan and Wonjun attended the Korea Particle Accelerator School, held at the Pohang Accelerator Laboratory.",
      photos: ["news-58.jpg", "news-59.jpg", "news-60.jpg", "news-61.jpg"] },
    { text: "Wonjun, our undergraduate student member, has graduated with a bachelor’s degree. Congratulations!",
      photos: ["news-62.jpg", "news-63.jpg"] },
    { text: "We went on picnic before the start of the semester.",
      photos: ["news-64.jpg", "news-65.jpg", "news-66.jpg"] },
  ]},

  /* ---------- July 2025 ---------- */
  { month: "July 2025", items: [
    { text: "We have been selected for the 3rd beamtime at the Pohang Accelerator Laboratory and will conduct synchrotron experiments in November 2025.",
      photos: ["news-67.jpg"] },
  ]},

  /* ---------- June 2025 ---------- */
  { month: "June 2025", items: [
    { text: "We visited Kyonghwah Girls' High School to introduce Materials Science and Metallurgical Engineering and conduct a bismuth crystal growth experiment.",
      photos: ["news-68.jpg", "news-69.jpg"] },
    { text: "We enjoyed a team dinner with everyone from the lab.",
      photos: ["news-70.jpg"] },
  ]},

  /* ---------- May 2025 ---------- */
  { month: "May 2025", items: [
    { text: "Donghwan and Seongheon joined the Microstructure Design Laboratory as undergraduate researchers. Welcome!",
      photos: [] },
    { text: "We celebrated Teacher's Day by expressing our appreciation to Prof. Insung Han.",
      photos: ["news-71.jpg", "news-72.jpg", "news-73.jpg"] },
    { text: "We had the opportunity to revisit the Pohang Accelerator Laboratory and explore the synchrotron facilities, including the 9D beamline.",
      photos: ["news-74.jpg", "news-75.jpg"] },
    { text: "Prof. Insung Han gave a presentation at the Spring Conference of the Korean Society of Heat Treatment.",
      photos: [] },
  ]},

  /* ---------- April 2025 ---------- */
  { month: "April 2025", items: [
    { text: "We visited the Pohang Accelerator Laboratory and explored the synchrotron facilities.",
      photos: ["news-76.jpg", "news-77.jpg"] },
  ]},

  /* ---------- March 2025 ---------- */
  { month: "March 2025", items: [
    { text: "Prof. Insung Han joined the Department of Materials Science and Metallurgical Engineering at Kyungpook National University (KNU).",
      photos: [] },
    { text: "Woobin and Wonjun joined the Microstructure Design Laboratory as undergraduate researchers. Welcome!",
      photos: [] },
  ]},
];


/* ==========================================================================
   [3] 논문   (바꿀 때: 투고, 게재 확정, 권호 확정)
   --------------------------------------------------------------------------
   새 논문은 같은 year 묶음의 맨 위에 넣습니다. 화면 순서는 이 파일의 순서와 같습니다.

   year 에 쓰는 값:  "Under review" (심사 중)  →  "In press" (게재 확정)  →  "2026" (출판 연도)
     상태가 바뀌면 year 를 고치고, 항목을 그 묶음 위치로 옮긴 뒤 link 를 넣습니다.

   복사해서 쓰는 양식:
     { year: "2027",
       title: "논문 제목",
       authors: "W. Cho, and I. Han",
       journal: "Acta Materialia, 300, 120000",
       link: "https://doi.org/..." },

   아래 BOLD_AUTHORS 에 적은 이름은 저자 목록에서 자동으로 굵게 표시됩니다. 연구실 사람이 늘면 추가하세요.
   링크가 없으면 link: "" 로 둡니다.
   홈 화면의 대표 논문 4편은 index.html 의 [홈 6] 부분에서 바꿉니다.
   ========================================================================== */
window.BOLD_AUTHORS = ["I. Han", "W. Cho", "Y. Youn"];

window.PUBS = [

  /* ---------- Under review ---------- */
  { year: "Under review",
    title: "Bi-content-dependent evolution of Mg_3Bi_2 particles and its effect on microstructure and tensile properties of high-speed-extruded Mg-Bi-Al alloys",
    authors: "G. W. An, T. H. H. Nguyen, W. Cho, I. Han, J. H. Ha, H. Yu, and S. H. Park",
    journal: "Journal of Materials Research and Technology",
    link: "" },
  { year: "Under review",
    title: "Machine-Learning-Assisted Morphology Mapping of CTAB-Directed Mesoporous Silica with Liquid-Phase TEM Insights into Growth",
    authors: "H. Xiong, S. Yu, X. Zhang, W. Yin, X. Wu, S. Cheng, J. Xiang, J. Duan, H. Xiang, J. Ren, I. Han, M. Gu, J. Kim, N. Cheng, B. Ge, D. Tang, Q. Zhang, and X. Song",
    journal: "Small Methods",
    link: "" },
  { year: "Under review",
    title: "Pore topology-guided strain accommodation in silicon anodes revealed by quantitative visualization of lithiation dynamics",
    authors: "Y. Tang, X. Wu, X. Zhang, L. Qin, D. Yang, X. Hui, S. Cheng, H. Xiang, J. Ren, Z. Sun, J. Pan, S. Ju, I. Han, Y. Seong, J. Kim, C. Zhang, Q. Zhang, and X. Song",
    journal: "ACS Nano",
    link: "" },

  /* ---------- In press ---------- */
  { year: "In press",
    title: "Energy-dependent corrosion transition of NiCr_20 in molten salts revealed by in situ X-ray nanotomography",
    authors: "I. Han, R. G. Deokar, A. R. Ballesteros, R. Gakhar, G. P. Horne, X. Xiao, and S. K. Gill",
    journal: "npj Materials Degradation, accepted",
    link: "" },
  { year: "In press",
    title: "Three-Dimensional Imaging and Quantitative Microstructural Analysis of Functional 2D Membranes",
    authors: "J. Xiang, X. Zhang, M. Guan, J. Ren, L. Zhang, Y. Tang, A. Sumboja, W. Ping, J. Kim, I. Han, S. Yu, X. Feng, W. Yin, H. Xiang, and X. Song",
    journal: "Nanoscale, in press",
    link: "https://pubs.rsc.org/nr/article/doi/10.1039/d6nr03330j/1388343/Three-dimensional-pore-heterogeneity-in-functional" },

  /* ---------- 2027 ---------- */
  { year: "2027",
    title: "Ga-Based Liquid Metals for Adaptive Battery Anodes: Dynamic Structural Recovery and Interfacial Regulation",
    authors: "J. Ren, X. Wu, Q. Wang, J. Zhang, Q. Wu, P. Li, Y. Gui, C. Luo, J. Xiang, J. Kim, I. Han, and X. Song",
    journal: "Materials Today Energy, 63, 102461",
    link: "https://www.sciencedirect.com/science/article/pii/S2468606926002741" },

  /* ---------- 2026 ---------- */
  { year: "2026",
    title: "Surface-associated shrinkage porosity in Fe-containing Al-Cu alloys revealed by in situ synchrotron X-ray tomography",
    authors: "W. Cho, W. Cho, P. Schevchenko, Y. Youn, R. Jin, X. Song, E. Liotti, P. S. Grant, and I. Han",
    journal: "Journal of Alloys and Compounds, 1087, 192282",
    link: "https://www.sciencedirect.com/science/article/pii/S0925838826063528" },
  { year: "2026",
    title: "Bypassing Lattice Registry: A Non-epitaxial Paradigm for Constructing Hierarchical Heteroarchitectures",
    authors: "H. Xiong, M. Li, X. Zhang, D. Yang, X. Wu, S. Cheng, J. Xiang, Y. Fu, H. Xiang, J. Ren, Y. Wang, B. Ge, C. Song, I. Han, Y. Seong, J. Kim, Z. Ou, Q. Zhang, and X. Song",
    journal: "ACS Nano, 20, 24671-24684",
    link: "https://pubs.acs.org/ancac3/article/doi/10.1021/acsnano.6c05813/5405027/Bypassing-Lattice-Registry-A-Nonepitaxial-Paradigm" },
  { year: "2026",
    title: "Thermal Cycling-Driven Microstructural Changes of Eutectic Al–Si Phase Change Materials in SS304 Containers Revealed by Multi-Modal Imaging",
    authors: "I. Han, J. S. Mangum, Y. Zhao, A. Michelson, A. Pattammattel, B. Layne, and S. K. Gill",
    journal: "Materials & Design, 267, 116325",
    link: "https://www.sciencedirect.com/science/article/pii/S0264127526008981?via%3Dihub" },
  { year: "2026",
    title: "Mechanistic transition of stainless steel 304L corrosion in MgCl_2 phase change material across short and long-term thermal cycling",
    authors: "D. Dhakal, S. Pennell, M. Van Winkle, K. Pokharel, Y. Zhao, E. M. Resendiz, I. Han, J. Mangum, A. Kiss, K. Rippy, K. Jungjohann, J. Vidal, and S. K. Gill",
    journal: "Corrosion Science, 269, 113958",
    link: "https://www.sciencedirect.com/science/article/pii/S0010938X26003677" },
  { year: "2026",
    title: "X-ray imaging of solid-state sintering and laser powder bed fusion: A review of process monitoring and defect evolution",
    authors: "W. Cho, W. Cho, S. Park, D. Son, and I. Han",
    journal: "Journal of Powder Materials, 33, 145-158",
    link: "https://powdermat.org/journal/view.php?number=1753" },
  { year: "2026",
    title: "Unveiling metastable intermediates of block copolymer self-assembly in colloids via graphene liquid cell imaging",
    authors: "H. Xiong, J. Xiang, X. Zhang, S. Cheng, Y. Zhang, J. Wang, J. Duan, W. Yin, T. Xu, H. Xiang, I. Han, J. Kim, and X. Song",
    journal: "Journal of Colloid and Interface Science, 720, 140675",
    link: "https://www.sciencedirect.com/science/article/pii/S0021979726008520" },
  { year: "2026",
    title: "Unlocking Anode-Free Battery Performance: AI-Enhanced Electron Microscopy for Deciphering Layered Cathode Interfaces",
    authors: "X. Wu, J. Ren. X. Zhang, F. Baskoro, H. Xiong, Y. Tang, J. Xiang, J. Kim, N. Cheng, B. Ge, A. Sumboja, W. Jiunn, J. Pan, Z. Sun, J. Gu, I. Han, Q. Zhang, Y. Yao, Q. Zhang, S. Ning, X. Song",
    journal: "Energy Storage Materials, 88, 105111",
    link: "https://www.sciencedirect.com/science/article/pii/S2405829726002448?dgcid=coauthor" },
  { year: "2026",
    title: "Exploring iodide-mediated corrosion in NiCr_20 alloys",
    authors: "I. Han, A. R. Ballesteros, K. Kisslinger, and S. K. Gill",
    journal: "Journal of Nuclear Materials, 622, 156402",
    link: "https://www.sciencedirect.com/science/article/pii/S0022311525007950" },

  /* ---------- 2025 ---------- */
  { year: "2025",
    title: "Defect-free growth of decagonal quasicrystals around obstacles",
    authors: "K. L. Wang, I. Han, D. Fijan, A. J. Shahani, and S. C. Glotzer",
    journal: "Physical Review Letters, 135, 166203",
    link: "http://journals.aps.org/prl/abstract/10.1103/bsbs-rryl",
    featured: [["Physics", "https://physics.aps.org/articles/v18/171"], ["Physics Today", "https://physicstoday.aip.org/news/a-quasicrystal-engulfs-obstacles-to-grow-without-defects#ref3"]] },

  /* ---------- 2024 ---------- */
  { year: "2024",
    title: "Revealing hot tear formation dynamics in Al-Cu alloys with X-ray radiography",
    authors: "I. Han, S. Feng, F. Wilde, P.S. Grant, and E. Liotti",
    journal: "Acta Materialia, 262, 119421",
    link: "https://www.sciencedirect.com/science/article/pii/S1359645423007516" },

  /* ---------- 2023 ---------- */
  { year: "2023",
    title: "The mechanism of Al_13Fe_4 formation and growth on Al_3Ti during solidification revealed by electron backscattered diffraction and in situ synchrotron X-ray radiography",
    authors: "S. Feng, Z. Lin, W. Du, I. Han, A. Lui, X. Zhou, P. R. Shearing. P. S. Grant, and E. Liotti",
    journal: "Materials & Design, 232, 112110",
    link: "https://www.sciencedirect.com/science/article/pii/S0264127523005257" },
  { year: "2023",
    title: "Tracking the evolution of hot tears in Aluminium alloys using high-speed X-ray imaging",
    authors: "I. Han, S. Feng, A. Lui, F. Wilde, P.S. Grant, and E. Liotti",
    journal: "IOP conference series: Materials Science and Engineering, 1281, 012065",
    link: "https://iopscience.iop.org/article/10.1088/1757-899X/1281/1/012065/meta" },

  /* ---------- 2022 ---------- */
  { year: "2022",
    title: "Investigating metal solidification with X-ray imaging",
    authors: "S. Feng, I. Han, A. Lui, R. Vincent, G. Ring, P. S. Grant, and E. Liotti",
    journal: "Metals, 12, 1-19",
    link: "https://www.mdpi.com/2075-4701/12/3/395" },

  /* ---------- 2021 ---------- */
  { year: "2021",
    title: "Formation of a single quasicrystal upon collision of multiple grains",
    authors: "I. Han, K.L. Wang, A.T. Cadotte, X. Xiao, Z. Xi, H. Parsamehr, S.C. Glotzer, and A.J. Shahani",
    journal: "Nature Communications, 12, 5790",
    link: "https://www.nature.com/articles/s41467-021-26070-9" },

  /* ---------- 2020 ---------- */
  { year: "2020",
    title: "Dynamic observation of dendritic quasicrystal growth via laser-induced solid-state transformation",
    authors: "I. Han, J.T. Mckeown, L. Tang, C-Z. Wang, H. Parsamehr, Z. Xi, Y-R. Lu, M.J. Kramer, and A.J. Shahani",
    journal: "Physical Review Letters, 125, 195503",
    link: "https://journals.aps.org/prl/abstract/10.1103/PhysRevLett.125.195503" },
  { year: "2020",
    title: "Versatile compact heater design for in situ nano-tomography by transmission X-ray microscopy",
    authors: "S. Antonelli, A. Ronne, I. Han, M. Ge, B.H. Layne, A.J. Shahani, K. Iwamatsu, J.F. Wiegart, S.L. Hulbert, W-K. Lee, Y.K. Chen-Wiegart, and X. Xiao",
    journal: "Journal of Synchrotron Radiation, 27, 746-752",
    link: "https://doi.org/10.1107/S1600577520004567" },

  /* ---------- 2019 ---------- */
  { year: "2019",
    title: "Thermal spray coating of Al-Cu-Fe quasicrystals: dynamic observations and surface properties",
    authors: "H. Parsamehr, T-S. Chen, D-S. Wang, M-S. Leu, I. Han, Z.Xi, A-P. Tsai, A.J. Shahani, and C-H. Lai",
    journal: "Materialia, 8, 100432",
    link: "https://www.sciencedirect.com/science/article/pii/S2589152919302285" },
  { year: "2019",
    title: "A side-by-side comparison of the solidification dynamics of quasicrystalline and approximant phases in the Al-Co-Ni system",
    authors: "I. Han, X. Xiao, H. Sun, and A.J. Shahani",
    journal: "Acta Crystallographica, A75, 281-296",
    link: "https://journals.iucr.org/a/issues/2019/02/00/gv5001/index.html" },

  /* ---------- 2018 ---------- */
  { year: "2018",
    title: "Accessing ternary magnetic chalcogenides with solvothermal synthesis: KFeS_2 and KFe_2S_3",
    authors: "I. Han, Z. Jiang, C. dela Cruz, H. Zhang, H. Sheng, A. Bhutani, D.J. Miller, and D.P. Shoemaker",
    journal: "Journal of Solid State Chemistry, 260, 1-6",
    link: "https://www.sciencedirect.com/science/article/pii/S0022459618300100" },
  { year: "2018",
    title: "On the kinetic and equilibrium shapes of icosahedral Al_71Pd_19Mn_10 quasicrystals",
    authors: "N. Senabulya, X. Xiao, I. Han, and A.J. Shahani",
    journal: "Scripta Materialia, 146, 218-221",
    link: "https://www.sciencedirect.com/science/article/pii/S1359646217306966" },

  /* ---------- 2017 ---------- */
  { year: "2017",
    title: "Probing the growth and melting pathways of a decagonal quasicrystal in real-time",
    authors: "I. Han, X. Xiao, and A.J. Shahani",
    journal: "Scientific Reports, 7, 17407",
    link: "https://www.nature.com/articles/s41598-017-17821-0" },

  /* ---------- 2014 ---------- */
  { year: "2014",
    title: "Polyol synthesis of silver nanostructures: Inducing the growth of nanowires by a heat-up process",
    authors: "G-H. Lim, S. Lee, I. Han, S. Bok, J. Lee, J. Nam, J. Cho, and B. Lim",
    journal: "Chemical Physics Letters, 602, 10-15",
    link: "https://www.sciencedirect.com/science/article/pii/S0009261414002814" },

  /* ---------- 2013 ---------- */
  { year: "2013",
    title: "Aqueous-phase synthesis of silver nanoplates: Enhancing lateral growth via a heat-up process",
    authors: "G-H. Lim, I. Han, T. Yu, and B. Lim",
    journal: "Chemical Physics Letters, 568-569, 135-139",
    link: "https://www.sciencedirect.com/science/article/pii/S0009261413003692" },
];


/* ==========================================================================
   [4] 구성원   (바꿀 때: 학기 시작과 끝, 입학·졸업·진학)
   --------------------------------------------------------------------------
   학부생이 대학원에 진학하면 항목을 UNDERGRADUATES 에서 GRADUATES 로 옮기고 role 을 바꿉니다.
   졸업하거나 연구실을 떠나면 항목을 지우고 ALUMNI 에 한 줄을 추가합니다.
   학부생 role 의 학년(Third year 등)은 매년 3월에 확인해 주세요.
   사진은 얼굴이 가운데 오는 정사각형에 가까운 사진이 좋습니다 (가로 600px 이상).

   복사해서 쓰는 양식:
     { photo: "member-gildong.jpg", name: "Gildong Hong (홍길동)", role: "Master’s student",
       text: "소개 글", email: "gildong@knu.ac.kr" },
   ========================================================================== */
window.GRADUATES = [
  { photo: "member-1.jpg", name: "Makachi Nchekwube", role: "Ph.D. student",
    text: "Anthony is a Ph.D. student in Materials Science and Metallurgical Engineering at Kyungpook National University. His research focuses on leveraging in-situ X-ray characterization to uncover the fundamental mechanisms governing microstructural evolution during processing. He likes night and early morning jogging.",
    email: "makachi@knu.ac.kr" },
  { photo: "member-2.jpg", name: "Wonjun Cho (조원준)", role: "Master’s student",
    text: "Wonjun is a master’s student in Materials Science and Metallurgical Engineering at Kyungpook National University. His research focuses on investigating solidification mechanisms through in situ solidification experiments and quantitative analysis of 2D and 3D microstructure images. In his free time, he enjoys playing games and going to karaoke with friends.",
    email: "wonjun@knu.ac.kr" },
  { photo: "member-3.jpg", name: "Woobin Cho (조우빈)", role: "Master’s student",
    text: "Woobin is a master’s student in Materials Science and Metallurgical Engineering at Kyungpook National University. He is particularly interested in developing material characterization methods through image analysis. He aims to become an expert in data-driven materials research.",
    email: "binjin@knu.ac.kr" },
  { photo: "member-4.jpg", name: "Woosol Choi (최우솔)", role: "Integrated B.S.–M.S. program, fourth year",
    text: "Woosol is a fourth-year student in the Integrated B.S.–M.S. Program in Materials Science and Metallurgical Engineering at Kyungpook National University. He aspires to learn how to leverage in situ X-ray analysis to uncover the hidden mechanisms of microstructural evolution.",
    email: "thf6401@knu.ac.kr" },
];

window.UNDERGRADUATES = [
  { photo: "member-5.jpg", name: "Jaeik Jung (정재익)", role: "Third year",
    text: "Jaeik is a third-year undergraduate student majoring in Materials Science and Metallurgical Engineering at Kyungpook National University. He is interested in controlling microstructural properties and improving performance through process condition control and data analysis. In his free time, he enjoys watching variety shows and going to karaoke.",
    email: "jaeik1109@knu.ac.kr" },
  { photo: "member-6.jpg", name: "Minhyuk Lim (임민혁)", role: "Fourth year",
    text: "Minhyuk is a fourth-year undergraduate student majoring in Nano & Advanced Materials Science and Engineering at Kyungpook National University. His research focuses on linking microstructure to material properties using explainable statistical models.",
    email: "preudpreed@knu.ac.kr" },
  { photo: "member-7.jpg", name: "Minhyeok Lim (임민혁)", role: "Third year",
    text: "Minhyeok is a third-year undergraduate student majoring in Materials Science and Metallurgical Engineering at Kyungpook National University. He is interested in designing and developing high-performance materials for practical applications through experiments and data analysis. In his free time, he enjoys watching baseball or walking with his dog.",
    email: "mh812836@knu.ac.kr" },
  { photo: "member-8.jpg", name: "Dohyeon Park (박도현)", role: "Third year",
    text: "Dohyeon is a third-year undergraduate student majoring in Materials Science and Metallurgical Engineering at Kyungpook National University. He is interested in understanding and analyzing the mechanisms that govern microstructural evolution. In his free time, he enjoys watching horror movies or playing table tennis.",
    email: "pdh1787@knu.ac.kr" },
  { photo: "member-9.jpg", name: "Ahyeon Kwon (권아현)", role: "Third year",
    text: "Ahyeon is a third-year undergraduate student majoring in Materials Science and Metallurgical Engineering at Kyungpook National University. She is interested in understanding how heat treatment and processing conditions influence the microstructural evolution and mechanical properties of metallic materials. In her free time, she enjoys watching TV dramas.",
    email: "gah2523@knu.ac.kr" },
  { photo: "member-11.jpg", name: "Nakyeong Kim (김나경)", role: "Third year",
    text: "Nakyeong is a third-year undergraduate student majoring in Materials Science and Metallurgical Engineering at Kyungpook National University. She is interested in metallic materials for nuclear energy and how extreme conditions, such as high temperature and irradiation, affect their microstructure and properties. She hopes to gain hands-on research experience in developing reliable nuclear materials. In her free time, she enjoys watching TV dramas and playing volleyball.",
    email: "nakyee@knu.ac.kr" },
  { photo: "member-10.jpg", name: "Hobanwoo (호반우)", role: "",
    text: "",
    email: "" },
];

window.ALUMNI = [
  "Young-A Youn, Undergraduate Researcher",
  "Donghwan Son, Undergraduate Researcher",
];


/* ==========================================================================
   [5] 장비   (바꿀 때: 장비를 들이거나 처분할 때)
   --------------------------------------------------------------------------
   복사해서 쓰는 양식:
     { photo: "fac-sem.jpg", name: "장비 이름", text: "한두 문장 설명" },
   ========================================================================== */
window.FACILITIES_EXPERIMENTAL = [
  { photo: "fac-6.jpg", name: "Box furnace",
    text: "For heating materials under controlled conditions: two high-temperature units for processes above 1200 °C and one general-purpose unit for routine heat treatments." },
  { photo: "fac-7.jpg", name: "Tube furnace",
    text: "Operates under vacuum or inert gas, suppressing the unwanted reactions that occur when specimens are exposed to air at high temperatures." },
  { photo: "fac-11.jpg", name: "Muffle furnace",
    text: "Heat treatment in air at up to 1100 °C with a controlled heating rate. Lab Companion MF2 series." },
  { photo: "fac-12.jpg", name: "Drying oven",
    text: "Holds a set temperature for a set time to dry specimens and labware. SungChan." },
  { photo: "fac-8.jpg", name: "Grinding and polishing machine",
    text: "For shaping specimens through grinding and for achieving a mirror finish." },
  { photo: "fac-9.jpg", name: "Abrasive cutter",
    text: "High-speed cutting of relatively large metal specimens." },
  { photo: "fac-10.jpg", name: "Low speed precision cutter",
    text: "Accurate, slow-speed cutting of relatively small metal specimens." },
  { photo: "fac-5.jpg", name: "Ultrasonic cleaner",
    text: "High-frequency sound waves in a liquid remove contaminants from small parts." },
  { photo: "fac-14.jpg", name: "Analytical balance",
    text: "Weighs small samples to 0.1 mg inside a glass draft shield. Hansung HS-S series." },
  { photo: "fac-13.jpg", name: "Precision balance",
    text: "Weighs larger quantities to 0.01 g. Hansung HS-AA series." },
  { photo: "fac-15.jpg", name: "Centrifuge",
    text: "Separates particles from liquids at up to 3,600 rpm, with room for six 15 mL tubes. Hanil HA-12." },
];

window.FACILITIES_COMPUTATIONAL = [
  { photo: "fac-4.jpg", name: "Personal workstation",
    text: "One for every graduate student: at least an Intel Core i9-14900, 64 GB DDR5, NVIDIA GeForce RTX 5060 and 2 TB SSD. All students also receive a 5 TB external drive." },
  { photo: "fac-0.jpg", name: "Thermo-Calc with TCAL10",
    text: "Thermodynamic phase predictions and a wide range of property calculations, with the dedicated aluminum alloy database." },
  { photo: "fac-2.jpg", name: "MATLAB",
    text: "Used in our lab primarily for image analysis." },
  { photo: "fac-3.jpg", name: "Python",
    text: "Used in our lab primarily for image processing and data analysis." },
];


/* ==========================================================================
   [6] 방문 분석   (구글 애널리틱스 측정 ID. 비워 두면 기록하지 않습니다)
   --------------------------------------------------------------------------
   analytics.google.com > 관리 > 데이터 스트림 에 있는 "G-" 로 시작하는 값을 넣습니다.
   무엇이 기록되는지는 js/stats.js 맨 위에 적혀 있습니다.
   ========================================================================== */
window.GA_ID = "G-WNXVJF8F6T";
