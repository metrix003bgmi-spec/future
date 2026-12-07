// Add this to lib/data.ts
export const menuCategories = [
  {
    title: "Luxury Homes",
    links: [
      { name: "Sofas", href: "/sofas" },
      { name: "Beds", href: "/beds" },
      { name: "Sideboards", href: "/sideboards" },
      { name: "Coffee Tables", href: "/coffee-tables" },
      { name: "Dining Table Sets", href: "/dining-table-sets" } // Your new link
    ]
  },
  {
    title: "Events",
    links: [
      { name: "Seating", href: "/seating" },
      { name: "Decor", href: "/decor" },
      { name: "Tables", href: "/tables" },
    ]
  },
  {
    title: "Offices",
    links: [
      { name: "Desks", href: "/desks" },
      { name: "Office Chairs", href: "/office-chairs" },
      { name: "Storage", href: "/storage" },
    ]
  },
  {
    title: "Hotels",
    links: [
      { name: "Lobby", href: "/lobby" },
      { name: "Suites", href: "/suites" },
      { name: "Outdoor", href: "/outdoor" },
    ]
  },
  {
    title: "Institutes",
    links: [
      { name: "Classroom", href: "/classroom" },
      { name: "Library", href: "/library" },
      { name: "Auditorium", href: "/auditorium" },
    ]
  }
];

// ... keep your existing catalogData and productsDB below this








// 1. Database for the Category Listing Pages (e.g., /sofas)
export const catalogData = {
  sofas: [
    {
      id: "bubble",
      name: "Bubble",
      designer: "Sacha Lakic",
      imgPrimary: "/Catalogue Images/Sofa Sets/ci.jpg",
      imgSecondary: "/Secondary/002.jpg",
      link: "/product/bubble",
      style: "Luxury"
    },
    {
      id: "mah-jong",
      name: "Mah Jong",
      designer: "Hans Hopfer",
      imgPrimary: "/Catalogue Images/Sofa Sets/ci2.jpg",
      imgSecondary: "/Secondary/003.jpg",
      link: "/product/mah-jong",
      style: "Modern",
      subStyle: "Premium"
    },
    {
      id: "meridian",
      name: "Meridian",
      designer: "Hans Hopfer",
      imgPrimary: "/Catalogue Images/Sofa Sets/ci3.jpg",
      imgSecondary: "/Secondary/001.jpg",
      link: "/product/meridian",
      style: "Modern",
      subStyle: "Premium"
    },
    {
      id: "verio",
      name: "Verio",
      designer: "Sacha Lakic",
      imgPrimary: "/Catalogue Images/Sofa Sets/ci4.jpg",
      imgSecondary: "/Secondary/005.jpg",
      link: "/product/verio"
    },
    {
      id: "milano",
      name: "Milano",
      designer: "Hans Hopfer",
      imgPrimary: "/Catalogue Images/Sofa Sets/ci5.jpg",
      imgSecondary: "/Secondary/004.jpg",
      link: "/product/milano"
    },
    {
      id: "onsa",
      name: "Onsa",
      designer: "Hans Hopfer",
      imgPrimary: "/Catalogue Images/Sofa Sets/ci6.jpg",
      imgSecondary: "/Secondary/006.jpg",
      link: "/product/onsa"
    },
    {
      id: "encore",
      name: "Encore",
      designer: "Hans Hopfer",
      imgPrimary: "/Catalogue Images/Sofa Sets/ci7.jpg",
      imgSecondary: "/Secondary/007.jpg",
      link: "/product/encore"
    },
    {
      id: "muave",
      name: "Muave",
      designer: "Hans Hopfer",
      imgPrimary: "/Secondary/ddd.jpg",
      imgSecondary: "/Secondary/010.jpg",
      link: "/product/muave"
    },
    {
      id: "deluxe",
      name: "Deluxe",
      designer: "Hans Hopfer",
      imgPrimary: "/Catalogue Images/Sofa Sets/30.jpg",
      imgSecondary: "/Secondary/012.jpg",
      link: "/product/deluxe"
    },
    {
      id: "coze",
      name: "Coze",
      designer: "Hans Hopfer",
      imgPrimary: "/Secondary/013.jpg",
      imgSecondary: "/Secondary/015.jpg",
      link: "/product/coze"
    },
    {
      id: "trops",
      name: "Trops",
      designer: "Hans Hopfer",
      imgPrimary: "/Catalogue Images/Sofa Sets/ci8.jpg",
      imgSecondary: "/Secondary/016.jpg",
      link: "/product/trops"
    },
    {
      id: "sun",
      name: "Sun",
      designer: "Hans Hopfer",
      imgPrimary: "/Catalogue Images/Sofa Sets/110.jpg",
      imgSecondary: "/Secondary/018.jpg",
      link: "/product/sun"
    },
    {
      id: "plain",
      name: "Plain",
      designer: "Hans Hopfer",
      imgPrimary: "/Catalogue Images/Sofa Sets/88.jpg",
      imgSecondary: "/Secondary/020.jpg",
      link: "/product/plain"
    },
    {
      id: "cobalt",
      name: "Cobalt",
      designer: "Hans Hopfer",
      imgPrimary: "/Catalogue Images/Sofa Sets/137.jpg",
      imgSecondary: "/Secondary/022.jpg",
      link: "/product/cobalt"
    },
    {
      id: "matte",
      name: "Matte",
      designer: "Hans Hopfer",
      imgPrimary: "/Catalogue Images/Sofa Sets/89.jpg",
      imgSecondary: "/Secondary/026.jpg",
      link: "/product/matte"
    },
    {
      id: "nature",
      name: "Nature",
      designer: "Hans Hopfer",
      imgPrimary: "/Secondary/029.jpg",
      imgSecondary: "/Secondary/031.jpg",
      link: "/product/nature"
    },
    {
      id: "avant",
      name: "Avant",
      designer: "Hans Hopfer",
      imgPrimary: "/Secondary/032.jpg",
      imgSecondary: "/Secondary/034.jpg",
      link: "/product/avant"
    },
    {
      id: "sky",
      name: "Sky",
      designer: "Hans Hopfer",
      imgPrimary: "/Secondary/035.jpg",
      imgSecondary: "/Secondary/036.jpg",
      link: "/product/sky"
    },
    {
      id: "retro",
      name: "Retro",
      designer: "Hans Hopfer",
      imgPrimary: "/Secondary/037.jpg",
      imgSecondary: "/Secondary/038.jpg",
      link: "/product/retro"
    },
    {
      id: "vip",
      name: "Vip",
      designer: "Hans Hopfer",
      imgPrimary: "/Secondary/039.jpg",
      imgSecondary: "/Secondary/041.jpg",
      link: "/product/vip"
    },
    {
      id: "foam",
      name: "Foam",
      designer: "Hans Hopfer",
      imgPrimary: "/Secondary/043.jpg",
      imgSecondary: "/Secondary/045.jpg",
      link: "/product/foam"
    },
    {
      id: "famy",
      name: "Famy",
      designer: "Sacha Lakic",
      imgPrimary: "/Secondary/047.jpg",
      imgSecondary: "/Secondary/049.jpg",
      link: "/product/famy"
    },
    {
      id: "cloud",
      name: "Cloud",
      designer: "Hans Hopfer",
      imgPrimary: "/Secondary/050.jpg",
      imgSecondary: "/Secondary/052.jpg",
      link: "/product/cloud"
    },
    {
      id: "casu",
      name: "Casu",
      designer: "Hans Hopfer",
      imgPrimary: "/Secondary/054.jpg",
      imgSecondary: "/Secondary/056.jpg",
      link: "/product/casu"
    },
    {
      id: "sway",
      name: "Sway",
      designer: "Hans Hopfer",
      imgPrimary: "/Secondary/058.jpg",
      imgSecondary: "/Secondary/060.jpg",
      link: "/product/sway"
    },
    {
      id: "peace",
      name: "Peace",
      designer: "Hans Hopfer",
      imgPrimary: "/Secondary/062.jpg",
      imgSecondary: "/Secondary/064.jpg",
      link: "/product/peace"
    },
    {
      id: "comba",
      name: "Comba",
      designer: "Hans Hopfer",
      imgPrimary: "/Secondary/066.jpg",
      imgSecondary: "/Secondary/068.jpg",
      link: "/product/comba"
    },
    {
      id: "musta",
      name: "Musta",
      designer: "Hans Hopfer",
      imgPrimary: "/Secondary/070.jpg",
      imgSecondary: "/Secondary/072.jpg",
      link: "/product/musta"
    },
    {
      id: "baw",
      name: "Baw",
      designer: "Hans Hopfer",
      imgPrimary: "/Secondary/075.jpg",
      imgSecondary: "/Secondary/077.jpg",
      link: "/product/baw"
    },
    {
      id: "tide",
      name: "Tide",
      designer: "Hans Hopfer",
      imgPrimary: "/Secondary/079.jpg",
      imgSecondary: "/Secondary/082.jpg",
      link: "/product/tide"
    },
    {
      id: "ancie",
      name: "Ancie",
      designer: "Hans Hopfer",
      imgPrimary: "/Secondary/084.jpg",
      imgSecondary: "/Secondary/086.jpg",
      link: "/product/ancie"
    },
    {
      id: "neat",
      name: "Neat",
      designer: "Hans Hopfer",
      imgPrimary: "/Secondary/088.jpg",
      imgSecondary: "/Secondary/090.jpg",
      link: "/product/neat"
    },
    {
      id: "grace",
      name: "Grace",
      designer: "Hans Hopfer",
      imgPrimary: "/Secondary/092.jpg",
      imgSecondary: "/Secondary/094.jpg",
      link: "/product/grace"
    },
    {
      id: "smoth",   
      name: "Smoth",
      designer: "Hans Hopfer",
      imgPrimary: "/Secondary/096.jpg",
      imgSecondary: "/Secondary/098.jpg",
      link: "/product/smoth"
    },
    {
      id: "modulo",
      name: "Modulo",
      designer: "Hans Hopfer",
      imgPrimary: "/Secondary/100.jpg",
      imgSecondary: "/Secondary/102.jpg",
      link: "/product/modulo"
    },
    {
      id: "matre",
      name: "Matre",
      designer: "Hans Hopfer",
      imgPrimary: "/Secondary/104.jpg",
      imgSecondary: "/Secondary/106.jpg",
      link: "/product/matre"
    },
    {
      id: "finn",
      name: "Finn",
      designer: "Hans Hopfer",
      imgPrimary: "/Secondary/108.jpg",
      imgSecondary: "/Secondary/110.jpg",
      link: "/product/finn"
    }
    

  ],
  beds: [
    {
      id: "bed-alpha",
      name: "Alpha Bed",
      designer: "FurnWalk Studio",
      imgPrimary: "/Catalogue Images/Bed Sets/178.jpg", 
      imgSecondary: "/Secondary/008.jpg",
      link: "/product/bed-alpha",
      style: "Modern",
      subStyle: "Premium"
    },
    {
      id: "luxe",
      name: "Luxe Bed",
      designer: "FurnWalk Studio",
      imgPrimary: "/Secondary/b1.jpg", 
      imgSecondary: "/Secondary/b3.jpg",
      link: "/product/bed-luxe",
      style: "Modern",
      subStyle: "Premium"
    },
    {
      id: "nod",
      name: "Nod",
      designer: "FurnWalk Studio",
      imgPrimary: "/Secondary/b5.jpg", 
      imgSecondary: "/Secondary/b7.jpg",
      link: "/product/nod",
      style: "Modern",
      subStyle: "Premium" 
    },
    {
      id: "grizz",
      name: "Grizz",
      designer: "FurnWalk Studio",
      imgPrimary: "/Secondary/b9.jpg", 
      imgSecondary: "/Secondary/b11.jpg",
      link: "/product/grizz",
      style: "Modern",
      subStyle: "Economic"
    },
    {
      id: "mod",
      name: "Mod",
      designer: "FurnWalk Studio",
      imgPrimary: "/Secondary/b15.jpg", 
      imgSecondary: "/Secondary/b17.jpg",
      link: "/product/mod",
      style: "Modern",
      subStyle: "Premium"
    },
    {
      id: "arctic",
      name: "Arctic",
      designer: "FurnWalk Studio",
      imgPrimary: "/Secondary/b20.jpg", 
      imgSecondary: "/Secondary/b22.jpg",
      link: "/product/arctic",
      style: "Modern",
      subStyle: "Economic"
    },
    {
      id: "forest",
      name: "Forest",
      designer: "FurnWalk Studio",
      imgPrimary: "/Secondary/b25.jpg", 
      imgSecondary: "/Secondary/b27.jpg",
      link: "/product/forest",
      style: "Luxury"
    },
    {
      id: "star",
      name: "Star",
      designer: "FurnWalk Studio",
      imgPrimary: "/Secondary/b30.jpg", 
      imgSecondary: "/Secondary/b33.jpg",
      link: "/product/star",
      style: "Luxury"
    },
    {
      id: "suede",
      name: "Suede",
      designer: "FurnWalk Studio",
      imgPrimary: "/Secondary/b37.jpg", 
      imgSecondary: "/Secondary/b39.jpg",
      link: "/product/suede",
      style: "Luxury"
    },
    {
      id: "merry",
      name: "Merry",
      designer: "FurnWalk Studio",
      imgPrimary: "/Secondary/b42.jpg", 
      imgSecondary: "/Secondary/b44.jpg",
      link: "/product/merry",
      style: "Luxury"
    },
    {
      id: "high",
      name: "High",
      designer: "FurnWalk Studio",
      imgPrimary: "/Secondary/b48.jpg", 
      imgSecondary: "/Secondary/b50.jpg",
      link: "/product/high",
      style: "Luxury"
    },
    {
      id: "lit",
      name: "Lit",
      designer: "FurnWalk Studio",
      imgPrimary: "/Secondary/b53.jpg", 
      imgSecondary: "/Secondary/b55.jpg",
      link: "/product/lit",
      style: "Luxury"
    },
    {
      id: "leo",
      name: "Leo",
      designer: "FurnWalk Studio",
      imgPrimary: "/Secondary/b59.jpg", 
      imgSecondary: "/Secondary/b61.jpg",
      link: "/product/leo",
      style: "Luxury"
    },
    {
      id: "shine",
      name: "Shine",
      designer: "FurnWalk Studio",
      imgPrimary: "/Secondary/b65.jpg", 
      imgSecondary: "/Secondary/b67.jpg",
      link: "/product/shine",
      style: "Luxury"
    },
    {
      id: "aqua",
      name: "Aqua",
      designer: "FurnWalk Studio",
      imgPrimary: "/Secondary/b71.jpg", 
      imgSecondary: "/Secondary/b73.jpg",
      link: "/product/aqua",
      style: "Modern",
      subStyle: "Premium"
    },
    {
      id: "stun",
      name: "Stun",
      designer: "FurnWalk Studio",
      imgPrimary: "/Secondary/b77.jpg", 
      imgSecondary: "/Secondary/b80.jpg",
      link: "/product/stun",
      style: "Modern",
      subStyle: "Premium"
    },
    {
      id: "seam",
      name: "Seam",
      designer: "FurnWalk Studio",
      imgPrimary: "/Secondary/b83.jpg", 
      imgSecondary: "/Secondary/b86.jpg",
      link: "/product/seam",
      style: "Luxury"
    },
    {
      id: "everest",
      name: "Everest",
      designer: "FurnWalk Studio",
      imgPrimary: "/Secondary/b90.jpg", 
      imgSecondary: "/Secondary/b93.jpg",
      link: "/product/everest",
      style: "Modern",
      subStyle: "Premium"
    }
    
  ],
  sideboards: [
    {
      id: "goldy",
      name: "Goldy",
      designer: "FurnWalk Studio",
      imgPrimary: "/Secondary/sb1.jpg", 
      imgSecondary: "/Secondary/sb3.jpg",
      link: "/product/goldy"
    },
    {
      id: "dots",
      name: "Dots",
      designer: "FurnWalk Studio",
      imgPrimary: "/Secondary/sb5.jpg", 
      imgSecondary: "/Secondary/sb7.jpg",
      link: "/product/dots"
    },
    {
      id: "lime",
      name: "Lime",
      designer: "FurnWalk Studio",
      imgPrimary: "/Secondary/sb9.jpg", 
      imgSecondary: "/Secondary/sb11.jpg",
      link: "/product/lime"
    },
    {
      id: "eclipse",
      name: "Eclipse",
      designer: "FurnWalk Studio",
      imgPrimary: "/Secondary/sb13.jpg", 
      imgSecondary: "/Secondary/sb15.jpg",
      link: "/product/eclipse"
    },
    {
      id: "art",
      name: "Art",
      designer: "FurnWalk Studio",
      imgPrimary: "/Secondary/sb17.jpg", 
      imgSecondary: "/Secondary/sb19.jpg",
      link: "/product/art"
    },
    {
      id: "black",
      name: "Black",
      designer: "FurnWalk Studio",
      imgPrimary: "/Secondary/sb21.jpg", 
      imgSecondary: "/Secondary/sb23.jpg",
      link: "/product/black"
    },
    {
      id: "rose",
      name: "Rose",
      designer: "FurnWalk Studio",
      imgPrimary: "/Secondary/sb25.jpg", 
      imgSecondary: "/Secondary/sb27.jpg",
      link: "/product/rose"
    },
    {
      id: "moon",
      name: "Moon",
      designer: "FurnWalk Studio",
      imgPrimary: "/Secondary/sb29.jpg", 
      imgSecondary: "/Secondary/sb31.jpg",
      link: "/product/moon"
    },
    {
      id: "moth",
      name: "Moth",
      designer: "FurnWalk Studio",
      imgPrimary: "/Secondary/sb33.jpg", 
      imgSecondary: "/Secondary/sb35.jpg",
      link: "/product/moth"
    },
    {
      id: "paral",
      name: "Paral",
      designer: "FurnWalk Studio",
      imgPrimary: "/Secondary/sb37.jpg", 
      imgSecondary: "/Secondary/sb39.jpg",
      link: "/product/paral"
    },
    {
      id: "semi",
      name: "Semi",
      designer: "FurnWalk Studio",
      imgPrimary: "/Secondary/sb41.jpg", 
      imgSecondary: "/Secondary/sb43.jpg",
      link: "/product/semi"
    },
    {
      id: "royal",
      name: "Royal",
      designer: "FurnWalk Studio",
      imgPrimary: "/Secondary/sb45.jpg", 
      imgSecondary: "/Secondary/sb47.jpg",
      link: "/product/royal"
    },
    {
      id: "vince",
      name: "Vince",
      designer: "FurnWalk Studio",
      imgPrimary: "/Secondary/sb49.jpg", 
      imgSecondary: "/Secondary/sb52.jpg",
      link: "/product/vince"
    },
    {
      id: "stripe",
      name: "Stripe",
      designer: "FurnWalk Studio",
      imgPrimary: "/Secondary/sb54.jpg", 
      imgSecondary: "/Secondary/sb56.jpg",
      link: "/product/stripe"
    },
    {
      id: "buck",
      name: "Buck",
      designer: "FurnWalk Studio",
      imgPrimary: "/Secondary/sb59.jpg", 
      imgSecondary: "/Secondary/sb61.jpg",
      link: "/product/buck"
    }

  ],
  "coffee-tables": [
    {
      id: "stoneage",
      name: "Stone Age",
      designer: "FurnWalk Studio",
      imgPrimary: "/Secondary/ct1.jpg", 
      imgSecondary: "/Secondary/ct3.jpg",
      link: "/product/stoneage"
    },
    {
      id: "freestyle",
      name: "Freestyle",
      designer: "FurnWalk Studio",
      imgPrimary: "/Secondary/ct5.jpg", 
      imgSecondary: "/Secondary/ct7.jpg",
      link: "/product/freestyle"
    },
    {
      id: "circ",
      name: "Circ",
      designer: "FurnWalk Studio",
      imgPrimary: "/Secondary/ct12.jpg", 
      imgSecondary: "/Secondary/ct14.jpg",
      link: "/product/circ"
    },
    {
      id: "cube",
      name: "Cube",
      designer: "FurnWalk Studio",
      imgPrimary: "/Secondary/ct19.jpg", 
      imgSecondary: "/Secondary/ct23.jpg",
      link: "/product/cube"
    },
    {
      id: "mini",
      name: "Mini",
      designer: "FurnWalk Studio",
      imgPrimary: "/Secondary/ct26.jpg", 
      imgSecondary: "/Secondary/ct29.jpg",
      link: "/product/mini"
    },
    {
      id: "curve",
      name: "Curve",
      designer: "FurnWalk Studio",
      imgPrimary: "/Secondary/ct30.jpg", 
      imgSecondary: "/Secondary/ct34.jpg",
      link: "/product/curve"
    },
    {
      id: "trad",
      name: "Trad",
      designer: "FurnWalk Studio",
      imgPrimary: "/Secondary/ct35.jpg", 
      imgSecondary: "/Secondary/ct38.jpg",
      link: "/product/trad"
    },
    {
      id: "bunk",
      name: "Bunk",
      designer: "FurnWalk Studio",
      imgPrimary: "/Secondary/ct40.jpg", 
      imgSecondary: "/Secondary/ct44.jpg",
      link: "/product/bunk"
    },
    {
      id: "lite",
      name: "Lite",
      designer: "FurnWalk Studio",
      imgPrimary: "/Secondary/ct45.jpg", 
      imgSecondary: "/Secondary/ct48.jpg",
      link: "/product/lite"
    },
    {
      id: "cent",
      name: "Cent",
      designer: "FurnWalk Studio",
      imgPrimary: "/Secondary/ct50.jpg", 
      imgSecondary: "/Secondary/ct52.jpg",
      link: "/product/cent"
    },
    {
      id: "gtop",
      name: "Gtop",
      designer: "FurnWalk Studio",
      imgPrimary: "/Secondary/ct54.jpg", 
      imgSecondary: "/Secondary/ct58.jpg",
      link: "/product/gtop"
    },
    {
      id: "cyle",
      name: "Cyle",
      designer: "FurnWalk Studio",
      imgPrimary: "/Secondary/ct60.jpg", 
      imgSecondary: "/Secondary/ct65.jpg",
      link: "/product/cyle"
    },
    {
      id: "tenta",
      name: "Tenta",
      designer: "FurnWalk Studio",
      imgPrimary: "/Secondary/ct68.jpg", 
      imgSecondary: "/Secondary/ct71.jpg",
      link: "/product/tenta"
    },
    {
      id: "cera",
      name: "Cera",
      designer: "FurnWalk Studio",
      imgPrimary: "/Secondary/ct73.jpg", 
      imgSecondary: "/Secondary/ct79.jpg",
      link: "/product/cera"
    },
    {
      id: "metall",
      name: "Metall",
      designer: "FurnWalk Studio",
      imgPrimary: "/Secondary/ct81.jpg", 
      imgSecondary: "/Secondary/ct84.jpg",
      link: "/product/metall"
    },
    {
      id: "outwood",
      name: "Outwood",
      designer: "FurnWalk Studio",
      imgPrimary: "/Secondary/ct88.jpg", 
      imgSecondary: "/Secondary/ct93.jpg",
      link: "/product/outwood"
    },
    {
      id: "cglass",
      name: "Cglass",
      designer: "FurnWalk Studio",
      imgPrimary: "/Secondary/ct96.jpg", 
      imgSecondary: "/Secondary/ct98.jpg",
      link: "/product/cglass"
    },
    {
      id: "concave",
      name: "Concave",
      designer: "FurnWalk Studio",
      imgPrimary: "/Secondary/ct102.jpg", 
      imgSecondary: "/Secondary/ct105.jpg",
      link: "/product/concave"
    },
    {
      id: "rods",
      name: "Rods",
      designer: "FurnWalk Studio",
      imgPrimary: "/Secondary/ct109.jpg", 
      imgSecondary: "/Secondary/ct114.jpg",
      link: "/product/rods"
    },
    {
      id: "silva",
      name: "Silva",
      designer: "FurnWalk Studio",
      imgPrimary: "/Secondary/ct116.jpg", 
      imgSecondary: "/Secondary/ct119.jpg",
      link: "/product/silva"
    },
    {
      id: "ikaga",
      name: "Ikaga",
      designer: "FurnWalk Studio",
      imgPrimary: "/Secondary/ct122.jpg", 
      imgSecondary: "/Secondary/ct127.jpg",
      link: "/product/ikaga"
    },
    {
      id: "toppat",
      name: "Toppat",
      designer: "FurnWalk Studio",
      imgPrimary: "/Secondary/ct130.jpg", 
      imgSecondary: "/Secondary/ct133.jpg",
      link: "/product/toppat"
    },
    {
      id: "conno",
      name: "Conno",
      designer: "FurnWalk Studio",
      imgPrimary: "/Secondary/ct134.jpg", 
      imgSecondary: "/Secondary/ct138.jpg",
      link: "/product/conno"
    },
    {
      id: "lowy",
      name: "Lowy",
      designer: "FurnWalk Studio",
      imgPrimary: "/Secondary/ct141.jpg", 
      imgSecondary: "/Secondary/ct144.jpg",
      link: "/product/lowy"
    },
    {
      id: "duel",
      name: "Duel",
      designer: "FurnWalk Studio",
      imgPrimary: "/Secondary/ct146.jpg", 
      imgSecondary: "/Secondary/ct149.jpg",
      link: "/product/duel"
    },
    {
      id: "sidel",
      name: "Sidel",
      designer: "FurnWalk Studio",
      imgPrimary: "/Secondary/ct154.jpg", 
      imgSecondary: "/Secondary/ct157.jpg",
      link: "/product/sidel"
    },
    {
      id: "cutt",
      name: "Cutt",
      designer: "FurnWalk Studio",
      imgPrimary: "/Secondary/ct161.jpg", 
      imgSecondary: "/Secondary/ct164.jpg",
      link: "/product/cutt"
    },
    {
      id: "mable",
      name: "Mable",
      designer: "FurnWalk Studio",
      imgPrimary: "/Secondary/ct168.jpg", 
      imgSecondary: "/Secondary/ct172.jpg",
      link: "/product/mable"
    },
    {
      id: "pie",
      name: "Pie",
      designer: "FurnWalk Studio",
      imgPrimary: "/Secondary/ct174.jpg", 
      imgSecondary: "/Secondary/ct180.jpg",
      link: "/product/pie"
    },
    {
      id: "boon",
      name: "Boon",
      designer: "FurnWalk Studio",
      imgPrimary: "/Secondary/ct181.jpg", 
      imgSecondary: "/Secondary/ct186.jpg",
      link: "/product/boon"
    },
    {
      id: "alge",
      name: "Alge",
      designer: "FurnWalk Studio",
      imgPrimary: "/Secondary/ct188.jpg", 
      imgSecondary: "/Secondary/ct191.jpg",
      link: "/product/alge"
    },
    {
      id: "red",
      name: "Red",
      designer: "FurnWalk Studio",
      imgPrimary: "/Secondary/ct195.jpg", 
      imgSecondary: "/Secondary/ct198.jpg",
      link: "/product/red"
    },
    {
      id: "rose",
      name: "Rose",
      designer: "FurnWalk Studio",
      imgPrimary: "/Secondary/ct201.jpg", 
      imgSecondary: "/Secondary/ct204.jpg",
      link: "/product/rose"
    },
    {
      id: "boxy",
      name: "Boxy",
      designer: "FurnWalk Studio",
      imgPrimary: "/Secondary/ct207.jpg", 
      imgSecondary: "/Secondary/ct210.jpg",
      link: "/product/boxy"
    },
    {
      id: "vtop",
      name: "Vtop",
      designer: "FurnWalk Studio",
      imgPrimary: "/Secondary/ct214.jpg", 
      imgSecondary: "/Secondary/ct217.jpg",
      link: "/product/vtop"
    },
    {
      id: "eek",
      name: "Eek",
      designer: "FurnWalk Studio",
      imgPrimary: "/Secondary/ct221.jpg", 
      imgSecondary: "/Secondary/ct224.jpg",
      link: "/product/eek"
    }
  ],
  "dining-table-sets": [
    {
      id: "alpha",
      name: "Alpha",
      designer: "FurnWalk Studio",
      imgPrimary: "/Secondary/dt1.jpg",
      imgSecondary: "/Secondary/dt5.jpg",
      link: "/product/alpha"
    },
    {
      id: "buu",
      name: "Buu",
      designer: "FurnWalk Studio",
      imgPrimary: "/Secondary/dt12.jpg",
      imgSecondary: "/Secondary/dt16.jpg",
      link: "/product/buu"
    },
    {
      id: "resine",
      name: "Resine",
      designer: "FurnWalk Studio",
      imgPrimary: "/Secondary/dt23.jpg",
      imgSecondary: "/Secondary/dt28.jpg",
      link: "/product/resine"
    },
    {
      id: "holwind",
      name: "Holwind",
      designer: "FurnWalk Studio",
      imgPrimary: "/Secondary/dt36.jpg",
      imgSecondary: "/Secondary/dt40.jpg",
      link: "/product/holwind"
    },
    {
      id: "golace",
      name: "Golace",
      designer: "FurnWalk Studio",
      imgPrimary: "/Secondary/dt46.jpg",
      imgSecondary: "/Secondary/dt49.jpg",
      link: "/product/golace"
    },
    {
      id: "slice",
      name: "Slice",
      designer: "FurnWalk Studio",
      imgPrimary: "/Secondary/dt55.jpg",
      imgSecondary: "/Secondary/dt60.jpg",
      link: "/product/slice"
    },
    {
      id: "golpat",
      name: "Golpat",
      designer: "FurnWalk Studio",
      imgPrimary: "/Secondary/dt66.jpg",
      imgSecondary: "/Secondary/dt70.jpg",
      link: "/product/golpat"
    },
    {
      id: "cueff",
      name: "Cueff",
      designer: "FurnWalk Studio",
      imgPrimary: "/Secondary/dt75.jpg",
      imgSecondary: "/Secondary/dt79.jpg",
      link: "/product/cueff"
    },
    {
      id: "curgo",
      name: "Curgo",
      designer: "FurnWalk Studio",
      imgPrimary: "/Secondary/dt82.jpg",
      imgSecondary: "/Secondary/dt88.jpg",
      link: "/product/curgo"
    },
    {
      id: "disc",
      name: "Disc",
      designer: "FurnWalk Studio",
      imgPrimary: "/Secondary/dt93.jpg",
      imgSecondary: "/Secondary/dt98.jpg",
      link: "/product/disc"
    },
    {
      id: "knight",
      name: "Knight",
      designer: "FurnWalk Studio",
      imgPrimary: "/Secondary/dt104.jpg",
      imgSecondary: "/Secondary/dt113.jpg",
      link: "/product/knight"
    }
  ]
};

// 2. Detailed Database for Individual Product Pages (e.g., /product/bubble)
export const productsDB: Record<string, any> = {
  // Example 1: Full-Featured Sofa (Brass Rims, Woven Base, Pillows, Pillow Belts)
  "bubble": {
    id: "bubble",
    category: "Sofas",
    name: "Bubble",
    type: "Sofa",
    designer: "FurnWalk Studio",
    
    // Layer 0: Static foundation (original sofa or base shadow)
    baseImage: "/gallery/main.png",

    // Layer 1: Legs (Optional)
    // legs: [
    //   { name: "Brushed Brass", hex: "#c5a059", image: "/images/sofa/legs-brass.png" },
    //   { name: "Matte Black Metal", hex: "#1c1c1c", image: "/images/sofa/legs-black.png" }
    // ],

    // Layer 2: Lower Base / Frame (Optional)
    // base: [
    //   { name: "Bronze Woven Cane", hex: "#6e5a3b", image: "/images/sofa/base-bronze.png" },
    //   { name: "Smoked Oak Veneer", hex: "#4a3728", image: "/images/sofa/base-oak.png" }
    // ],

    // Layer 3: Main Upholstery / Seat
    upholstery: [
      {
        name: "Velvet - Glacier Blue",
        hex: "#7f939a",
        image: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1796306895/bubble-1.avif",
        // Thumbnail strip images for Glacier Blue
        gallery: [
          // { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1796306895/bubble-1.avif", label: "Front Profile", category: "angle" },
          { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1796305046/bubble-2.avif", label: "Side View", category: "angle" },
          { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1796305048/bubble-3.avif", label: "Back View", category: "angle" },
          { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1796305051/bubble-4.avif", label: "Living Room", category: "Interior" },
        ],
        // Editorial grid images below for Glacier Blue
        showcaseImages: [
          { url: "/gallery/g9.jpg", caption: "Glacier Blue in open living space" },
          { url: "/gallery/g10.jpg", caption: "Glacier Blue velvet grain" },
        ],
      },
      {
        name: "Boucle - Pearl",
        hex: "#7b051e",
        image: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1796306074/bubble-red.avif",
        // Thumbnail strip images for Pearl
        gallery: [
          { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1796307278/bubble-reds.avif", label: "Side Profile", category: "angle" },
          { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1796307275/bubble-redb.avif", label: "Back View", category: "angle" },
          // { url: "/images/sofa/pearl-room.jpg", label: "Living Room", category: "interior" },
        ],
        // Editorial grid images below for Pearl
        showcaseImages: [
          { url: "/images/sofa/pearl-interior-1.jpg", caption: "Pearl Boucle in sunlit lounge" },
          { url: "/images/sofa/pearl-detail-1.jpg", caption: "Pearl Boucle weave close-up" },
        ],
      },
      {
        name: "Royal Green",
        hex: "#053e2d",
        image: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1796370543/royalgreen_3.avif",
        gallery: [
          { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1796370542/royalgreen_2.avif", label: "Side Profile", category: "angle" },
          { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1796370542/royalgreen_1.avif", label: "Back View", category: "angle" },
          // { url: "/images/sofa/emerald-room.jpg", label: "Living Room", category: "interior" },
        ],
        showcaseImages: [
          { url: "/images/sofa/emerald-interior-1.jpg", caption: "Deep Emerald studio showcase" },
        ],
      },
      {
        name: "Sage Green",
        hex: "#53615c",
        image: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1796370535/dgreen_2.avif",
        gallery: [
          { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1796370536/dgreen_3.avif", label: "Side Profile", category: "angle" },
          { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1796370535/dgreen_1.avif", label: "Back View", category: "angle" },
          // { url: "/images/sofa/emerald-room.jpg", label: "Living Room", category: "interior" },
        ],
        showcaseImages: [
          { url: "/images/sofa/emerald-interior-1.jpg", caption: "Deep Emerald studio showcase" },
        ],
      },
      {
        name: "Light Sage",
        hex: "#7d8678",
        image: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1796370538/lgreen_2.avif",
        gallery: [
          { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1796370539/lgreen_3.avif", label: "Side Profile", category: "angle" },
          { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1796370536/lgreen_1.avif", label: "Back View", category: "angle" },
          // { url: "/images/sofa/emerald-room.jpg", label: "Living Room", category: "interior" },
        ],
        showcaseImages: [
          { url: "/images/sofa/emerald-interior-1.jpg", caption: "Deep Emerald studio showcase" },
        ],
      },
      {
        name: "Rose",
        hex: "#ae736e",
        image: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1796370540/pink_3.avif",
        gallery: [
          { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1796370539/pink_2.avif", label: "Side Profile", category: "angle" },
          { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1796370539/pink_1.avif", label: "Back View", category: "angle" },
          // { url: "/images/sofa/emerald-room.jpg", label: "Living Room", category: "interior" },
        ],
        showcaseImages: [
          { url: "/images/sofa/emerald-interior-1.jpg", caption: "Deep Emerald studio showcase" },
        ],
      },
      {
        name: "Plum",
        hex: "#663b43",
        image: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1796370541/plum_3.avif",
        gallery: [
          { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1796370541/plum_2.avif", label: "Side Profile", category: "angle" },
          { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1796370540/plum_1.avif", label: "Back View", category: "angle" },
          // { url: "/images/sofa/emerald-room.jpg", label: "Living Room", category: "interior" },
        ],
        showcaseImages: [
          { url: "/images/sofa/emerald-interior-1.jpg", caption: "Deep Emerald studio showcase" },
        ],
      },
      {
        name: "Cocoa",
        hex: "#855e4b",
        image: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1796370535/cocoa_2.avif",
        gallery: [
          { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1796370535/cocoa_3.avif", label: "Side Profile", category: "angle" },
          { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1796370535/cocoa_1.avif", label: "Back View", category: "angle" },
          // { url: "/images/sofa/emerald-room.jpg", label: "Living Room", category: "interior" },
        ],
        showcaseImages: [
          { url: "/images/sofa/emerald-interior-1.jpg", caption: "Deep Emerald studio showcase" },
        ],
      },
      {
        name: "Ivory",
        hex: "#e1d4cb",
        image: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1796370536/ivory_3.avif",
        gallery: [
          { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1796370536/ivory_2.avif", label: "Side Profile", category: "angle" },
          { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1796370536/ivory_1.avif", label: "Back View", category: "angle" },
          // { url: "/images/sofa/emerald-room.jpg", label: "Living Room", category: "interior" },
        ],
        showcaseImages: [
          { url: "/images/sofa/emerald-interior-1.jpg", caption: "Deep Emerald studio showcase" },
        ],
      },
    ],
    details: "Bespoke curved silhouette featuring customizable woven base, metallic trim accents, and modular bolster cushions with leather belt detailing."
  },

  // Example 2: Simpler Modular Sofa (Only Seat & Pillows — No Rims or Belts)
  "mah-jong": {
    id: "mah-jong",
    category: "Sofas",
    name: "Mah Jong",
    type: "Sofa",
    designer: "FurnWalk Studio",
    baseImage: "colors/2yellow.png",
    upholstery: [
      {
        name: "Velvet - Glacier Blue",
        hex: "#cea663",
        image: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1796307976/mah-1.avif",
        // Thumbnail strip images for Glacier Blue
        gallery: [
          // { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1796306895/bubble-1.avif", label: "Front Profile", category: "angle" },
          { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1796307979/mah-2.avif", label: "Side View", category: "angle" },
          { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1796307983/mah-3.avif", label: "Back View", category: "angle" },
          { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1796307986/mah-4.avif", label: "Living Room", category: "Interior" },
        ],
        // Editorial grid images below for Glacier Blue
        showcaseImages: [
          { url: "/gallery/g9.jpg", caption: "Glacier Blue in open living space" },
          { url: "/gallery/g10.jpg", caption: "Glacier Blue velvet grain" },
        ],
      },
      {
        name: "Sage Green",
        hex: "#50594b",
        image: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1796392421/mah-dgreen_1.avif",
        // Thumbnail strip images for Pearl
        gallery: [
          { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1796392422/mah-dgreen_2.avif", label: "Side Profile", category: "angle" },
          { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1796392422/mah-dgreen_3.avif", label: "Back View", category: "angle" },
          // { url: "/images/sofa/pearl-room.jpg", label: "Living Room", category: "interior" },
        ],
        // Editorial grid images below for Pearl
        showcaseImages: [
          { url: "/images/sofa/pearl-interior-1.jpg", caption: "Pearl Boucle in sunlit lounge" },
          { url: "/images/sofa/pearl-detail-1.jpg", caption: "Pearl Boucle weave close-up" },
        ],
      },
      {
        name: "Light Green",
        hex: "#8e8c73",
        image: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1796392422/mah-lgreen_1.avif",
        gallery: [
          { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1796392422/mah-lgreen_3.avif", label: "Side Profile", category: "angle" },
          { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1796392422/mah-lgreen_2.avif", label: "Back View", category: "angle" },
          // { url: "/images/sofa/emerald-room.jpg", label: "Living Room", category: "interior" },
        ],
        showcaseImages: [
          { url: "/images/sofa/emerald-interior-1.jpg", caption: "Deep Emerald studio showcase" },
        ],
      },
      {
        name: "Blue",
        hex: "#435a61",
        image: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1796392421/mah-blue_1.avif",
        gallery: [
          { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1796392421/mah-blue_3.avif", label: "Side Profile", category: "angle" },
          { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1796392421/mah-blue_2.avif", label: "Back View", category: "angle" },
          // { url: "/images/sofa/emerald-room.jpg", label: "Living Room", category: "interior" },
        ],
        showcaseImages: [
          { url: "/images/sofa/emerald-interior-1.jpg", caption: "Deep Emerald studio showcase" },
        ],
      },
      {
        name: "Plum",
        hex: "#6a4042",
        image: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1796392425/mah-plum_1.avif",
        gallery: [
          { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1796392426/mah-plum_2.avif", label: "Side Profile", category: "angle" },
          { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1796392426/mah-plum_3.avif", label: "Back View", category: "angle" },
          // { url: "/images/sofa/emerald-room.jpg", label: "Living Room", category: "interior" },
        ],
        showcaseImages: [
          { url: "/images/sofa/emerald-interior-1.jpg", caption: "Deep Emerald studio showcase" },
        ],
      },
      {
        name: "Rose",
        hex: "#9a7568",
        image: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1796392424/mah-pink_1.avif",
        gallery: [
          { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1796392425/mah-pink_3.avif", label: "Side Profile", category: "angle" },
          { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1796392425/mah-pink_2.avif", label: "Back View", category: "angle" },
          // { url: "/images/sofa/emerald-room.jpg", label: "Living Room", category: "interior" },
        ],
        showcaseImages: [
          { url: "/images/sofa/emerald-interior-1.jpg", caption: "Deep Emerald studio showcase" },
        ],
      },
      {
        name: "Cocoa",
        hex: "#816d5a",
        image: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1796392421/mah-brown_1.avif",
        gallery: [
          { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1796392421/mah-brown_2.avif", label: "Side Profile", category: "angle" },
          { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1796392421/mah-brown_3.avif", label: "Back View", category: "angle" },
          // { url: "/images/sofa/emerald-room.jpg", label: "Living Room", category: "interior" },
        ],
        showcaseImages: [
          { url: "/images/sofa/emerald-interior-1.jpg", caption: "Deep Emerald studio showcase" },
        ],
      },
      {
        name: "Orange",
        hex: "#8c5d44",
        image: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1796392423/mah-orange_1.avif",
        gallery: [
          { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1796392424/mah-orange_2.avif", label: "Side Profile", category: "angle" },
          { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1796392424/mah-orange_3.avif", label: "Back View", category: "angle" },
          // { url: "/images/sofa/emerald-room.jpg", label: "Living Room", category: "interior" },
        ],
        showcaseImages: [
          { url: "/images/sofa/emerald-interior-1.jpg", caption: "Deep Emerald studio showcase" },
        ],
      },

    ],
    details: "Fully customizable modular sofa system."
  },
  "meridian": {
    id: "meridian",
    category: "Sofas",
    name: "Meridian",
    type: "Sofa",
    designer: "Sacha Lakic",
    baseImage: "colors/2yellow.png",
    upholstery: [
      {
        name: "Velvet - Glacier Blue",
        hex: "#4c5d63",
        image: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1796653037/meridian-blue_1.avif",
        // Thumbnail strip images for Glacier Blue
        gallery: [
          { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1796653037/meridian-blue_3.avif", label: "Side View", category: "angle" },
          { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1796653037/meridian-blue_2.avif", label: "Back View", category: "angle" },
          // { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1796307986/mah-4.avif", label: "Living Room", category: "Interior" },
        ],
        // Editorial grid images below for Glacier Blue
        showcaseImages: [
          { url: "/gallery/g9.jpg", caption: "Glacier Blue in open living space" },
          { url: "/gallery/g10.jpg", caption: "Glacier Blue velvet grain" },
        ],
      },
      {
        name: "Sage Green",
        hex: "#85897a",
        image: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1796653038/meridian-lgreen_1.avif",
        // Thumbnail strip images for Pearl
        gallery: [
          { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1796653037/meridian-lgreen_3.avif", label: "Side Profile", category: "angle" },
          { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1796653037/meridian-lgreen_2.avif", label: "Back View", category: "angle" },
          // { url: "/images/sofa/pearl-room.jpg", label: "Living Room", category: "interior" },
        ],
        // Editorial grid images below for Pearl
        showcaseImages: [
          { url: "/images/sofa/pearl-interior-1.jpg", caption: "Pearl Boucle in sunlit lounge" },
          { url: "/images/sofa/pearl-detail-1.jpg", caption: "Pearl Boucle weave close-up" },
        ],
      },
      {
        name: "Light Green",
        hex: "#4c544c",
        image: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1796653037/meridian-dgreen_1.avif",
        gallery: [
          { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1796653038/meridian-dgreen_2.avif", label: "Side Profile", category: "angle" },
          { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1796653038/meridian-dgreen_3.avif", label: "Back View", category: "angle" },
          // { url: "/images/sofa/emerald-room.jpg", label: "Living Room", category: "interior" },
        ],
        showcaseImages: [
          { url: "/images/sofa/emerald-interior-1.jpg", caption: "Deep Emerald studio showcase" },
        ],
      },
      {
        name: "Blue",
        hex: "#305145",
        image: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1796653067/meridian-rgreen_1.avif",
        gallery: [
          { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1796653067/meridian-rgreen_2.avif", label: "Side Profile", category: "angle" },
          { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1796653067/meridian-rgreen_3.avif", label: "Back View", category: "angle" },
          // { url: "/images/sofa/emerald-room.jpg", label: "Living Room", category: "interior" },
        ],
        showcaseImages: [
          { url: "/images/sofa/emerald-interior-1.jpg", caption: "Deep Emerald studio showcase" },
        ],
      },
      {
        name: "Plum",
        hex: "#a5837c",
        image: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1796653055/meridian-rose_1.avif",
        gallery: [
          { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1796653056/meridian-rose_3.avif", label: "Side Profile", category: "angle" },
          { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1796653056/meridian-rose_2.avif", label: "Back View", category: "angle" },
          // { url: "/images/sofa/emerald-room.jpg", label: "Living Room", category: "interior" },
        ],
        showcaseImages: [
          { url: "/images/sofa/emerald-interior-1.jpg", caption: "Deep Emerald studio showcase" },
        ],
      },
      {
        name: "Rose",
        hex: "#90635b",
        image: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1796653054/meridian-pink_1.avif",
        gallery: [
          { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1796653055/meridian-pink_2.avif", label: "Side Profile", category: "angle" },
          { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1796653055/meridian-pink_3.avif", label: "Back View", category: "angle" },
          // { url: "/images/sofa/emerald-room.jpg", label: "Living Room", category: "interior" },
        ],
        showcaseImages: [
          { url: "/images/sofa/emerald-interior-1.jpg", caption: "Deep Emerald studio showcase" },
        ],
      },
      {
        name: "Cocoa",
        hex: "#804736",
        image: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1796653054/meridian-ora_1.avif",
        gallery: [
          { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1796653054/meridian-ora_2.avif", label: "Side Profile", category: "angle" },
          { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1796653054/meridian-ora_3.avif", label: "Back View", category: "angle" },
          // { url: "/images/sofa/emerald-room.jpg", label: "Living Room", category: "interior" },
        ],
        showcaseImages: [
          { url: "/images/sofa/emerald-interior-1.jpg", caption: "Deep Emerald studio showcase" },
        ],
      },
      {
        name: "Orange",
        hex: "#d6ab66",
        image: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1796653068/meridian-yellow_1.avif",
        gallery: [
          { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1796653068/meridian-yellow_2.avif", label: "Side Profile", category: "angle" },
          { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1796653069/meridian-yellow_3.avif", label: "Back View", category: "angle" },
          // { url: "/images/sofa/emerald-room.jpg", label: "Living Room", category: "interior" },
        ],
        showcaseImages: [
          { url: "/images/sofa/emerald-interior-1.jpg", caption: "Deep Emerald studio showcase" },
        ],
      },
    ],
    // pillows: [
    //   { name: "Velvet - Rust", hex: "#3c850c", image: "/images/sofa/pillow-rust.png" },
    //   { name: "Velvet - Sage", hex: "#643C45", image: "/images/sofa/pillow-sage.png" }
    // ],
    dimensions: {
      metric: "W. 240 x H. 80 x D. 110 cm",
      imperial: "94.5\"w x 31.5\"h x 43.3\"d",
      list: ["Width: 240 cm", "Height: 80 cm", "Depth: 110 cm"]
    },
    details: "Fully customizable modular sofa system."
  },
  "verio": {
    id: "verio",
    category: "Sofas",
    name: "Verio",
    type: "Curved 3-Seat Sofa",
    designer: "Sacha Lakic",
    upholstery: [
      { name: "Early Frost", hex: "#DBD8D1", image: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1795787968/verio_1.png" },
      { name: "Rosy Brown", hex: "#AE8882", image: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1795787968/verio_2.png" },
      { name: "Sage Green", hex: " #85917E", image: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1795787971/verio_3.png" },
      { name: "Taupe", hex: "#78675B", image: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1795787973/verio_4.png" },
      { name: "Deep Sage", hex: "#46584C", image: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1795787968/verio_5.png" }
      // { name: "Dusty Plum", hex: "#684C57", image: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1795772490/11.png" }
      // { name: "Reddish Plum", hex: " #643C45", image: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1795772490/10.png" },
      // { name: "Blue Gray", hex: "#4E6972", image: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1795772489/7.png" },
      // { name: "Cool Gray Blue", hex: "#52687A", image: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1795772493/8.png" },
      // { name: "Dusty Beige", hex: "#B4A28F", image: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1795772489/9.png" },
      // { name: "Nutmeg", hex: "#876C5C", image: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1795772493/5.png" }
    ],
    swatches: [
      { name: "Techno 2D - Yellow", hex: "#dcb935" },
      { name: "Techno 3D - Cobalt", hex: "#2b4a78" },
      { name: "Techno 4D - Graphite", hex: "#525252" }
    ],
    dimensions: {
      metric: "W. 238 x H. 80 x D. 113 cm",
      imperial: "93.7\"w x 31.5\"h x 44.5\"d",
      list: [
        "Width: 238 cm (93.7\")",
        "Height: 80 cm (31.5\")",
        "Depth: 113 cm (44.5\")"
      ]
    },
    details: "Upholstered in TECHNO 2D, 3D or 4D fabric. Completely hand-made, entirely constructed with bi-density HR polyurethane foam on a solid wood frame. Exceptional comfort and bold design."
  },
  "milano": {
    id: "milano",
    category: "Sofas",
    name: "Milano",
    type: "Curved 3-Seat Sofa",
    designer: "Sacha Lakic",
    upholstery: [
      { name: "Early Frost", hex: "#876C5C", image: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1795790090/milano_1.png" },
      { name: "Rosy Brown", hex: "#46584C", image: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1795790085/milano_2.png" }
      // { name: "Sage Green", hex: " #85917E", image: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1795787971/verio_3.png" },
      // { name: "Taupe", hex: "#78675B", image: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1795787973/verio_4.png" },
      // { name: "Deep Sage", hex: "#46584C", image: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1795787968/verio_5.png" }
      // { name: "Dusty Plum", hex: "#684C57", image: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1795772490/11.png" }
      // { name: "Reddish Plum", hex: " #643C45", image: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1795772490/10.png" },
      // { name: "Blue Gray", hex: "#4E6972", image: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1795772489/7.png" },
      // { name: "Cool Gray Blue", hex: "#52687A", image: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1795772493/8.png" },
      // { name: "Dusty Beige", hex: "#B4A28F", image: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1795772489/9.png" },
      // { name: "Nutmeg", hex: "#876C5C", image: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1795772493/5.png" }
    ],
    swatches: [
      { name: "Techno 2D - Yellow", hex: "#dcb935" },
      { name: "Techno 3D - Cobalt", hex: "#2b4a78" },
      { name: "Techno 4D - Graphite", hex: "#525252" }
    ],
    dimensions: {
      metric: "W. 238 x H. 80 x D. 113 cm",
      imperial: "93.7\"w x 31.5\"h x 44.5\"d",
      list: [
        "Width: 238 cm (93.7\")",
        "Height: 80 cm (31.5\")",
        "Depth: 113 cm (44.5\")"
      ]
    },
    details: "Upholstered in TECHNO 2D, 3D or 4D fabric. Completely hand-made, entirely constructed with bi-density HR polyurethane foam on a solid wood frame. Exceptional comfort and bold design."
  },
  "onsa": {
    id: "onsa",
    category: "Sofas",
    name: "Onsa",
    type: "Curved 3-Seat Sofa",
    designer: "Sacha Lakic",
    baseImage: "/Catalogue Images/Sofa Sets/ci6.jpg",

    upholstery: [
      {
        name: "Velvet - Glacier Blue",
        hex: "#76939e",
        image: "/Catalogue Images/Sofa Sets/ci6.jpg",
        // Thumbnail strip images for Glacier Blue
        gallery: [
          { url: "/gallery/g9.jpg", label: "Side Profile", category: "angle" },
          { url: "/gallery/g10.jpg", label: "Back View", category: "angle" },
          { url: "/images/sofa/blue-room.jpg", label: "Living Room", category: "interior" },
        ],
        // Editorial grid images below for Glacier Blue
        showcaseImages: [
          { url: "/gallery/g9.jpg", caption: "Glacier Blue in open living space" },
          { url: "/gallery/g10.jpg", caption: "Glacier Blue velvet grain" },
        ],
      },
      {
        name: "Boucle - Pearl",
        hex: "#e5e3de",
        image: "/variants/onsa/test.png",
        // Thumbnail strip images for Pearl
        gallery: [
          { url: "/variants/onsa/test.png", label: "Side Profile", category: "angle" },
          { url: "/variants/onsa/test.png", label: "Back View", category: "angle" },
          { url: "/images/sofa/pearl-room.jpg", label: "Living Room", category: "interior" },
        ],
        // Editorial grid images below for Pearl
        showcaseImages: [
          { url: "/images/sofa/pearl-interior-1.jpg", caption: "Pearl Boucle in sunlit lounge" },
          { url: "/images/sofa/pearl-detail-1.jpg", caption: "Pearl Boucle weave close-up" },
        ],
      },
      {
        name: "Velvet - Deep Emerald",
        hex: "#23423c",
        image: "/variants/onsa/tes.png",
        gallery: [
          { url: "/variants/onsa/tes.png", label: "Side Profile", category: "angle" },
          { url: "/images/sofa/emerald-back.jpg", label: "Back View", category: "angle" },
          { url: "/images/sofa/emerald-room.jpg", label: "Living Room", category: "interior" },
        ],
        showcaseImages: [
          { url: "/images/sofa/emerald-interior-1.jpg", caption: "Deep Emerald studio showcase" },
        ],
      },
    ],

    // Fallback arrays (used if a color variant doesn't have its own images)
    gallery: [],
    showcaseImages: [],
  },
  "encore": {
    id: "encore",
    category: "Sofas",
    name: "Encore",
    type: "Curved 3-Seat Sofa",
    designer: "Sacha Lakic",
    images: [
      "/Catalogue Images/Sofa Sets/ci7.jpg",
      "/gallery/g11.jpg",
      "/gallery/g12.jpg",
      "/Secondary/007.jpg"
    ],
    swatches: [
      { name: "Techno 2D - Yellow", hex: "#dcb935" },
      { name: "Techno 3D - Cobalt", hex: "#2b4a78" },
      { name: "Techno 4D - Graphite", hex: "#525252" }
    ],
    dimensions: {
      metric: "W. 238 x H. 80 x D. 113 cm",
      imperial: "93.7\"w x 31.5\"h x 44.5\"d",
      list: [
        "Width: 238 cm (93.7\")",
        "Height: 80 cm (31.5\")",
        "Depth: 113 cm (44.5\")"
      ]
    },
    details: "Upholstered in TECHNO 2D, 3D or 4D fabric. Completely hand-made, entirely constructed with bi-density HR polyurethane foam on a solid wood frame. Exceptional comfort and bold design."
  },
  "muave": {
    id: "muave",
    category: "Sofas",
    name: "Muave",
    type: "Curved 3-Seat Sofa",
    designer: "Sacha Lakic",
    images: [
      "/Secondary/ddd.jpg",
      "/Secondary/009.jpg",
      "/Secondary/010.jpg"
    ],
    swatches: [
      { name: "Techno 2D - Yellow", hex: "#dcb935" },
      { name: "Techno 3D - Cobalt", hex: "#2b4a78" },
      { name: "Techno 4D - Graphite", hex: "#525252" }
    ],
    dimensions: {
      metric: "W. 238 x H. 80 x D. 113 cm",
      imperial: "93.7\"w x 31.5\"h x 44.5\"d",
      list: [
        "Width: 238 cm (93.7\")",
        "Height: 80 cm (31.5\")",
        "Depth: 113 cm (44.5\")"
      ]
    },
    details: "Upholstered in TECHNO 2D, 3D or 4D fabric. Completely hand-made, entirely constructed with bi-density HR polyurethane foam on a solid wood frame. Exceptional comfort and bold design."
  },
  "deluxe": {
    id: "deluxe",
    category: "Sofas",
    name: "Deluxe",
    type: "Curved 3-Seat Sofa",
    designer: "Sacha Lakic",
    images: [
      "/Catalogue Images/Sofa Sets/30.jpg",
      "/Secondary/011.jpg",
      "/Secondary/012.jpg"
    ],
    swatches: [
      { name: "Techno 2D - Yellow", hex: "#dcb935" },
      { name: "Techno 3D - Cobalt", hex: "#2b4a78" },
      { name: "Techno 4D - Graphite", hex: "#525252" }
    ],
    dimensions: {
      metric: "W. 238 x H. 80 x D. 113 cm",
      imperial: "93.7\"w x 31.5\"h x 44.5\"d",
      list: [
        "Width: 238 cm (93.7\")",
        "Height: 80 cm (31.5\")",
        "Depth: 113 cm (44.5\")"
      ]
    },
    details: "Upholstered in TECHNO 2D, 3D or 4D fabric. Completely hand-made, entirely constructed with bi-density HR polyurethane foam on a solid wood frame. Exceptional comfort and bold design."
  },
  "coze": {
    id: "coze",
    category: "Sofas",
    name: "Coze",
    type: "Curved 3-Seat Sofa",
    designer: "Sacha Lakic",
    images: [
      "/Secondary/013.jpg",
      "/Secondary/014.jpg",
      "/Secondary/015.jpg"
    ],
    swatches: [
      { name: "Techno 2D - Yellow", hex: "#dcb935" },
      { name: "Techno 3D - Cobalt", hex: "#2b4a78" },
      { name: "Techno 4D - Graphite", hex: "#525252" }
    ],
    dimensions: {
      metric: "W. 238 x H. 80 x D. 113 cm",
      imperial: "93.7\"w x 31.5\"h x 44.5\"d",
      list: [
        "Width: 238 cm (93.7\")",
        "Height: 80 cm (31.5\")",
        "Depth: 113 cm (44.5\")"
      ]
    },
    details: "Upholstered in TECHNO 2D, 3D or 4D fabric. Completely hand-made, entirely constructed with bi-density HR polyurethane foam on a solid wood frame. Exceptional comfort and bold design."
  },
  "trops": {
    id: "trops",
    category: "Sofas",
    name: "Trops",
    type: "Curved 3-Seat Sofa",
    designer: "Sacha Lakic",
    images: [
      "/Catalogue Images/Sofa Sets/ci8.jpg",
      "/Catalogue Images/Sofa Sets/ci11.jpg",
      "/Catalogue Images/Sofa Sets/ci12.jpg",
      "/Secondary/016.jpg"
    ],
    swatches: [
      { name: "Techno 2D - Yellow", hex: "#dcb935" },
      { name: "Techno 3D - Cobalt", hex: "#2b4a78" },
      { name: "Techno 4D - Graphite", hex: "#525252" }
    ],
    dimensions: {
      metric: "W. 238 x H. 80 x D. 113 cm",
      imperial: "93.7\"w x 31.5\"h x 44.5\"d",
      list: [
        "Width: 238 cm (93.7\")",
        "Height: 80 cm (31.5\")",
        "Depth: 113 cm (44.5\")"
      ]
    },
    details: "Upholstered in TECHNO 2D, 3D or 4D fabric. Completely hand-made, entirely constructed with bi-density HR polyurethane foam on a solid wood frame. Exceptional comfort and bold design."
  },
  "sun": {
    id: "sun",
    category: "Sofas",
    name: "Sun",
    type: "Curved 3-Seat Sofa",
    designer: "Sacha Lakic",
    images: [
      "/Catalogue Images/Sofa Sets/110.jpg",
      "/Secondary/017.jpg",
      "/Secondary/018.jpg"
    ],
    swatches: [
      { name: "Techno 2D - Yellow", hex: "#dcb935" },
      { name: "Techno 3D - Cobalt", hex: "#2b4a78" },
      { name: "Techno 4D - Graphite", hex: "#525252" }
    ],
    dimensions: {
      metric: "W. 238 x H. 80 x D. 113 cm",
      imperial: "93.7\"w x 31.5\"h x 44.5\"d",
      list: [
        "Width: 238 cm (93.7\")",
        "Height: 80 cm (31.5\")",
        "Depth: 113 cm (44.5\")"
      ]
    },
    details: "Upholstered in TECHNO 2D, 3D or 4D fabric. Completely hand-made, entirely constructed with bi-density HR polyurethane foam on a solid wood frame. Exceptional comfort and bold design."
  },
  "plain": {
    id: "plain",
    category: "Sofas",
    name: "Plain",
    type: "Curved 3-Seat Sofa",
    designer: "Sacha Lakic",
    images: [
      "/Catalogue Images/Sofa Sets/88.jpg",
      "/Secondary/019.jpg",
      "/Secondary/020.jpg"
    ],
    swatches: [
      { name: "Techno 2D - Yellow", hex: "#dcb935" },
      { name: "Techno 3D - Cobalt", hex: "#2b4a78" },
      { name: "Techno 4D - Graphite", hex: "#525252" }
    ],
    dimensions: {
      metric: "W. 238 x H. 80 x D. 113 cm",
      imperial: "93.7\"w x 31.5\"h x 44.5\"d",
      list: [
        "Width: 238 cm (93.7\")",
        "Height: 80 cm (31.5\")",
        "Depth: 113 cm (44.5\")"
      ]
    },
    details: "Upholstered in TECHNO 2D, 3D or 4D fabric. Completely hand-made, entirely constructed with bi-density HR polyurethane foam on a solid wood frame. Exceptional comfort and bold design."
  },
  "cobalt": {
    id: "cobalt",
    category: "Sofas",
    name: "Cobalt",
    type: "Curved 3-Seat Sofa",
    designer: "Sacha Lakic",
    images: [
      "/Catalogue Images/Sofa Sets/137.jpg",
      "/Secondary/021.jpg",
      "/Secondary/022.jpg"
    ],
    swatches: [
      { name: "Techno 2D - Yellow", hex: "#dcb935" },
      { name: "Techno 3D - Cobalt", hex: "#2b4a78" },
      { name: "Techno 4D - Graphite", hex: "#525252" }
    ],
    dimensions: {
      metric: "W. 238 x H. 80 x D. 113 cm",
      imperial: "93.7\"w x 31.5\"h x 44.5\"d",
      list: [
        "Width: 238 cm (93.7\")",
        "Height: 80 cm (31.5\")",
        "Depth: 113 cm (44.5\")"
      ]
    },
    details: "Upholstered in TECHNO 2D, 3D or 4D fabric. Completely hand-made, entirely constructed with bi-density HR polyurethane foam on a solid wood frame. Exceptional comfort and bold design."
  },
  "matte": {
    id: "matte",
    category: "Sofas",
    name: "Matte",
    type: "Curved 3-Seat Sofa",
    designer: "Sacha Lakic",
    images: [
      "/Catalogue Images/Sofa Sets/89.jpg",
      "/Secondary/025.jpg",
      "/Secondary/026.jpg"
    ],
    swatches: [
      { name: "Techno 2D - Yellow", hex: "#dcb935" },
      { name: "Techno 3D - Cobalt", hex: "#2b4a78" },
      { name: "Techno 4D - Graphite", hex: "#525252" }
    ],
    dimensions: {
      metric: "W. 238 x H. 80 x D. 113 cm",
      imperial: "93.7\"w x 31.5\"h x 44.5\"d",
      list: [
        "Width: 238 cm (93.7\")",
        "Height: 80 cm (31.5\")",
        "Depth: 113 cm (44.5\")"
      ]
    },
    details: "Upholstered in TECHNO 2D, 3D or 4D fabric. Completely hand-made, entirely constructed with bi-density HR polyurethane foam on a solid wood frame. Exceptional comfort and bold design."
  },
  "nature": {
    id: "nature",
    category: "Sofas",
    name: "Nature",
    type: "Curved 3-Seat Sofa",
    designer: "Sacha Lakic",
    images: [
      "/Secondary/029.jpg",
      "/Secondary/030.jpg",
      "/Secondary/031.jpg"
    ],
    swatches: [
      { name: "Techno 2D - Yellow", hex: "#dcb935" },
      { name: "Techno 3D - Cobalt", hex: "#2b4a78" },
      { name: "Techno 4D - Graphite", hex: "#525252" }
    ],
    dimensions: {
      metric: "W. 238 x H. 80 x D. 113 cm",
      imperial: "93.7\"w x 31.5\"h x 44.5\"d",
      list: [
        "Width: 238 cm (93.7\")",
        "Height: 80 cm (31.5\")",
        "Depth: 113 cm (44.5\")"
      ]
    },
    details: "Upholstered in TECHNO 2D, 3D or 4D fabric. Completely hand-made, entirely constructed with bi-density HR polyurethane foam on a solid wood frame. Exceptional comfort and bold design."
  },
  "avant": {
    id: "avant",
    category: "Sofas",
    name: "Avant",
    type: "Curved 3-Seat Sofa",
    designer: "Sacha Lakic",
    images: [
      "/Secondary/032.jpg",
      "/Secondary/033.jpg",
      "/Secondary/034.jpg"
    ],
    swatches: [
      { name: "Techno 2D - Yellow", hex: "#dcb935" },
      { name: "Techno 3D - Cobalt", hex: "#2b4a78" },
      { name: "Techno 4D - Graphite", hex: "#525252" }
    ],
    dimensions: {
      metric: "W. 238 x H. 80 x D. 113 cm",
      imperial: "93.7\"w x 31.5\"h x 44.5\"d",
      list: [
        "Width: 238 cm (93.7\")",
        "Height: 80 cm (31.5\")",
        "Depth: 113 cm (44.5\")"
      ]
    },
    details: "Upholstered in TECHNO 2D, 3D or 4D fabric. Completely hand-made, entirely constructed with bi-density HR polyurethane foam on a solid wood frame. Exceptional comfort and bold design."
  },
  "sky": {
    id: "sky",
    category: "Sofas",
    name: "Sky",
    type: "Curved 3-Seat Sofa",
    designer: "Sacha Lakic",
    images: [
      "/Secondary/035.jpg",
      "/Secondary/036.jpg"
    ],
    swatches: [
      { name: "Techno 2D - Yellow", hex: "#dcb935" },
      { name: "Techno 3D - Cobalt", hex: "#2b4a78" },
      { name: "Techno 4D - Graphite", hex: "#525252" }
    ],
    dimensions: {
      metric: "W. 238 x H. 80 x D. 113 cm",
      imperial: "93.7\"w x 31.5\"h x 44.5\"d",
      list: [
        "Width: 238 cm (93.7\")",
        "Height: 80 cm (31.5\")",
        "Depth: 113 cm (44.5\")"
      ]
    },
    details: "Upholstered in TECHNO 2D, 3D or 4D fabric. Completely hand-made, entirely constructed with bi-density HR polyurethane foam on a solid wood frame. Exceptional comfort and bold design."
  },
  "retro": {
    id: "retro",
    category: "Sofas",
    name: "Retro",
    type: "Curved 3-Seat Sofa",
    designer: "Sacha Lakic",
    images: [
      "/Secondary/037.jpg",
      "/Secondary/038.jpg"
    ],
    swatches: [
      { name: "Techno 2D - Yellow", hex: "#dcb935" },
      { name: "Techno 3D - Cobalt", hex: "#2b4a78" },
      { name: "Techno 4D - Graphite", hex: "#525252" }
    ],
    dimensions: {
      metric: "W. 238 x H. 80 x D. 113 cm",
      imperial: "93.7\"w x 31.5\"h x 44.5\"d",
      list: [
        "Width: 238 cm (93.7\")",
        "Height: 80 cm (31.5\")",
        "Depth: 113 cm (44.5\")"
      ]
    },
    details: "Upholstered in TECHNO 2D, 3D or 4D fabric. Completely hand-made, entirely constructed with bi-density HR polyurethane foam on a solid wood frame. Exceptional comfort and bold design."
  },
  "vip": {
    id: "vip",
    category: "Sofas",
    name: "Vip",
    type: "Curved 3-Seat Sofa",
    designer: "Sacha Lakic",
    images: [
      "/Secondary/039.jpg",
      "/Secondary/040.jpg",
      "/Secondary/041.jpg",
      "/Secondary/042.jpg"
    ],
    swatches: [
      { name: "Techno 2D - Yellow", hex: "#dcb935" },
      { name: "Techno 3D - Cobalt", hex: "#2b4a78" },
      { name: "Techno 4D - Graphite", hex: "#525252" }
    ],
    dimensions: {
      metric: "W. 238 x H. 80 x D. 113 cm",
      imperial: "93.7\"w x 31.5\"h x 44.5\"d",
      list: [
        "Width: 238 cm (93.7\")",
        "Height: 80 cm (31.5\")",
        "Depth: 113 cm (44.5\")"
      ]
    },
    details: "Upholstered in TECHNO 2D, 3D or 4D fabric. Completely hand-made, entirely constructed with bi-density HR polyurethane foam on a solid wood frame. Exceptional comfort and bold design."
  },
  "foam": {
    id: "foam",
    category: "Sofas",
    name: "Foam",
    type: "Curved 3-Seat Sofa",
    designer: "Sacha Lakic",
    images: [
      "/Secondary/043.jpg",
      "/Secondary/044.jpg",
      "/Secondary/045.jpg",
      "/Secondary/046.jpg"
    ],
    swatches: [
      { name: "Techno 2D - Yellow", hex: "#dcb935" },
      { name: "Techno 3D - Cobalt", hex: "#2b4a78" },
      { name: "Techno 4D - Graphite", hex: "#525252" }
    ],
    dimensions: {
      metric: "W. 238 x H. 80 x D. 113 cm",
      imperial: "93.7\"w x 31.5\"h x 44.5\"d",
      list: [
        "Width: 238 cm (93.7\")",
        "Height: 80 cm (31.5\")",
        "Depth: 113 cm (44.5\")"
      ]
    },
    details: "Upholstered in TECHNO 2D, 3D or 4D fabric. Completely hand-made, entirely constructed with bi-density HR polyurethane foam on a solid wood frame. Exceptional comfort and bold design."
  },
  "famy": {
    id: "famy",
    category: "Sofas",
    name: "Famy",
    type: "Curved 3-Seat Sofa",
    designer: "Sacha Lakic",
    images: [
      "/Secondary/047.jpg",
      "/Secondary/048.jpg",
      "/Secondary/049.jpg",
      "/Secondary/049(2).jpg"
    ],
    swatches: [
      { name: "Techno 2D - Yellow", hex: "#dcb935" },
      { name: "Techno 3D - Cobalt", hex: "#2b4a78" },
      { name: "Techno 4D - Graphite", hex: "#525252" }
    ],
    dimensions: {
      metric: "W. 238 x H. 80 x D. 113 cm",
      imperial: "93.7\"w x 31.5\"h x 44.5\"d",
      list: [
        "Width: 238 cm (93.7\")",
        "Height: 80 cm (31.5\")",
        "Depth: 113 cm (44.5\")"
      ]
    },
    details: "Upholstered in TECHNO 2D, 3D or 4D fabric. Completely hand-made, entirely constructed with bi-density HR polyurethane foam on a solid wood frame. Exceptional comfort and bold design."
  },
  "cloud": {
    id: "cloud",
    category: "Sofas",
    name: "Cloud",
    type: "Curved 3-Seat Sofa",
    designer: "Sacha Lakic",
    images: [
      "/Secondary/050.jpg",
      "/Secondary/051.jpg",
      "/Secondary/052.jpg",
      "/Secondary/053.jpg"
    ],
    swatches: [
      { name: "Techno 2D - Yellow", hex: "#dcb935" },
      { name: "Techno 3D - Cobalt", hex: "#2b4a78" },
      { name: "Techno 4D - Graphite", hex: "#525252" }
    ],
    dimensions: {
      metric: "W. 238 x H. 80 x D. 113 cm",
      imperial: "93.7\"w x 31.5\"h x 44.5\"d",
      list: [
        "Width: 238 cm (93.7\")",
        "Height: 80 cm (31.5\")",
        "Depth: 113 cm (44.5\")"
      ]
    },
    details: "Upholstered in TECHNO 2D, 3D or 4D fabric. Completely hand-made, entirely constructed with bi-density HR polyurethane foam on a solid wood frame. Exceptional comfort and bold design."
  },
  "casu": {
    id: "casu",
    category: "Sofas",
    name: "Casu",
    type: "Curved 3-Seat Sofa",
    designer: "Sacha Lakic",
    images: [
      "/Secondary/054.jpg",
      "/Secondary/055.jpg",
      "/Secondary/056.jpg",
      "/Secondary/057.jpg"
    ],
    swatches: [
      { name: "Techno 2D - Yellow", hex: "#dcb935" },
      { name: "Techno 3D - Cobalt", hex: "#2b4a78" },
      { name: "Techno 4D - Graphite", hex: "#525252" }
    ],
    dimensions: {
      metric: "W. 238 x H. 80 x D. 113 cm",
      imperial: "93.7\"w x 31.5\"h x 44.5\"d",
      list: [
        "Width: 238 cm (93.7\")",
        "Height: 80 cm (31.5\")",
        "Depth: 113 cm (44.5\")"
      ]
    },
    details: "Upholstered in TECHNO 2D, 3D or 4D fabric. Completely hand-made, entirely constructed with bi-density HR polyurethane foam on a solid wood frame. Exceptional comfort and bold design."
  },
  "sway": {
    id: "sway",
    category: "Sofas",
    name: "Sway",
    type: "Curved 3-Seat Sofa",
    designer: "Sacha Lakic",
    images: [
      "/Secondary/058.jpg",
      "/Secondary/059.jpg",
      "/Secondary/060.jpg",
      "/Secondary/061.jpg"
    ],
    swatches: [
      { name: "Techno 2D - Yellow", hex: "#dcb935" },
      { name: "Techno 3D - Cobalt", hex: "#2b4a78" },
      { name: "Techno 4D - Graphite", hex: "#525252" }
    ],
    dimensions: {
      metric: "W. 238 x H. 80 x D. 113 cm",
      imperial: "93.7\"w x 31.5\"h x 44.5\"d",
      list: [
        "Width: 238 cm (93.7\")",
        "Height: 80 cm (31.5\")",
        "Depth: 113 cm (44.5\")"
      ]
    },
    details: "Upholstered in TECHNO 2D, 3D or 4D fabric. Completely hand-made, entirely constructed with bi-density HR polyurethane foam on a solid wood frame. Exceptional comfort and bold design."
  },
  "peace": {
    id: "peace",
    category: "Sofas",
    name: "Peace",
    type: "Curved 3-Seat Sofa",
    designer: "Sacha Lakic",
    images: [
      "/Secondary/062.jpg",
      "/Secondary/063.jpg",
      "/Secondary/064.jpg",
      "/Secondary/065.jpg"
    ],
    swatches: [
      { name: "Techno 2D - Yellow", hex: "#dcb935" },
      { name: "Techno 3D - Cobalt", hex: "#2b4a78" },
      { name: "Techno 4D - Graphite", hex: "#525252" }
    ],
    dimensions: {
      metric: "W. 238 x H. 80 x D. 113 cm",
      imperial: "93.7\"w x 31.5\"h x 44.5\"d",
      list: [
        "Width: 238 cm (93.7\")",
        "Height: 80 cm (31.5\")",
        "Depth: 113 cm (44.5\")"
      ]
    },
    details: "Upholstered in TECHNO 2D, 3D or 4D fabric. Completely hand-made, entirely constructed with bi-density HR polyurethane foam on a solid wood frame. Exceptional comfort and bold design."
  },
  "comba": {
    id: "comba",
    category: "Sofas",
    name: "Comba",
    type: "Curved 3-Seat Sofa",
    designer: "Sacha Lakic",
    images: [
      "/Secondary/066.jpg",
      "/Secondary/067.jpg",
      "/Secondary/068.jpg",
      "/Secondary/069.jpg"
    ],
    swatches: [
      { name: "Techno 2D - Yellow", hex: "#dcb935" },
      { name: "Techno 3D - Cobalt", hex: "#2b4a78" },
      { name: "Techno 4D - Graphite", hex: "#525252" }
    ],
    dimensions: {
      metric: "W. 238 x H. 80 x D. 113 cm",
      imperial: "93.7\"w x 31.5\"h x 44.5\"d",
      list: [
        "Width: 238 cm (93.7\")",
        "Height: 80 cm (31.5\")",
        "Depth: 113 cm (44.5\")"
      ]
    },
    details: "Upholstered in TECHNO 2D, 3D or 4D fabric. Completely hand-made, entirely constructed with bi-density HR polyurethane foam on a solid wood frame. Exceptional comfort and bold design."
  },
  "musta": {
    id: "musta",
    category: "Sofas",
    name: "Musta",
    type: "Curved 3-Seat Sofa",
    designer: "Sacha Lakic",
    images: [
      "/Secondary/070.jpg",
      "/Secondary/071.jpg",
      "/Secondary/072.jpg",
      "/Secondary/073.jpg",
      "/Secondary/074.jpg"
    ],
    swatches: [
      { name: "Techno 2D - Yellow", hex: "#dcb935" },
      { name: "Techno 3D - Cobalt", hex: "#2b4a78" },
      { name: "Techno 4D - Graphite", hex: "#525252" }
    ],
    dimensions: {
      metric: "W. 238 x H. 80 x D. 113 cm",
      imperial: "93.7\"w x 31.5\"h x 44.5\"d",
      list: [
        "Width: 238 cm (93.7\")",
        "Height: 80 cm (31.5\")",
        "Depth: 113 cm (44.5\")"
      ]
    },
    details: "Upholstered in TECHNO 2D, 3D or 4D fabric. Completely hand-made, entirely constructed with bi-density HR polyurethane foam on a solid wood frame. Exceptional comfort and bold design."
  },
  "baw": {
    id: "baw",
    category: "Sofas",
    name: "Baw",
    type: "Curved 3-Seat Sofa",
    designer: "Sacha Lakic",
    images: [
      "/Secondary/075.jpg",
      "/Secondary/076.jpg",
      "/Secondary/077.jpg",
      "/Secondary/078.jpg"
    ],
    swatches: [
      { name: "Techno 2D - Yellow", hex: "#dcb935" },
      { name: "Techno 3D - Cobalt", hex: "#2b4a78" },
      { name: "Techno 4D - Graphite", hex: "#525252" }
    ],
    dimensions: {
      metric: "W. 238 x H. 80 x D. 113 cm",
      imperial: "93.7\"w x 31.5\"h x 44.5\"d",
      list: [
        "Width: 238 cm (93.7\")",
        "Height: 80 cm (31.5\")",
        "Depth: 113 cm (44.5\")"
      ]
    },
    details: "Upholstered in TECHNO 2D, 3D or 4D fabric. Completely hand-made, entirely constructed with bi-density HR polyurethane foam on a solid wood frame. Exceptional comfort and bold design."
  },
  "tide": {
    id: "tide",
    category: "Sofas",
    name: "Tide",
    type: "Curved 3-Seat Sofa",
    designer: "Sacha Lakic",
    images: [
      "/Secondary/079.jpg",
      "/Secondary/080.jpg",
      "/Secondary/081.jpg",
      "/Secondary/082.jpg",
      "/Secondary/083.jpg"
    ],
    swatches: [
      { name: "Techno 2D - Yellow", hex: "#dcb935" },
      { name: "Techno 3D - Cobalt", hex: "#2b4a78" },
      { name: "Techno 4D - Graphite", hex: "#525252" }
    ],
    dimensions: {
      metric: "W. 238 x H. 80 x D. 113 cm",
      imperial: "93.7\"w x 31.5\"h x 44.5\"d",
      list: [
        "Width: 238 cm (93.7\")",
        "Height: 80 cm (31.5\")",
        "Depth: 113 cm (44.5\")"
      ]
    },
    details: "Upholstered in TECHNO 2D, 3D or 4D fabric. Completely hand-made, entirely constructed with bi-density HR polyurethane foam on a solid wood frame. Exceptional comfort and bold design."
  },
  "ancie": {
    id: "ancie",
    category: "Sofas",
    name: "Ancie",
    type: "Curved 3-Seat Sofa",
    designer: "Sacha Lakic",
    images: [
      "/Secondary/084.jpg",
      "/Secondary/085.jpg",
      "/Secondary/086.jpg",
      "/Secondary/087.jpg"
    ],
    swatches: [
      { name: "Techno 2D - Yellow", hex: "#dcb935" },
      { name: "Techno 3D - Cobalt", hex: "#2b4a78" },
      { name: "Techno 4D - Graphite", hex: "#525252" }
    ],
    dimensions: {
      metric: "W. 238 x H. 80 x D. 113 cm",
      imperial: "93.7\"w x 31.5\"h x 44.5\"d",
      list: [
        "Width: 238 cm (93.7\")",
        "Height: 80 cm (31.5\")",
        "Depth: 113 cm (44.5\")"
      ]
    },
    details: "Upholstered in TECHNO 2D, 3D or 4D fabric. Completely hand-made, entirely constructed with bi-density HR polyurethane foam on a solid wood frame. Exceptional comfort and bold design."
  },
  "neat": {
    id: "neat",
    category: "Sofas",
    name: "Neat",
    type: "Curved 3-Seat Sofa",
    designer: "Sacha Lakic",
    images: [
      "/Secondary/088.jpg",
      "/Secondary/089.jpg",
      "/Secondary/090.jpg",
      "/Secondary/091.jpg"
    ],
    swatches: [
      { name: "Techno 2D - Yellow", hex: "#dcb935" },
      { name: "Techno 3D - Cobalt", hex: "#2b4a78" },
      { name: "Techno 4D - Graphite", hex: "#525252" }
    ],
    dimensions: {
      metric: "W. 238 x H. 80 x D. 113 cm",
      imperial: "93.7\"w x 31.5\"h x 44.5\"d",
      list: [
        "Width: 238 cm (93.7\")",
        "Height: 80 cm (31.5\")",
        "Depth: 113 cm (44.5\")"
      ]
    },
    details: "Upholstered in TECHNO 2D, 3D or 4D fabric. Completely hand-made, entirely constructed with bi-density HR polyurethane foam on a solid wood frame. Exceptional comfort and bold design."
  },
  "grace": {
    id: "grace",
    category: "Sofas",
    name: "Grace",
    type: "Curved 3-Seat Sofa",
    designer: "Sacha Lakic",
    images: [
      "/Secondary/092.jpg",
      "/Secondary/093.jpg",
      "/Secondary/094.jpg",
      "/Secondary/095.jpg"
    ],
    swatches: [
      { name: "Techno 2D - Yellow", hex: "#dcb935" },
      { name: "Techno 3D - Cobalt", hex: "#2b4a78" },
      { name: "Techno 4D - Graphite", hex: "#525252" }
    ],
    dimensions: {
      metric: "W. 238 x H. 80 x D. 113 cm",
      imperial: "93.7\"w x 31.5\"h x 44.5\"d",
      list: [
        "Width: 238 cm (93.7\")",
        "Height: 80 cm (31.5\")",
        "Depth: 113 cm (44.5\")"
      ]
    },
    details: "Upholstered in TECHNO 2D, 3D or 4D fabric. Completely hand-made, entirely constructed with bi-density HR polyurethane foam on a solid wood frame. Exceptional comfort and bold design."
  },
  "smoth": {
    id: "smoth",
    category: "Sofas",
    name: "Smoth",
    type: "Curved 3-Seat Sofa",
    designer: "Sacha Lakic",
    images: [
      "/Secondary/096.jpg",
      "/Secondary/097.jpg",
      "/Secondary/098.jpg",
      "/Secondary/099.jpg"
    ],
    swatches: [
      { name: "Techno 2D - Yellow", hex: "#dcb935" },
      { name: "Techno 3D - Cobalt", hex: "#2b4a78" },
      { name: "Techno 4D - Graphite", hex: "#525252" }
    ],
    dimensions: {
      metric: "W. 238 x H. 80 x D. 113 cm",
      imperial: "93.7\"w x 31.5\"h x 44.5\"d",
      list: [
        "Width: 238 cm (93.7\")",
        "Height: 80 cm (31.5\")",
        "Depth: 113 cm (44.5\")"
      ]
    },
    details: "Upholstered in TECHNO 2D, 3D or 4D fabric. Completely hand-made, entirely constructed with bi-density HR polyurethane foam on a solid wood frame. Exceptional comfort and bold design."
  },
  "modulo": {
    id: "modulo",
    category: "Sofas",
    name: "Modulo",
    type: "Curved 3-Seat Sofa",
    designer: "Sacha Lakic",
    images: [
      "/Secondary/100.jpg",
      "/Secondary/101.jpg",
      "/Secondary/102.jpg",
      "/Secondary/103.jpg"
    ],
    swatches: [
      { name: "Techno 2D - Yellow", hex: "#dcb935" },
      { name: "Techno 3D - Cobalt", hex: "#2b4a78" },
      { name: "Techno 4D - Graphite", hex: "#525252" }
    ],
    dimensions: {
      metric: "W. 238 x H. 80 x D. 113 cm",
      imperial: "93.7\"w x 31.5\"h x 44.5\"d",
      list: [
        "Width: 238 cm (93.7\")",
        "Height: 80 cm (31.5\")",
        "Depth: 113 cm (44.5\")"
      ]
    },
    details: "Upholstered in TECHNO 2D, 3D or 4D fabric. Completely hand-made, entirely constructed with bi-density HR polyurethane foam on a solid wood frame. Exceptional comfort and bold design."
  },
  "matre": {
    id: "matre",
    category: "Sofas",
    name: "Matre",
    type: "Curved 3-Seat Sofa",
    designer: "Sacha Lakic",
    images: [
      "/Secondary/104.jpg",
      "/Secondary/105.jpg",
      "/Secondary/106.jpg",
      "/Secondary/107.jpg"
    ],
    swatches: [
      { name: "Techno 2D - Yellow", hex: "#dcb935" },
      { name: "Techno 3D - Cobalt", hex: "#2b4a78" },
      { name: "Techno 4D - Graphite", hex: "#525252" }
    ],
    dimensions: {
      metric: "W. 238 x H. 80 x D. 113 cm",
      imperial: "93.7\"w x 31.5\"h x 44.5\"d",
      list: [
        "Width: 238 cm (93.7\")",
        "Height: 80 cm (31.5\")",
        "Depth: 113 cm (44.5\")"
      ]
    },
    details: "Upholstered in TECHNO 2D, 3D or 4D fabric. Completely hand-made, entirely constructed with bi-density HR polyurethane foam on a solid wood frame. Exceptional comfort and bold design."
  },
  "finn": {
    id: "finn",
    category: "Sofas",
    name: "Finn",
    type: "Curved 3-Seat Sofa",
    designer: "Sacha Lakic",
    images: [
      "/Secondary/108.jpg",
      "/Secondary/109.jpg",
      "/Secondary/110.jpg",
      "/Secondary/111.jpg"
    ],
    swatches: [
      { name: "Techno 2D - Yellow", hex: "#dcb935" },
      { name: "Techno 3D - Cobalt", hex: "#2b4a78" },
      { name: "Techno 4D - Graphite", hex: "#525252" }
    ],
    dimensions: {
      metric: "W. 238 x H. 80 x D. 113 cm",
      imperial: "93.7\"w x 31.5\"h x 44.5\"d",
      list: [
        "Width: 238 cm (93.7\")",
        "Height: 80 cm (31.5\")",
        "Depth: 113 cm (44.5\")"
      ]
    },
    details: "Upholstered in TECHNO 2D, 3D or 4D fabric. Completely hand-made, entirely constructed with bi-density HR polyurethane foam on a solid wood frame. Exceptional comfort and bold design."
  },



  "bed-alpha": {
    id: "bed-alpha",
    category: "Beds",
    name: "Alpha",
    type: "Modular Bed System",
    designer: "Sacha Lakic",
    images: [
      "/Catalogue Images/Bed Sets/178.jpg",
      "/gallery/179.jpg",
      "/Secondary/008.jpg"
    ],
    swatches: [
      { name: "Techno 2D - Yellow", hex: "#dcb935" },
      { name: "Techno 3D - Cobalt", hex: "#2b4a78" },
      { name: "Techno 4D - Graphite", hex: "#525252" }
    ],
    dimensions: {
      metric: "W. 238 x H. 80 x D. 113 cm",
      imperial: "93.7\"w x 31.5\"h x 44.5\"d",
      list: [
        "Width: 238 cm (93.7\")",
        "Height: 80 cm (31.5\")",
        "Depth: 113 cm (44.5\")"
      ]
    },
    details: "Upholstered in TECHNO 2D, 3D or 4D fabric. Completely hand-made, entirely constructed with bi-density HR polyurethane foam on a solid wood frame. Exceptional comfort and bold design."
  },
  "bed-luxe": {
    id: "bed-luxe",
    category: "Beds",
    name: "Luxe",
    type: "Modular Bed System",
    designer: "Sacha Lakic",
    images: [
      "/Secondary/b1.jpg",
      "/Secondary/b2.jpg",
      "/Secondary/b3.jpg",
      "/Secondary/b4.jpg"
    ],
    swatches: [
      { name: "Techno 2D - Yellow", hex: "#dcb935" },
      { name: "Techno 3D - Cobalt", hex: "#2b4a78" },
      { name: "Techno 4D - Graphite", hex: "#525252" }
    ],
    dimensions: {
      metric: "W. 238 x H. 80 x D. 113 cm",
      imperial: "93.7\"w x 31.5\"h x 44.5\"d",
      list: [
        "Width: 238 cm (93.7\")",
        "Height: 80 cm (31.5\")",
        "Depth: 113 cm (44.5\")"
      ]
    },
    details: "Upholstered in TECHNO 2D, 3D or 4D fabric. Completely hand-made, entirely constructed with bi-density HR polyurethane foam on a solid wood frame. Exceptional comfort and bold design."
  },
  "nod": {
    id: "nod",
    category: "Beds",
    name: "Nod",
    type: "Modular Bed System",
    designer: "Sacha Lakic",
    images: [
      "/Secondary/b5.jpg",
      "/Secondary/b6.jpg",
      "/Secondary/b7.jpg",
      "/Secondary/b8.jpg"
    ],
    swatches: [
      { name: "Techno 2D - Yellow", hex: "#dcb935" },
      { name: "Techno 3D - Cobalt", hex: "#2b4a78" },
      { name: "Techno 4D - Graphite", hex: "#525252" }
    ],
    dimensions: {
      metric: "W. 238 x H. 80 x D. 113 cm",
      imperial: "93.7\"w x 31.5\"h x 44.5\"d",
      list: [
        "Width: 238 cm (93.7\")",
        "Height: 80 cm (31.5\")",
        "Depth: 113 cm (44.5\")"
      ]
    },
    details: "Upholstered in TECHNO 2D, 3D or 4D fabric. Completely hand-made, entirely constructed with bi-density HR polyurethane foam on a solid wood frame. Exceptional comfort and bold design."
  },
  "grizz": {
    id: "grizz",
    category: "Beds",
    name: "Grizz",
    type: "Modular Bed System",
    designer: "Sacha Lakic",
    images: [
      "/Secondary/b9.jpg",
      "/Secondary/b10.jpg",
      "/Secondary/b11.jpg",
      "/Secondary/b12.jpg",
      "/Secondary/b13.jpg",
      "/Secondary/b14.jpg"
    ],
    swatches: [
      { name: "Techno 2D - Yellow", hex: "#dcb935" },
      { name: "Techno 3D - Cobalt", hex: "#2b4a78" },
      { name: "Techno 4D - Graphite", hex: "#525252" }
    ],
    dimensions: {
      metric: "W. 238 x H. 80 x D. 113 cm",
      imperial: "93.7\"w x 31.5\"h x 44.5\"d",
      list: [
        "Width: 238 cm (93.7\")",
        "Height: 80 cm (31.5\")",
        "Depth: 113 cm (44.5\")"
      ]
    },
    details: "Upholstered in TECHNO 2D, 3D or 4D fabric. Completely hand-made, entirely constructed with bi-density HR polyurethane foam on a solid wood frame. Exceptional comfort and bold design."
  },
  "mod": {
    id: "mod",
    category: "Beds",
    name: "Mod",
    type: "Modular Bed System",
    designer: "Sacha Lakic",
    images: [
      "/Secondary/b15.jpg",
      "/Secondary/b16.jpg",
      "/Secondary/b17.jpg",
      "/Secondary/b18.jpg",
      "/Secondary/b19.jpg"
    ],
    swatches: [
      { name: "Techno 2D - Yellow", hex: "#dcb935" },
      { name: "Techno 3D - Cobalt", hex: "#2b4a78" },
      { name: "Techno 4D - Graphite", hex: "#525252" }
    ],
    dimensions: {
      metric: "W. 238 x H. 80 x D. 113 cm",
      imperial: "93.7\"w x 31.5\"h x 44.5\"d",
      list: [
        "Width: 238 cm (93.7\")",
        "Height: 80 cm (31.5\")",
        "Depth: 113 cm (44.5\")"
      ]
    },
    details: "Upholstered in TECHNO 2D, 3D or 4D fabric. Completely hand-made, entirely constructed with bi-density HR polyurethane foam on a solid wood frame. Exceptional comfort and bold design."
  },
  "arctic": {
    id: "arctic",
    category: "Beds",
    name: "Arctic",
    type: "Modular Bed System",
    designer: "Sacha Lakic",
    images: [
      "/Secondary/b20.jpg",
      "/Secondary/b21.jpg",
      "/Secondary/b22.jpg",
      "/Secondary/b23.jpg",
      "/Secondary/b24.jpg"
    ],
    swatches: [
      { name: "Techno 2D - Yellow", hex: "#dcb935" },
      { name: "Techno 3D - Cobalt", hex: "#2b4a78" },
      { name: "Techno 4D - Graphite", hex: "#525252" }
    ],
    dimensions: {
      metric: "W. 238 x H. 80 x D. 113 cm",
      imperial: "93.7\"w x 31.5\"h x 44.5\"d",
      list: [
        "Width: 238 cm (93.7\")",
        "Height: 80 cm (31.5\")",
        "Depth: 113 cm (44.5\")"
      ]
    },
    details: "Upholstered in TECHNO 2D, 3D or 4D fabric. Completely hand-made, entirely constructed with bi-density HR polyurethane foam on a solid wood frame. Exceptional comfort and bold design."
  },
  "forest": {
    id: "forest",
    category: "Beds",
    name: "Forest",
    type: "Modular Bed System",
    designer: "Sacha Lakic",
    images: [
      "/Secondary/b25.jpg",
      "/Secondary/b26.jpg",
      "/Secondary/b27.jpg",
      "/Secondary/b28.jpg",
      "/Secondary/b29.jpg"
    ],
    swatches: [
      { name: "Techno 2D - Yellow", hex: "#dcb935" },
      { name: "Techno 3D - Cobalt", hex: "#2b4a78" },
      { name: "Techno 4D - Graphite", hex: "#525252" }
    ],
    dimensions: {
      metric: "W. 238 x H. 80 x D. 113 cm",
      imperial: "93.7\"w x 31.5\"h x 44.5\"d",
      list: [
        "Width: 238 cm (93.7\")",
        "Height: 80 cm (31.5\")",
        "Depth: 113 cm (44.5\")"
      ]
    },
    details: "Upholstered in TECHNO 2D, 3D or 4D fabric. Completely hand-made, entirely constructed with bi-density HR polyurethane foam on a solid wood frame. Exceptional comfort and bold design."
  },
  "star": {
    id: "star",
    category: "Beds",
    name: "Star",
    type: "Modular Bed System",
    designer: "Sacha Lakic",
    images: [
      "/Secondary/b30.jpg",
      "/Secondary/b31.jpg",
      "/Secondary/b32.jpg",
      "/Secondary/b33.jpg",
      "/Secondary/b34.jpg",
      "/Secondary/b35.jpg"
    ],
    swatches: [
      { name: "Techno 2D - Yellow", hex: "#dcb935" },
      { name: "Techno 3D - Cobalt", hex: "#2b4a78" },
      { name: "Techno 4D - Graphite", hex: "#525252" }
    ],
    dimensions: {
      metric: "W. 238 x H. 80 x D. 113 cm",
      imperial: "93.7\"w x 31.5\"h x 44.5\"d",
      list: [
        "Width: 238 cm (93.7\")",
        "Height: 80 cm (31.5\")",
        "Depth: 113 cm (44.5\")"
      ]
    },
    details: "Upholstered in TECHNO 2D, 3D or 4D fabric. Completely hand-made, entirely constructed with bi-density HR polyurethane foam on a solid wood frame. Exceptional comfort and bold design."
  },
  "suede": {
    id: "suede",
    category: "Beds",
    name: "Suede",
    type: "Modular Bed System",
    designer: "Sacha Lakic",
    images: [
      "/Secondary/b36.jpg",
      "/Secondary/b37.jpg",
      "/Secondary/b38.jpg",
      "/Secondary/b39.jpg",
      "/Secondary/b40.jpg",
      "/Secondary/b41.jpg"
    ],
    swatches: [
      { name: "Techno 2D - Yellow", hex: "#dcb935" },
      { name: "Techno 3D - Cobalt", hex: "#2b4a78" },
      { name: "Techno 4D - Graphite", hex: "#525252" }
    ],
    dimensions: {
      metric: "W. 238 x H. 80 x D. 113 cm",
      imperial: "93.7\"w x 31.5\"h x 44.5\"d",
      list: [
        "Width: 238 cm (93.7\")",
        "Height: 80 cm (31.5\")",
        "Depth: 113 cm (44.5\")"
      ]
    },
    details: "Upholstered in TECHNO 2D, 3D or 4D fabric. Completely hand-made, entirely constructed with bi-density HR polyurethane foam on a solid wood frame. Exceptional comfort and bold design."
  },
  "merry": {
    id: "merry",
    category: "Beds",
    name: "Merry",
    type: "Modular Bed System",
    designer: "Sacha Lakic",
    images: [
      "/Secondary/b42.jpg",
      "/Secondary/b43.jpg",
      "/Secondary/b44.jpg",
      "/Secondary/b45.jpg",
      "/Secondary/b46.jpg",
      "/Secondary/b47.jpg"
    ],
    swatches: [
      { name: "Techno 2D - Yellow", hex: "#dcb935" },
      { name: "Techno 3D - Cobalt", hex: "#2b4a78" },
      { name: "Techno 4D - Graphite", hex: "#525252" }
    ],
    dimensions: {
      metric: "W. 238 x H. 80 x D. 113 cm",
      imperial: "93.7\"w x 31.5\"h x 44.5\"d",
      list: [
        "Width: 238 cm (93.7\")",
        "Height: 80 cm (31.5\")",
        "Depth: 113 cm (44.5\")"
      ]
    },
    details: "Upholstered in TECHNO 2D, 3D or 4D fabric. Completely hand-made, entirely constructed with bi-density HR polyurethane foam on a solid wood frame. Exceptional comfort and bold design."
  },
  "high": {
    id: "high",
    category: "Beds",
    name: "High",
    type: "Modular Bed System",
    designer: "Sacha Lakic",
    images: [
      "/Secondary/b48.jpg",
      "/Secondary/b49.jpg",
      "/Secondary/b50.jpg",
      "/Secondary/b51.jpg",
      "/Secondary/b52.jpg"
    ],
    swatches: [
      { name: "Techno 2D - Yellow", hex: "#dcb935" },
      { name: "Techno 3D - Cobalt", hex: "#2b4a78" },
      { name: "Techno 4D - Graphite", hex: "#525252" }
    ],
    dimensions: {
      metric: "W. 238 x H. 80 x D. 113 cm",
      imperial: "93.7\"w x 31.5\"h x 44.5\"d",
      list: [
        "Width: 238 cm (93.7\")",
        "Height: 80 cm (31.5\")",
        "Depth: 113 cm (44.5\")"
      ]
    },
    details: "Upholstered in TECHNO 2D, 3D or 4D fabric. Completely hand-made, entirely constructed with bi-density HR polyurethane foam on a solid wood frame. Exceptional comfort and bold design."
  },
  "lit": {
    id: "lit",
    category: "Beds",
    name: "Lit",
    type: "Modular Bed System",
    designer: "Sacha Lakic",
    images: [
      "/Secondary/b53.jpg",
      "/Secondary/b54.jpg",
      "/Secondary/b55.jpg",
      "/Secondary/b56.jpg",
      "/Secondary/b57.jpg",
      "/Secondary/b58.jpg"
    ],
    swatches: [
      { name: "Techno 2D - Yellow", hex: "#dcb935" },
      { name: "Techno 3D - Cobalt", hex: "#2b4a78" },
      { name: "Techno 4D - Graphite", hex: "#525252" }
    ],
    dimensions: {
      metric: "W. 238 x H. 80 x D. 113 cm",
      imperial: "93.7\"w x 31.5\"h x 44.5\"d",
      list: [
        "Width: 238 cm (93.7\")",
        "Height: 80 cm (31.5\")",
        "Depth: 113 cm (44.5\")"
      ]
    },
    details: "Upholstered in TECHNO 2D, 3D or 4D fabric. Completely hand-made, entirely constructed with bi-density HR polyurethane foam on a solid wood frame. Exceptional comfort and bold design."
  },
  "leo": {
    id: "leo",
    category: "Beds",
    name: "Leo",
    type: "Modular Bed System",
    designer: "Sacha Lakic",
    images: [
      "/Secondary/b59.jpg",
      "/Secondary/b60.jpg",
      "/Secondary/b61.jpg",
      "/Secondary/b62.jpg",
      "/Secondary/b63.jpg",
      "/Secondary/b64.jpg"
    ],
    swatches: [
      { name: "Techno 2D - Yellow", hex: "#dcb935" },
      { name: "Techno 3D - Cobalt", hex: "#2b4a78" },
      { name: "Techno 4D - Graphite", hex: "#525252" }
    ],
    dimensions: {
      metric: "W. 238 x H. 80 x D. 113 cm",
      imperial: "93.7\"w x 31.5\"h x 44.5\"d",
      list: [
        "Width: 238 cm (93.7\")",
        "Height: 80 cm (31.5\")",
        "Depth: 113 cm (44.5\")"
      ]
    },
    details: "Upholstered in TECHNO 2D, 3D or 4D fabric. Completely hand-made, entirely constructed with bi-density HR polyurethane foam on a solid wood frame. Exceptional comfort and bold design."
  },
  "shine": {
    id: "shine",
    category: "Beds",
    name: "Shine",
    type: "Modular Bed System",
    designer: "Sacha Lakic",
    images: [
      "/Secondary/b65.jpg",
      "/Secondary/b66.jpg",
      "/Secondary/b67.jpg",
      "/Secondary/b68.jpg",
      "/Secondary/b69.jpg",
      "/Secondary/b70.jpg"
    ],
    swatches: [
      { name: "Techno 2D - Yellow", hex: "#dcb935" },
      { name: "Techno 3D - Cobalt", hex: "#2b4a78" },
      { name: "Techno 4D - Graphite", hex: "#525252" }
    ],
    dimensions: {
      metric: "W. 238 x H. 80 x D. 113 cm",
      imperial: "93.7\"w x 31.5\"h x 44.5\"d",
      list: [
        "Width: 238 cm (93.7\")",
        "Height: 80 cm (31.5\")",
        "Depth: 113 cm (44.5\")"
      ]
    },
    details: "Upholstered in TECHNO 2D, 3D or 4D fabric. Completely hand-made, entirely constructed with bi-density HR polyurethane foam on a solid wood frame. Exceptional comfort and bold design."
  },
  "aqua": {
    id: "aqua",
    category: "Beds",
    name: "Aqua",
    type: "Modular Bed System",
    designer: "Sacha Lakic",
    images: [
      "/Secondary/b71.jpg",
      "/Secondary/b72.jpg",
      "/Secondary/b73.jpg",
      "/Secondary/b74.jpg",
      "/Secondary/b75.jpg",
      "/Secondary/b76.jpg"
    ],
    swatches: [
      { name: "Techno 2D - Yellow", hex: "#dcb935" },
      { name: "Techno 3D - Cobalt", hex: "#2b4a78" },
      { name: "Techno 4D - Graphite", hex: "#525252" }
    ],
    dimensions: {
      metric: "W. 238 x H. 80 x D. 113 cm",
      imperial: "93.7\"w x 31.5\"h x 44.5\"d",
      list: [
        "Width: 238 cm (93.7\")",
        "Height: 80 cm (31.5\")",
        "Depth: 113 cm (44.5\")"
      ]
    },
    details: "Upholstered in TECHNO 2D, 3D or 4D fabric. Completely hand-made, entirely constructed with bi-density HR polyurethane foam on a solid wood frame. Exceptional comfort and bold design."
  },
  "stun": {
    id: "stun",
    category: "Beds",
    name: "Stun",
    type: "Modular Bed System",
    designer: "Sacha Lakic",
    images: [
      "/Secondary/b77.jpg",
      "/Secondary/b78.jpg",
      "/Secondary/b79.jpg",
      "/Secondary/b80.jpg",
      "/Secondary/b81.jpg",
      "/Secondary/b82.jpg"
    ],
    swatches: [
      { name: "Techno 2D - Yellow", hex: "#dcb935" },
      { name: "Techno 3D - Cobalt", hex: "#2b4a78" },
      { name: "Techno 4D - Graphite", hex: "#525252" }
    ],
    dimensions: {
      metric: "W. 238 x H. 80 x D. 113 cm",
      imperial: "93.7\"w x 31.5\"h x 44.5\"d",
      list: [
        "Width: 238 cm (93.7\")",
        "Height: 80 cm (31.5\")",
        "Depth: 113 cm (44.5\")"
      ]
    },
    details: "Upholstered in TECHNO 2D, 3D or 4D fabric. Completely hand-made, entirely constructed with bi-density HR polyurethane foam on a solid wood frame. Exceptional comfort and bold design."
  },
  "seam": {
    id: "seam",
    category: "Beds",
    name: "Seam",
    type: "Modular Bed System",
    designer: "Sacha Lakic",
    images: [
      "/Secondary/b83.jpg",
      "/Secondary/b84.jpg",
      "/Secondary/b85.jpg",
      "/Secondary/b86.jpg",
      "/Secondary/b87.jpg",
      "/Secondary/b88.jpg",
      "/Secondary/b89.jpg"
    ],
    swatches: [
      { name: "Techno 2D - Yellow", hex: "#dcb935" },
      { name: "Techno 3D - Cobalt", hex: "#2b4a78" },
      { name: "Techno 4D - Graphite", hex: "#525252" }
    ],
    dimensions: {
      metric: "W. 238 x H. 80 x D. 113 cm",
      imperial: "93.7\"w x 31.5\"h x 44.5\"d",
      list: [
        "Width: 238 cm (93.7\")",
        "Height: 80 cm (31.5\")",
        "Depth: 113 cm (44.5\")"
      ]
    },
    details: "Upholstered in TECHNO 2D, 3D or 4D fabric. Completely hand-made, entirely constructed with bi-density HR polyurethane foam on a solid wood frame. Exceptional comfort and bold design."
  },
  "everest": {
    id: "everest",
    category: "Beds",
    name: "Everest",
    type: "Modular Bed System",
    designer: "Sacha Lakic",
    images: [
      "/Secondary/b90.jpg",
      "/Secondary/b91.jpg",
      "/Secondary/b92.jpg",
      "/Secondary/b93.jpg",
      "/Secondary/b94.jpg",
      "/Secondary/b95.jpg",
      "/Secondary/b96.jpg",
      "/Secondary/b97.jpg"
    ],
    swatches: [
      { name: "Techno 2D - Yellow", hex: "#dcb935" },
      { name: "Techno 3D - Cobalt", hex: "#2b4a78" },
      { name: "Techno 4D - Graphite", hex: "#525252" }
    ],
    dimensions: {
      metric: "W. 238 x H. 80 x D. 113 cm",
      imperial: "93.7\"w x 31.5\"h x 44.5\"d",
      list: [
        "Width: 238 cm (93.7\")",
        "Height: 80 cm (31.5\")",
        "Depth: 113 cm (44.5\")"
      ]
    },
    details: "Upholstered in TECHNO 2D, 3D or 4D fabric. Completely hand-made, entirely constructed with bi-density HR polyurethane foam on a solid wood frame. Exceptional comfort and bold design."
  },


  "goldy": {
    id: "goldy",
    category: "Sideboards",
    name: "Goldy",
    type: "Sideboard",
    designer: "Sacha Lakic",
    images: [
      "/Secondary/sb1.jpg",
      "/Secondary/sb2.jpg",
      "/Secondary/sb3.jpg",
      "/Secondary/sb4.jpg"
    ],
    swatches: [
      { name: "Techno 2D - Yellow", hex: "#dcb935" },
      { name: "Techno 3D - Cobalt", hex: "#2b4a78" },
      { name: "Techno 4D - Graphite", hex: "#525252" }
    ],
    dimensions: {
      metric: "W. 238 x H. 80 x D. 113 cm",
      imperial: "93.7\"w x 31.5\"h x 44.5\"d",
      list: [
        "Width: 238 cm (93.7\")",
        "Height: 80 cm (31.5\")",
        "Depth: 113 cm (44.5\")"
      ]
    },
    details: "Upholstered in TECHNO 2D, 3D or 4D fabric. Completely hand-made, entirely constructed with bi-density HR polyurethane foam on a solid wood frame. Exceptional comfort and bold design."
  },
  "dots": {
    id: "dots",
    category: "Sideboards",
    name: "Dots",
    type: "Sideboard",
    designer: "Sacha Lakic",
    images: [
      "/Secondary/sb5.jpg",
      "/Secondary/sb6.jpg",
      "/Secondary/sb7.jpg",
      "/Secondary/sb8.jpg"
    ],
    swatches: [
      { name: "Techno 2D - Yellow", hex: "#dcb935" },
      { name: "Techno 3D - Cobalt", hex: "#2b4a78" },
      { name: "Techno 4D - Graphite", hex: "#525252" }
    ],
    dimensions: {
      metric: "W. 238 x H. 80 x D. 113 cm",
      imperial: "93.7\"w x 31.5\"h x 44.5\"d",
      list: [
        "Width: 238 cm (93.7\")",
        "Height: 80 cm (31.5\")",
        "Depth: 113 cm (44.5\")"
      ]
    },
    details: "Upholstered in TECHNO 2D, 3D or 4D fabric. Completely hand-made, entirely constructed with bi-density HR polyurethane foam on a solid wood frame. Exceptional comfort and bold design."
  },
  "lime": {
    id: "lime",
    category: "Sideboards",
    name: "Lime",
    type: "Sideboard",
    designer: "Sacha Lakic",
    images: [
      "/Secondary/sb9.jpg",
      "/Secondary/sb10.jpg",
      "/Secondary/sb11.jpg",
      "/Secondary/sb12.jpg"
    ],
    swatches: [
      { name: "Techno 2D - Yellow", hex: "#dcb935" },
      { name: "Techno 3D - Cobalt", hex: "#2b4a78" },
      { name: "Techno 4D - Graphite", hex: "#525252" }
    ],
    dimensions: {
      metric: "W. 238 x H. 80 x D. 113 cm",
      imperial: "93.7\"w x 31.5\"h x 44.5\"d",
      list: [
        "Width: 238 cm (93.7\")",
        "Height: 80 cm (31.5\")",
        "Depth: 113 cm (44.5\")"
      ]
    },
    details: "Upholstered in TECHNO 2D, 3D or 4D fabric. Completely hand-made, entirely constructed with bi-density HR polyurethane foam on a solid wood frame. Exceptional comfort and bold design."
  },
  "eclipse": {
    id: "eclipse",
    category: "Sideboards",
    name: "Eclipse",
    type: "Sideboard",
    designer: "Sacha Lakic",
    images: [
      "/Secondary/sb13.jpg",
      "/Secondary/sb14.jpg",
      "/Secondary/sb15.jpg",
      "/Secondary/sb16.jpg"
    ],
    swatches: [
      { name: "Techno 2D - Yellow", hex: "#dcb935" },
      { name: "Techno 3D - Cobalt", hex: "#2b4a78" },
      { name: "Techno 4D - Graphite", hex: "#525252" }
    ],
    dimensions: {
      metric: "W. 238 x H. 80 x D. 113 cm",
      imperial: "93.7\"w x 31.5\"h x 44.5\"d",
      list: [
        "Width: 238 cm (93.7\")",
        "Height: 80 cm (31.5\")",
        "Depth: 113 cm (44.5\")"
      ]
    },
    details: "Upholstered in TECHNO 2D, 3D or 4D fabric. Completely hand-made, entirely constructed with bi-density HR polyurethane foam on a solid wood frame. Exceptional comfort and bold design."
  },
  "art": {
    id: "art",
    category: "Sideboards",
    name: "Art",
    type: "Sideboard",
    designer: "Sacha Lakic",
    images: [
      "/Secondary/sb17.jpg",
      "/Secondary/sb18.jpg",
      "/Secondary/sb19.jpg",
      "/Secondary/sb20.jpg"
    ],
    swatches: [
      { name: "Techno 2D - Yellow", hex: "#dcb935" },
      { name: "Techno 3D - Cobalt", hex: "#2b4a78" },
      { name: "Techno 4D - Graphite", hex: "#525252" }
    ],
    dimensions: {
      metric: "W. 238 x H. 80 x D. 113 cm",
      imperial: "93.7\"w x 31.5\"h x 44.5\"d",
      list: [
        "Width: 238 cm (93.7\")",
        "Height: 80 cm (31.5\")",
        "Depth: 113 cm (44.5\")"
      ]
    },
    details: "Upholstered in TECHNO 2D, 3D or 4D fabric. Completely hand-made, entirely constructed with bi-density HR polyurethane foam on a solid wood frame. Exceptional comfort and bold design."
  },
  "black": {
    id: "black",
    category: "Sideboards",
    name: "Black",
    type: "Sideboard",
    designer: "Sacha Lakic",
    images: [
      "/Secondary/sb21.jpg",
      "/Secondary/sb22.jpg",
      "/Secondary/sb23.jpg",
      "/Secondary/sb24.jpg"
    ],
    swatches: [
      { name: "Techno 2D - Yellow", hex: "#dcb935" },
      { name: "Techno 3D - Cobalt", hex: "#2b4a78" },
      { name: "Techno 4D - Graphite", hex: "#525252" }
    ],
    dimensions: {
      metric: "W. 238 x H. 80 x D. 113 cm",
      imperial: "93.7\"w x 31.5\"h x 44.5\"d",
      list: [
        "Width: 238 cm (93.7\")",
        "Height: 80 cm (31.5\")",
        "Depth: 113 cm (44.5\")"
      ]
    },
    details: "Upholstered in TECHNO 2D, 3D or 4D fabric. Completely hand-made, entirely constructed with bi-density HR polyurethane foam on a solid wood frame. Exceptional comfort and bold design."
  },
  "rose": {
    id: "rose",
    category: "Sideboards",
    name: "Rose",
    type: "Sideboard",
    designer: "Sacha Lakic",
    images: [
      "/Secondary/sb25.jpg",
      "/Secondary/sb26.jpg",
      "/Secondary/sb27.jpg",
      "/Secondary/sb28.jpg"
    ],
    swatches: [
      { name: "Techno 2D - Yellow", hex: "#dcb935" },
      { name: "Techno 3D - Cobalt", hex: "#2b4a78" },
      { name: "Techno 4D - Graphite", hex: "#525252" }
    ],
    dimensions: {
      metric: "W. 238 x H. 80 x D. 113 cm",
      imperial: "93.7\"w x 31.5\"h x 44.5\"d",
      list: [
        "Width: 238 cm (93.7\")",
        "Height: 80 cm (31.5\")",
        "Depth: 113 cm (44.5\")"
      ]
    },
    details: "Upholstered in TECHNO 2D, 3D or 4D fabric. Completely hand-made, entirely constructed with bi-density HR polyurethane foam on a solid wood frame. Exceptional comfort and bold design."
  },
  "moon": {
    id: "moon",
    category: "Sideboards",
    name: "Moon",
    type: "Sideboard",
    designer: "Sacha Lakic",
    images: [
      "/Secondary/sb29.jpg",
      "/Secondary/sb30.jpg",
      "/Secondary/sb31.jpg",
      "/Secondary/sb32.jpg"
    ],
    swatches: [
      { name: "Techno 2D - Yellow", hex: "#dcb935" },
      { name: "Techno 3D - Cobalt", hex: "#2b4a78" },
      { name: "Techno 4D - Graphite", hex: "#525252" }
    ],
    dimensions: {
      metric: "W. 238 x H. 80 x D. 113 cm",
      imperial: "93.7\"w x 31.5\"h x 44.5\"d",
      list: [
        "Width: 238 cm (93.7\")",
        "Height: 80 cm (31.5\")",
        "Depth: 113 cm (44.5\")"
      ]
    },
    details: "Upholstered in TECHNO 2D, 3D or 4D fabric. Completely hand-made, entirely constructed with bi-density HR polyurethane foam on a solid wood frame. Exceptional comfort and bold design."
  },
  "moth": {
    id: "moth",
    category: "Sideboards",
    name: "Moth",
    type: "Sideboard",
    designer: "Sacha Lakic",
    images: [
      "/Secondary/sb33.jpg",
      "/Secondary/sb34.jpg",
      "/Secondary/sb35.jpg",
      "/Secondary/sb36.jpg"
    ],
    swatches: [
      { name: "Techno 2D - Yellow", hex: "#dcb935" },
      { name: "Techno 3D - Cobalt", hex: "#2b4a78" },
      { name: "Techno 4D - Graphite", hex: "#525252" }
    ],
    dimensions: {
      metric: "W. 238 x H. 80 x D. 113 cm",
      imperial: "93.7\"w x 31.5\"h x 44.5\"d",
      list: [
        "Width: 238 cm (93.7\")",
        "Height: 80 cm (31.5\")",
        "Depth: 113 cm (44.5\")"
      ]
    },
    details: "Upholstered in TECHNO 2D, 3D or 4D fabric. Completely hand-made, entirely constructed with bi-density HR polyurethane foam on a solid wood frame. Exceptional comfort and bold design."
  },
  "paral": {
    id: "paral",
    category: "Sideboards",
    name: "Paral",
    type: "Sideboard",
    designer: "Sacha Lakic",
    images: [
      "/Secondary/sb37.jpg",
      "/Secondary/sb38.jpg",
      "/Secondary/sb39.jpg",
      "/Secondary/sb40.jpg"
    ],
    swatches: [
      { name: "Techno 2D - Yellow", hex: "#dcb935" },
      { name: "Techno 3D - Cobalt", hex: "#2b4a78" },
      { name: "Techno 4D - Graphite", hex: "#525252" }
    ],
    dimensions: {
      metric: "W. 238 x H. 80 x D. 113 cm",
      imperial: "93.7\"w x 31.5\"h x 44.5\"d",
      list: [
        "Width: 238 cm (93.7\")",
        "Height: 80 cm (31.5\")",
        "Depth: 113 cm (44.5\")"
      ]
    },
    details: "Upholstered in TECHNO 2D, 3D or 4D fabric. Completely hand-made, entirely constructed with bi-density HR polyurethane foam on a solid wood frame. Exceptional comfort and bold design."
  },
  "semi": {
    id: "semi",
    category: "Sideboards",
    name: "Semi",
    type: "Sideboard",
    designer: "Sacha Lakic",
    images: [
      "/Secondary/sb41.jpg",
      "/Secondary/sb42.jpg",
      "/Secondary/sb43.jpg",
      "/Secondary/sb44.jpg"
    ],
    swatches: [
      { name: "Techno 2D - Yellow", hex: "#dcb935" },
      { name: "Techno 3D - Cobalt", hex: "#2b4a78" },
      { name: "Techno 4D - Graphite", hex: "#525252" }
    ],
    dimensions: {
      metric: "W. 238 x H. 80 x D. 113 cm",
      imperial: "93.7\"w x 31.5\"h x 44.5\"d",
      list: [
        "Width: 238 cm (93.7\")",
        "Height: 80 cm (31.5\")",
        "Depth: 113 cm (44.5\")"
      ]
    },
    details: "Upholstered in TECHNO 2D, 3D or 4D fabric. Completely hand-made, entirely constructed with bi-density HR polyurethane foam on a solid wood frame. Exceptional comfort and bold design."
  },
  "royal": {
    id: "royal",
    category: "Sideboards",
    name: "Royal",
    type: "Sideboard",
    designer: "Sacha Lakic",
    images: [
      "/Secondary/sb45.jpg",
      "/Secondary/sb46.jpg",
      "/Secondary/sb47.jpg",
      "/Secondary/sb48.jpg"
    ],
    swatches: [
      { name: "Techno 2D - Yellow", hex: "#dcb935" },
      { name: "Techno 3D - Cobalt", hex: "#2b4a78" },
      { name: "Techno 4D - Graphite", hex: "#525252" }
    ],
    dimensions: {
      metric: "W. 238 x H. 80 x D. 113 cm",
      imperial: "93.7\"w x 31.5\"h x 44.5\"d",
      list: [
        "Width: 238 cm (93.7\")",
        "Height: 80 cm (31.5\")",
        "Depth: 113 cm (44.5\")"
      ]
    },
    details: "Upholstered in TECHNO 2D, 3D or 4D fabric. Completely hand-made, entirely constructed with bi-density HR polyurethane foam on a solid wood frame. Exceptional comfort and bold design."
  },
  "vince": {
    id: "vince",
    category: "Sideboards",
    name: "Vince",
    type: "Sideboard",
    designer: "Sacha Lakic",
    images: [
      "/Secondary/sb49.jpg",
      "/Secondary/sb50.jpg",
      "/Secondary/sb51.jpg",
      "/Secondary/sb52.jpg",
      "/Secondary/sb53.jpg"
    ],
    swatches: [
      { name: "Techno 2D - Yellow", hex: "#dcb935" },
      { name: "Techno 3D - Cobalt", hex: "#2b4a78" },
      { name: "Techno 4D - Graphite", hex: "#525252" }
    ],
    dimensions: {
      metric: "W. 238 x H. 80 x D. 113 cm",
      imperial: "93.7\"w x 31.5\"h x 44.5\"d",
      list: [
        "Width: 238 cm (93.7\")",
        "Height: 80 cm (31.5\")",
        "Depth: 113 cm (44.5\")"
      ]
    },
    details: "Upholstered in TECHNO 2D, 3D or 4D fabric. Completely hand-made, entirely constructed with bi-density HR polyurethane foam on a solid wood frame. Exceptional comfort and bold design."
  },
  "stripe": {
    id: "stripe",
    category: "Sideboards",
    name: "Stripe",
    type: "Sideboard",
    designer: "Sacha Lakic",
    images: [
      "/Secondary/sb54.jpg",
      "/Secondary/sb55.jpg",
      "/Secondary/sb56.jpg",
      "/Secondary/sb57.jpg",
      "/Secondary/sb58.jpg"
    ],
    swatches: [
      { name: "Techno 2D - Yellow", hex: "#dcb935" },
      { name: "Techno 3D - Cobalt", hex: "#2b4a78" },
      { name: "Techno 4D - Graphite", hex: "#525252" }
    ],
    dimensions: {
      metric: "W. 238 x H. 80 x D. 113 cm",
      imperial: "93.7\"w x 31.5\"h x 44.5\"d",
      list: [
        "Width: 238 cm (93.7\")",
        "Height: 80 cm (31.5\")",
        "Depth: 113 cm (44.5\")"
      ]
    },
    details: "Upholstered in TECHNO 2D, 3D or 4D fabric. Completely hand-made, entirely constructed with bi-density HR polyurethane foam on a solid wood frame. Exceptional comfort and bold design."
  },
  "buck": {
    id: "buck",
    category: "Sideboards",
    name: "Buck",
    type: "Sideboard",
    designer: "Sacha Lakic",
    images: [
      "/Secondary/sb59.jpg",
      "/Secondary/sb60.jpg",
      "/Secondary/sb61.jpg",
      "/Secondary/sb62.jpg"
    ],
    swatches: [
      { name: "Techno 2D - Yellow", hex: "#dcb935" },
      { name: "Techno 3D - Cobalt", hex: "#2b4a78" },
      { name: "Techno 4D - Graphite", hex: "#525252" }
    ],
    dimensions: {
      metric: "W. 238 x H. 80 x D. 113 cm",
      imperial: "93.7\"w x 31.5\"h x 44.5\"d",
      list: [
        "Width: 238 cm (93.7\")",
        "Height: 80 cm (31.5\")",
        "Depth: 113 cm (44.5\")"
      ]
    },
    details: "Upholstered in TECHNO 2D, 3D or 4D fabric. Completely hand-made, entirely constructed with bi-density HR polyurethane foam on a solid wood frame. Exceptional comfort and bold design."
  },

  "stoneage": {
    id: "stoneage",
    category: "Coffee Tables",
    name: "Stone Age",
    type: "Coffee Table",
    designer: "Sacha Lakic",
    images: [
      "/Secondary/ct1.jpg",
      "/Secondary/ct2.jpg",
      "/Secondary/ct3.jpg",
      "/Secondary/ct4.jpg"
    ],
    swatches: [
      { name: "Techno 2D - Yellow", hex: "#dcb935" },
      { name: "Techno 3D - Cobalt", hex: "#2b4a78" },
      { name: "Techno 4D - Graphite", hex: "#525252" }
    ],
    dimensions: {
      metric: "W. 238 x H. 80 x D. 113 cm",
      imperial: "93.7\"w x 31.5\"h x 44.5\"d",
      list: [
        "Width: 238 cm (93.7\")",
        "Height: 80 cm (31.5\")",
        "Depth: 113 cm (44.5\")"
      ]
    },
    details: "Upholstered in TECHNO 2D, 3D or 4D fabric. Completely hand-made, entirely constructed with bi-density HR polyurethane foam on a solid wood frame. Exceptional comfort and bold design."
  },
  "freestyle": {
    id: "freestyle",
    category: "Coffee Tables",
    name: "Freestyle",
    type: "Coffee Table",
    designer: "Sacha Lakic",
    images: [
      "/Secondary/ct5.jpg",
      "/Secondary/ct6.jpg",
      "/Secondary/ct7.jpg",
      "/Secondary/ct8.jpg",
      "/Secondary/ct9.jpg",
      "/Secondary/ct10.jpg"
    ],
    swatches: [
      { name: "Techno 2D - Yellow", hex: "#dcb935" },
      { name: "Techno 3D - Cobalt", hex: "#2b4a78" },
      { name: "Techno 4D - Graphite", hex: "#525252" }
    ],
    dimensions: {
      metric: "W. 238 x H. 80 x D. 113 cm",
      imperial: "93.7\"w x 31.5\"h x 44.5\"d",
      list: [
        "Width: 238 cm (93.7\")",
        "Height: 80 cm (31.5\")",
        "Depth: 113 cm (44.5\")"
      ]
    },
    details: "Upholstered in TECHNO 2D, 3D or 4D fabric. Completely hand-made, entirely constructed with bi-density HR polyurethane foam on a solid wood frame. Exceptional comfort and bold design."
  },


  "alpha": {
    id: "alpha",
    category: "Dining Tables",
    name: "Alpha",
    type: "Dining Table",
    designer: "Sacha Lakic",
    images: [
      "/Secondary/dt1.jpg",
      "/Secondary/dt2.jpg",
      "/Secondary/dt3.jpg",
      "/Secondary/dt4.jpg",
      "/Secondary/dt5.jpg",
      "/Secondary/dt6.jpg",
      "/Secondary/dt7.jpg",
      "/Secondary/dt8.jpg",
      "/Secondary/dt9.jpg",
      "/Secondary/dt10.jpg",
      "/Secondary/dt11.jpg"
    ],
    swatches: [
      { name: "Techno 2D - Yellow", hex: "#dcb935" },
      { name: "Techno 3D - Cobalt", hex: "#2b4a78" },
      { name: "Techno 4D - Graphite", hex: "#525252" }
    ],
    dimensions: {
      metric: "W. 238 x H. 80 x D. 113 cm",
      imperial: "93.7\"w x 31.5\"h x 44.5\"d",
      list: [
        "Width: 238 cm (93.7\")",
        "Height: 80 cm (31.5\")",
        "Depth: 113 cm (44.5\")"
      ]
    },
    details: "Upholstered in TECHNO 2D, 3D or 4D fabric. Completely hand-made, entirely constructed with bi-density HR polyurethane foam on a solid wood frame. Exceptional comfort and bold design."
  },
  "buu": {
    id: "buu",
    category: "Dining Tables",
    name: "Buu",
    type: "Dining Table",
    designer: "Sacha Lakic",
    images: [
      "/Secondary/dt12.jpg",
      "/Secondary/dt13.jpg",
      "/Secondary/dt14.jpg",
      "/Secondary/dt15.jpg",
      "/Secondary/dt16.jpg",
      "/Secondary/dt17.jpg",
      "/Secondary/dt18.jpg",
      "/Secondary/dt19.jpg",
      "/Secondary/dt20.jpg",
      "/Secondary/dt21.jpg",
      "/Secondary/dt22.jpg"
    ],
    swatches: [
      { name: "Techno 2D - Yellow", hex: "#dcb935" },
      { name: "Techno 3D - Cobalt", hex: "#2b4a78" },
      { name: "Techno 4D - Graphite", hex: "#525252" }
    ],
    dimensions: {
      metric: "W. 238 x H. 80 x D. 113 cm",
      imperial: "93.7\"w x 31.5\"h x 44.5\"d",
      list: [
        "Width: 238 cm (93.7\")",
        "Height: 80 cm (31.5\")",
        "Depth: 113 cm (44.5\")"
      ]
    },
    details: "Upholstered in TECHNO 2D, 3D or 4D fabric. Completely hand-made, entirely constructed with bi-density HR polyurethane foam on a solid wood frame. Exceptional comfort and bold design."
  },
  "resine": {
    id: "resine",
    category: "Dining Tables",
    name: "Resine",
    type: "Dining Table",
    designer: "Sacha Lakic",
    images: [
      "/Secondary/dt23.jpg",
      "/Secondary/dt24.jpg",
      "/Secondary/dt25.jpg",
      "/Secondary/dt26.jpg",
      "/Secondary/dt27.jpg",
      "/Secondary/dt28.jpg",
      "/Secondary/dt29.jpg",
      "/Secondary/dt30.jpg",
      "/Secondary/dt31.jpg",
      "/Secondary/dt32.jpg",
      "/Secondary/dt33.jpg",
      "/Secondary/dt34.jpg",
      "/Secondary/dt35.jpg"
    ],
    swatches: [
      { name: "Techno 2D - Yellow", hex: "#dcb935" },
      { name: "Techno 3D - Cobalt", hex: "#2b4a78" },
      { name: "Techno 4D - Graphite", hex: "#525252" }
    ],
    dimensions: {
      metric: "W. 238 x H. 80 x D. 113 cm",
      imperial: "93.7\"w x 31.5\"h x 44.5\"d",
      list: [
        "Width: 238 cm (93.7\")",
        "Height: 80 cm (31.5\")",
        "Depth: 113 cm (44.5\")"
      ]
    },
    details: "Upholstered in TECHNO 2D, 3D or 4D fabric. Completely hand-made, entirely constructed with bi-density HR polyurethane foam on a solid wood frame. Exceptional comfort and bold design."
  },
  "holwind": {
    id: "holwind",
    category: "Dining Tables",
    name: "Holwind",
    type: "Dining Table",
    designer: "Sacha Lakic",
    images: [
      "/Secondary/dt36.jpg",
      "/Secondary/dt37.jpg",
      "/Secondary/dt38.jpg",
      "/Secondary/dt39.jpg",
      "/Secondary/dt40.jpg",
      "/Secondary/dt41.jpg",
      "/Secondary/dt42.jpg",
      "/Secondary/dt43.jpg",
      "/Secondary/dt44.jpg",
      "/Secondary/dt45.jpg"
    ],
    swatches: [
      { name: "Techno 2D - Yellow", hex: "#dcb935" },
      { name: "Techno 3D - Cobalt", hex: "#2b4a78" },
      { name: "Techno 4D - Graphite", hex: "#525252" }
    ],
    dimensions: {
      metric: "W. 238 x H. 80 x D. 113 cm",
      imperial: "93.7\"w x 31.5\"h x 44.5\"d",
      list: [
        "Width: 238 cm (93.7\")",
        "Height: 80 cm (31.5\")",
        "Depth: 113 cm (44.5\")"
      ]
    },
    details: "Upholstered in TECHNO 2D, 3D or 4D fabric. Completely hand-made, entirely constructed with bi-density HR polyurethane foam on a solid wood frame. Exceptional comfort and bold design."
  },
  "golace": {
    id: "golace",
    category: "Dining Tables",
    name: "Golace",
    type: "Dining Table",
    designer: "Sacha Lakic",
    images: [
      "/Secondary/dt46.jpg",
      "/Secondary/dt47.jpg",
      "/Secondary/dt48.jpg",
      "/Secondary/dt49.jpg",
      "/Secondary/dt50.jpg",
      "/Secondary/dt51.jpg",
      "/Secondary/dt52.jpg",
      "/Secondary/dt53.jpg",
      "/Secondary/dt54.jpg"
    ],
    swatches: [
      { name: "Techno 2D - Yellow", hex: "#dcb935" },
      { name: "Techno 3D - Cobalt", hex: "#2b4a78" },
      { name: "Techno 4D - Graphite", hex: "#525252" }
    ],
    dimensions: {
      metric: "W. 238 x H. 80 x D. 113 cm",
      imperial: "93.7\"w x 31.5\"h x 44.5\"d",
      list: [
        "Width: 238 cm (93.7\")",
        "Height: 80 cm (31.5\")",
        "Depth: 113 cm (44.5\")"
      ]
    },
    details: "Upholstered in TECHNO 2D, 3D or 4D fabric. Completely hand-made, entirely constructed with bi-density HR polyurethane foam on a solid wood frame. Exceptional comfort and bold design."
  },
  "slice": {
    id: "slice",
    category: "Dining Tables",
    name: "Slice",
    type: "Dining Table",
    designer: "Sacha Lakic",
    images: [
      "/Secondary/dt55.jpg",
      "/Secondary/dt56.jpg",
      "/Secondary/dt57.jpg",
      "/Secondary/dt58.jpg",
      "/Secondary/dt59.jpg",
      "/Secondary/dt60.jpg",
      "/Secondary/dt61.jpg",
      "/Secondary/dt62.jpg",
      "/Secondary/dt63.jpg",
      "/Secondary/dt64.jpg",
      "/Secondary/dt65.jpg"
    ],
    swatches: [
      { name: "Techno 2D - Yellow", hex: "#dcb935" },
      { name: "Techno 3D - Cobalt", hex: "#2b4a78" },
      { name: "Techno 4D - Graphite", hex: "#525252" }
    ],
    dimensions: {
      metric: "W. 238 x H. 80 x D. 113 cm",
      imperial: "93.7\"w x 31.5\"h x 44.5\"d",
      list: [
        "Width: 238 cm (93.7\")",
        "Height: 80 cm (31.5\")",
        "Depth: 113 cm (44.5\")"
      ]
    },
    details: "Upholstered in TECHNO 2D, 3D or 4D fabric. Completely hand-made, entirely constructed with bi-density HR polyurethane foam on a solid wood frame. Exceptional comfort and bold design."
  },
  "golpat": {
    id: "golpat",
    category: "Dining Tables",
    name: "Golpat",
    type: "Dining Table",
    designer: "Sacha Lakic",
    images: [
      "/Secondary/dt66.jpg",
      "/Secondary/dt67.jpg",
      "/Secondary/dt68.jpg",
      "/Secondary/dt69.jpg",
      "/Secondary/dt70.jpg",
      "/Secondary/dt71.jpg",
      "/Secondary/dt72.jpg",
      "/Secondary/dt73.jpg",
      "/Secondary/dt74.jpg"
    ],
    swatches: [
      { name: "Techno 2D - Yellow", hex: "#dcb935" },
      { name: "Techno 3D - Cobalt", hex: "#2b4a78" },
      { name: "Techno 4D - Graphite", hex: "#525252" }
    ],
    dimensions: {
      metric: "W. 238 x H. 80 x D. 113 cm",
      imperial: "93.7\"w x 31.5\"h x 44.5\"d",
      list: [
        "Width: 238 cm (93.7\")",
        "Height: 80 cm (31.5\")",
        "Depth: 113 cm (44.5\")"
      ]
    },
    details: "Upholstered in TECHNO 2D, 3D or 4D fabric. Completely hand-made, entirely constructed with bi-density HR polyurethane foam on a solid wood frame. Exceptional comfort and bold design."
  },
  "cueff": {
    id: "cueff",
    category: "Dining Tables",
    name: "Cueff",
    type: "Dining Table",
    designer: "Sacha Lakic",
    images: [
      "/Secondary/dt75.jpg",
      "/Secondary/dt76.jpg",
      "/Secondary/dt77.jpg",
      "/Secondary/dt78.jpg",
      "/Secondary/dt79.jpg",
      "/Secondary/dt80.jpg",
      "/Secondary/dt81.jpg"
    ],
    swatches: [
      { name: "Techno 2D - Yellow", hex: "#dcb935" },
      { name: "Techno 3D - Cobalt", hex: "#2b4a78" },
      { name: "Techno 4D - Graphite", hex: "#525252" }
    ],
    dimensions: {
      metric: "W. 238 x H. 80 x D. 113 cm",
      imperial: "93.7\"w x 31.5\"h x 44.5\"d",
      list: [
        "Width: 238 cm (93.7\")",
        "Height: 80 cm (31.5\")",
        "Depth: 113 cm (44.5\")"
      ]
    },
    details: "Upholstered in TECHNO 2D, 3D or 4D fabric. Completely hand-made, entirely constructed with bi-density HR polyurethane foam on a solid wood frame. Exceptional comfort and bold design."
  },
  "curgo": {
    id: "curgo",
    category: "Dining Tables",
    name: "Curgo",
    type: "Dining Table",
    designer: "Sacha Lakic",
    images: [
      "/Secondary/dt82.jpg",
      "/Secondary/dt83.jpg",
      "/Secondary/dt84.jpg",
      "/Secondary/dt85.jpg",
      "/Secondary/dt86.jpg",
      "/Secondary/dt87.jpg",
      "/Secondary/dt88.jpg",
      "/Secondary/dt89.jpg",
      "/Secondary/dt90.jpg",
      "/Secondary/dt91.jpg",
      "/Secondary/dt92.jpg"
    ],
    swatches: [
      { name: "Techno 2D - Yellow", hex: "#dcb935" },
      { name: "Techno 3D - Cobalt", hex: "#2b4a78" },
      { name: "Techno 4D - Graphite", hex: "#525252" }
    ],
    dimensions: {
      metric: "W. 238 x H. 80 x D. 113 cm",
      imperial: "93.7\"w x 31.5\"h x 44.5\"d",
      list: [
        "Width: 238 cm (93.7\")",
        "Height: 80 cm (31.5\")",
        "Depth: 113 cm (44.5\")"
      ]
    },
    details: "Upholstered in TECHNO 2D, 3D or 4D fabric. Completely hand-made, entirely constructed with bi-density HR polyurethane foam on a solid wood frame. Exceptional comfort and bold design."
  },
  "disc": {
    id: "disc",
    category: "Dining Tables",
    name: "Disc",
    type: "Dining Table",
    designer: "Sacha Lakic",
    images: [
      "/Secondary/dt93.jpg",
      "/Secondary/dt94.jpg",
      "/Secondary/dt95.jpg",
      "/Secondary/dt96.jpg",
      "/Secondary/dt97.jpg",
      "/Secondary/dt98.jpg",
      "/Secondary/dt99.jpg",
      "/Secondary/dt100.jpg",
      "/Secondary/dt101.jpg",
      "/Secondary/dt102.jpg",
      "/Secondary/dt103.jpg"
    ],
    swatches: [
      { name: "Techno 2D - Yellow", hex: "#dcb935" },
      { name: "Techno 3D - Cobalt", hex: "#2b4a78" },
      { name: "Techno 4D - Graphite", hex: "#525252" }
    ],
    dimensions: {
      metric: "W. 238 x H. 80 x D. 113 cm",
      imperial: "93.7\"w x 31.5\"h x 44.5\"d",
      list: [
        "Width: 238 cm (93.7\")",
        "Height: 80 cm (31.5\")",
        "Depth: 113 cm (44.5\")"
      ]
    },
    details: "Upholstered in TECHNO 2D, 3D or 4D fabric. Completely hand-made, entirely constructed with bi-density HR polyurethane foam on a solid wood frame. Exceptional comfort and bold design."
  },
  "knight": {
    id: "knight",
    category: "Dining Tables",
    name: "Knight",
    type: "Dining Table",
    designer: "Sacha Lakic",
    images: [
      "/Secondary/dt104.jpg",
      "/Secondary/dt105.jpg",
      "/Secondary/dt106.jpg",
      "/Secondary/dt107.jpg",
      "/Secondary/dt108.jpg",
      "/Secondary/dt109.jpg",
      "/Secondary/dt110.jpg",
      "/Secondary/dt111.jpg",
      "/Secondary/dt112.jpg",
      "/Secondary/dt113.jpg",
      "/Secondary/dt114.jpg"
    ],
    swatches: [
      { name: "Techno 2D - Yellow", hex: "#dcb935" },
      { name: "Techno 3D - Cobalt", hex: "#2b4a78" },
      { name: "Techno 4D - Graphite", hex: "#525252" }
    ],
    dimensions: {
      metric: "W. 233 x H. 80 x D. 113 cm",
      imperial: "93.7\"w x 31.5\"h x 44.5\"d",
      list: [
        "Width: 233 cm (93.7\")",
        "Height: 80 cm (31.5\")",  
        "Depth: 113 cm (44.5\")"
      ]
    },
    details: "Upholstered in TECHNO 2D, 3D or 4D fabric. Completely hand-made, entirely constructed with bi-density HR polyurethane foam on a solid wood frame. Exceptional comfort and bold design."
  }
  
};

// 3. Helper function
export const getProductById = (id: string) => {
  return productsDB[id] || null;
};