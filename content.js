// 사이트의 글과 이미지는 모두 이 파일에서 고칩니다.
//
// - 따옴표 " " 안의 내용만 바꿔 주세요. 줄 끝의 쉼표(,)는 지우지 마세요.
// - 사이트에 보이는 글은 영어로 적습니다.
// - 이미지는 images 안의 알맞은 폴더에 넣고 "images/archive/01.jpg" 처럼 적습니다.
//   비워 두면("") 빈칸이 나옵니다.
// - PDF는 files 폴더에 넣고 "files/resume.pdf" 처럼 적습니다. 비워 두면 링크가 숨겨집니다.
// - 항목을 늘리려면 { ... }, 한 묶음을 복사해서 바로 아래에 붙여 넣습니다.

const site = {
  // 모든 페이지 맨 아래에 나옵니다. 공개해도 되는 것만 적어 주세요.
  contact: {
    email: "",
    instagram: "", // @ 없이 아이디만
  },

  // Home: 첫 화면 아래의 큰 이미지와, 각 페이지로 가는 칸의 이미지
  home: {
    image: "",
    collection: "",
    brandAnalysis: "",
    archive: "",
    profile: "",
  },

  // Collection: 졸업작품
  collection: {
    title: "Collection title",
    info: "Graduation collection, Year",
    concept: "Describe the concept here: where the idea started, and what you wanted the clothes to say.",
    looks: [
      { image: "", name: "Look 1", text: "Fabric and key details." },
      { image: "", name: "Look 2", text: "Fabric and key details." },
      { image: "", name: "Look 3", text: "Fabric and key details." },
      { image: "", name: "Look 4", text: "Fabric and key details." },
      { image: "", name: "Look 5", text: "Fabric and key details." },
      { image: "", name: "Look 6", text: "Fabric and key details." },
    ],
  },

  // Process: 만드는 과정. images 안에 쉼표로 이미지를 더 넣을 수 있습니다.
  process: [
    { title: "Research", text: "What you looked at, and what you took from it.", images: ["", ""] },
    { title: "Sketch", text: "How the silhouette developed.", images: ["", ""] },
    { title: "Fabric", text: "Which fabrics you tested, and why you chose these.", images: ["", ""] },
    { title: "Pattern", text: "How you solved the construction.", images: ["", ""] },
    { title: "Fitting", text: "What changed after the first toile.", images: ["", ""] },
    { title: "Final", text: "The finished garment.", images: ["", ""] },
  ],

  // Lookbook: 옆으로 넘겨 보는 화보
  lookbook: [
    { image: "", name: "Look 1" },
    { image: "", name: "Look 2" },
    { image: "", name: "Look 3" },
    { image: "", name: "Look 4" },
    { image: "", name: "Look 5" },
    { image: "", name: "Look 6" },
  ],

  // Brand Analysis: pages에는 분석 파일의 주요 장표를 이미지로 넣습니다.
  brands: [
    {
      name: "Brand name 1",
      info: "Year",
      summary: "Sum up your analysis in two or three sentences.",
      points: ["Key finding one", "Key finding two", "Key finding three"],
      pages: ["", "", "", ""],
      pdf: "",
    },
    {
      name: "Brand name 2",
      info: "Year",
      summary: "Sum up your analysis in two or three sentences.",
      points: ["Key finding one", "Key finding two", "Key finding three"],
      pages: ["", "", "", ""],
      pdf: "",
    },
  ],

  // Archive: 직접 만들지 않은 이미지는 credit에 출처를 꼭 적어 주세요.
  archive: [
    { image: "", name: "Image title 1", credit: "" },
    { image: "", name: "Image title 2", credit: "" },
    { image: "", name: "Image title 3", credit: "" },
    { image: "", name: "Image title 4", credit: "" },
    { image: "", name: "Image title 5", credit: "" },
    { image: "", name: "Image title 6", credit: "" },
    { image: "", name: "Image title 7", credit: "" },
    { image: "", name: "Image title 8", credit: "" },
    { image: "", name: "Image title 9", credit: "" },
  ],

  // Profile: 전화번호, 집 주소, 생년월일은 적지 않는 것이 안전합니다.
  profile: {
    image: "",
    intro: "Write your introduction here. Two or three sentences on what you design and what matters to you will do.",
    resume: "",
    sections: [
      { title: "Education", items: [{ when: "Year", what: "Fashion Design", where: "University name" }] },
      { title: "Experience", items: [{ when: "Year", what: "Role", where: "Company name" }] },
      { title: "Awards", items: [{ when: "Year", what: "Award name", where: "Organiser" }] },
      { title: "Skills", items: [{ when: "Software", what: "List the programs you use", where: "" }, { when: "Making", what: "List your making skills", where: "" }] },
    ],
  },
};
