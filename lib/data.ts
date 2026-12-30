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
      id: "mesh",
      name: "Mesh",
      designer: "Hans Hopfer",
      imgPrimary: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1796999414/mesh-raw_1.avif",
      imgSecondary: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1796999416/mesh-raw_3.avif",
      link: "/product/mesh"
    },
    {
      id: "shyn",
      name: "Shyn",
      designer: "Hans Hopfer",
      imgPrimary: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797000083/shyn-raw_1.avif",
      imgSecondary: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797000087/shyn-raw_4.avif",
      link: "/product/shyn"
    },
    {
      id: "blew",
      name: "Blew",
      designer: "Hans Hopfer",
      imgPrimary: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797000170/blew-raw_1.avif",
      imgSecondary: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797000174/blew-raw_4.avif",
      link: "/product/blew"
    },
    {
      id: "quet",
      name: "Quet",
      designer: "Hans Hopfer",
      imgPrimary: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797000323/quet-raw_1.avif",
      imgSecondary: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797488184/quet-int.avif",
      link: "/product/quet"
    },

    {
      id: "encore",
      name: "Encore",
      designer: "Hans Hopfer",
      imgPrimary: "/Catalogue Images/Sofa Sets/ci7.jpg",
      imgSecondary: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797491698/encore-int.avif",
      link: "/product/encore"
    },
    {
      id: "muave",
      name: "Muave",
      designer: "Hans Hopfer",
      imgPrimary: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797493794/muave-og.avif",
      imgSecondary: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797494293/y6tedcqc2cmjao7wbtb3.avif",
      link: "/product/muave"
    },
    {
      id: "deluxe",
      name: "Deluxe",
      designer: "Hans Hopfer",
      imgPrimary: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797498700/deluxe-og_1.avif",
      imgSecondary: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797498820/Placing_sofa_in_luxury_interior_fb08249e_2K.avif",
      link: "/product/deluxe"
    },
    {
      id: "coze",
      name: "Coze",
      designer: "Hans Hopfer",
      imgPrimary: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797499192/coze-og_1.avif",
      imgSecondary: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797499861/Place_sofa_in_luxury_interior_e5736935_2K.avif",
      link: "/product/coze"
    },
    {
      id: "trops",
      name: "Trops",
      designer: "Hans Hopfer",
      imgPrimary: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797501336/trops-og_1.avif",
      imgSecondary: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797501754/trops-int.avif",
      link: "/product/trops"
    },
    {
      id: "sun",
      name: "Sun",
      designer: "Hans Hopfer",
      imgPrimary: "/Catalogue Images/Sofa Sets/110a.jpg",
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
      imgPrimary: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797663167/matte-og_1.avif",
      imgSecondary: "/Secondary/026.jpg",
      link: "/product/matte"
    },
    {
      id: "nature",
      name: "Nature",
      designer: "Hans Hopfer",
      imgPrimary: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797663185/nature-og_1.avif",
      imgSecondary: "/Secondary/031.jpg",
      link: "/product/nature"
    },
    {
      id: "avant",
      name: "Avant",
      designer: "Hans Hopfer",
      imgPrimary: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797663201/avant-og_1.avif",
      imgSecondary: "/Secondary/034.jpg",
      link: "/product/avant"
    },
    {
      id: "sky",
      name: "Sky",
      designer: "Hans Hopfer",
      imgPrimary: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797663255/sky-og_1.avif",
      imgSecondary: "/Secondary/036.jpg",
      link: "/product/sky"
    },
    {
      id: "retro",
      name: "Retro",
      designer: "Hans Hopfer",
      imgPrimary: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797663278/retro-og_1.avif",
      imgSecondary: "/Secondary/038.jpg",
      link: "/product/retro"
    },
    {
      id: "vip",
      name: "Vip",
      designer: "Hans Hopfer",
      imgPrimary: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797663323/vip-og_1.avif",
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
    // {
    //   id: "famy",
    //   name: "Famy",
    //   designer: "Sacha Lakic",
    //   imgPrimary: "/Secondary/047.jpg",
    //   imgSecondary: "/Secondary/049.jpg",
    //   link: "/product/famy"
    // },
    // {
    //   id: "cloud",
    //   name: "Cloud",
    //   designer: "Hans Hopfer",
    //   imgPrimary: "/Secondary/050.jpg",
    //   imgSecondary: "/Secondary/052.jpg",
    //   link: "/product/cloud"
    // },
    {
      id: "casu",
      name: "Casu",
      designer: "Hans Hopfer",
      imgPrimary: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797663366/casu-lg_1.avif",
      imgSecondary: "/Secondary/056.jpg",
      link: "/product/casu"
    },
    // {
    //   id: "sway",
    //   name: "Sway",
    //   designer: "Hans Hopfer",
    //   imgPrimary: "/Secondary/058.jpg",
    //   imgSecondary: "/Secondary/060.jpg",
    //   link: "/product/sway"
    // },
    {
      id: "peace",
      name: "Peace",
      designer: "Hans Hopfer",
      imgPrimary: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797663390/peace-og_1.avif",
      imgSecondary: "/Secondary/064.jpg",
      link: "/product/peace"
    },
    {
      id: "comba",
      name: "Comba",
      designer: "Hans Hopfer",
      imgPrimary: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797663410/comba-og_1.avif",
      imgSecondary: "/Secondary/068.jpg",
      link: "/product/comba"
    },
    {
      id: "musta",
      name: "Musta",
      designer: "Hans Hopfer",
      imgPrimary: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797663429/musta-og_1.avif",
      imgSecondary: "/Secondary/072.jpg",
      link: "/product/musta"
    },
    {
      id: "baw",
      name: "Baw",
      designer: "Hans Hopfer",
      imgPrimary: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797663447/baw-og_1.avif",
      imgSecondary: "/Secondary/077.jpg",
      link: "/product/baw"
    },
    {
      id: "tide",
      name: "Tide",
      designer: "Hans Hopfer",
      imgPrimary: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797663464/tide-og_1.avif",
      imgSecondary: "/Secondary/082.jpg",
      link: "/product/tide"
    },
    {
      id: "ancie",
      name: "Ancie",
      designer: "Hans Hopfer",
      imgPrimary: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797663554/ancie-og_1.avif",
      imgSecondary: "/Secondary/086.jpg",
      link: "/product/ancie"
    },
    {
      id: "neat",
      name: "Neat",
      designer: "Hans Hopfer",
      imgPrimary: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797663599/neat-og_1.avif",
      imgSecondary: "/Secondary/090.jpg",
      link: "/product/neat"
    },
    {
      id: "grace",
      name: "Grace",
      designer: "Hans Hopfer",
      imgPrimary: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797663619/grace-og_1.avif",
      imgSecondary: "/Secondary/094.jpg",
      link: "/product/grace"
    },
    {
      id: "smoth",   
      name: "Smoth",
      designer: "Hans Hopfer",
      imgPrimary: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797663642/smoth-og_1.avif",
      imgSecondary: "/Secondary/098.jpg",
      link: "/product/smoth"
    },
    // {
    //   id: "modulo",
    //   name: "Modulo",
    //   designer: "Hans Hopfer",
    //   imgPrimary: "/Secondary/100.jpg",
    //   imgSecondary: "/Secondary/102.jpg",
    //   link: "/product/modulo"
    // },
    {
      id: "matre",
      name: "Matre",
      designer: "Hans Hopfer",
      imgPrimary: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797663664/matre-og_1.avif",
      imgSecondary: "/Secondary/106.jpg",
      link: "/product/matre"
    },
    {
      id: "finn",
      name: "Finn",
      designer: "Hans Hopfer",
      imgPrimary: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797663879/finn-og_1.avif",
      imgSecondary: "/Secondary/110.jpg",
      link: "/product/finn"
    }
    

  ],
  beds: [
    {
      id: "alpha",
      name: "Alpha",
      designer: "FurnWalk Studio",
      imgPrimary: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797841326/alpha-og_1.avif", 
      imgSecondary: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797843892/Styling_bed_in_interior_setup_8d77a616_2K.avif",
      link: "/product/alpha",
      style: "Modern",
      subStyle: "Premium"
    },
    {
      id: "luxe",
      name: "Luxe",
      designer: "FurnWalk Studio",
      imgPrimary: "/Secondary/b1.jpg", 
      imgSecondary: "/Secondary/b3.jpg",
      link: "/product/luxe",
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
      imgPrimary: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1798558243/Create_png_of_bed_ae8916ee.png", 
      imgSecondary: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1798646693/161.jpg_92bca94c.jpg",
      link: "/product/grizz",
      style: "Modern",
      subStyle: "Economic"
    },
    {
      id: "mod",
      name: "Mod",
      designer: "FurnWalk Studio",
      imgPrimary: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1798645436/Create_bed_png_image_dfee83c2.png", 
      imgSecondary: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1798646423/184.jpg_ed0cbb0e.jpg",
      link: "/product/mod",
      style: "Modern",
      subStyle: "Premium"
    },
    {
      id: "arctic",
      name: "Arctic",
      designer: "FurnWalk Studio",
      imgPrimary: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1798645800/Bed_front_view_PNG_51e243e4.png", 
      imgSecondary: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1798646232/164.jpg_4c4408f5.jpg",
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
      id: "alp",
      name: "Alp",
      designer: "FurnWalk Studio",
      imgPrimary: "/Secondary/dt1.jpg",
      imgSecondary: "/Secondary/dt5.jpg",
      link: "/product/alp"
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
  meridian: {
  id: "meridian",
  category: "Sofas",
  name: "Meridian",
  type: "Curved 3-Seat Sofa",
  designer: "Sacha Lakic",
  stageAspect: "aspect-[4/3]", // Match your exported frame aspect ratio so hotspots never drift

  // 1. Upholstery (1 grayscale mask per fabric type -> unlimited colors)
  upholsteryMaterials: [
    {
      id: "velvet",
      label: "Velvet",
      finishType: "velvet",
      textureMask: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1798441765/rex.png",
      tintOpacity: 0.85,
      colors: [
        { id: "glacier", name: "Glacier Blue", hex: "#e6b065" },
        { id: "emerald", name: "Deep Emerald", hex: "#a88780" },
        { id: "ochre", name: "Ochre Yellow", hex: "#8f6058" },
        { id: "sage", name: "Sage Green", hex: "#75796a" },
      ],
    },
    {
      id: "boucle",
      label: "Bouclé",
      finishType: "boucle",
      textureMask: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1798440772/pew.png",
      tintOpacity: 0.95,
      colors: [
        { id: "pearl", name: "Pearl", hex: "#e5e3de" },
        { id: "sand", name: "Warm Sand", hex: "#cbbba0" },
        { id: "charcoal", name: "Charcoal", hex: "#3d3d3d" },
      ],
    },
    {
      id: "leather",
      label: "Full-Grain Leather",
      finishType: "leather",
      textureMask: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1798439600/kin.png",
      tintOpacity: 0.82,
      colors: [
        { id: "cognac", name: "Cognac", hex: "#8b4a2b" },
        { id: "espresso", name: "Espresso", hex: "#3b261d" },
      ],
    },
  ],

  // 2. Base / Wood Veneer / Travertine Stone (Direct PNG cutouts look most realistic)
  baseMaterials: [
    {
      id: "veneer",
      label: "Wood Veneer",
      finishType: "veneer",
      colors: [
        { id: "default", name: "default", hex: "#4a3728", image: "/images/vip/base-walnut.png" },
        { id: "walnut", name: "Crown-Cut Walnut", hex: "#a98359", image: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1798206326/crown-front.png" },
        { id: "rosewood", name: "Santos Rosewood & Palisander", hex: "#a98359", image: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1798445248/ven.png" },
        { id: "oak", name: "Smoked Vintage Oak", hex: "#a98359", image: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1798447236/ttt.png" },
        { id: "hardwood", name: "Ultra-Thin Stain-Ready Hardwood", hex: "#a98359", image: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1798448083/woo.png" },
        
      ],
    },
    {
      id: "travertine",
      label: "Travertine Stone",
      finishType: "travertine",
      colors: [
        { id: "ivory-trav", name: "Ivory Travertine", hex: "#d6cab6", image: "/images/vip/base-travertine.png" },
      ],
    },
  ],

  // 3. Metallic Rims / Trim
  rimMaterials: [
    {
      id: "metal",
      label: "Metal Trim",
      finishType: "metal",
      colors: [
        { id: "brass", name: "Brushed Brass", hex: "#b8964e", image: "/images/vip/rim-brass.png" },
        { id: "gunmetal", name: "Black Chrome", hex: "#2d3033", image: "/images/vip/rim-gunmetal.png" },
      ],
    },
  ],

  // 4. Pillows (Toggleable Visible/Hidden)
  pillowMaterials: [
    {
      id: "pillow-velvet",
      label: "Velvet",
      finishType: "velvet",
      textureMask: "/images/vip/studio-pillows-velvet-gray.png",
      colors: [
        { id: "rust", name: "Terracotta Rust", hex: "#9b4731" },
        { id: "sage", name: "Sage", hex: "#7a8a76" },
      ],
    },
  ],

  // 5. Pillow Belts (Toggleable; auto-disables when Pillows are Hidden)
  pillowBeltMaterials: [
    {
      id: "belt-leather",
      label: "Leather Strap",
      finishType: "leather",
      colors: [
        { id: "tan", name: "Saddle Tan", hex: "#8b5a2b", image: "/images/vip/belt-tan.png" },
        { id: "onyx", name: "Onyx Black", hex: "#1c1c1c", image: "/images/vip/belt-black.png" },
      ],
    },
  ],

  // Multi-angle views (front cutouts never bleed onto side/interior shots)
  views: [
    {
      id: "front",
      label: "Front Elevation",
      category: "elevation",
      baseImage: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1798442030/rwa.jpg",
      isDefault: true,
      hotspots: [
        { partId: "upholstery", number: 1, label: "Upholstery", x: 50, y: 50 },
        { partId: "base", number: 2, label: "Veneer Base", x: 50, y: 78 },
      ],
    },
    {
    id: "side",
    label: "Side Profile",
    category: "side",
    baseImage: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1798462300/remove_pillows_from_this_sofa_637aec03.png",
    partOverrides: {
      upholstery: {
        masksByMaterial: {
          velvet: "/cld/<cloud>/image/upload/f_auto/q_auto:best/w_1600,c_limit/furnwalk/vip/side-seat-velvet-gray.png",
          boucle: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1798461457/suu.png",
          leather: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1798460810/peo.png",
        },
        textureMask: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1798460810/peo.png",
      },
      base: {
        optionImages: {
          walnut: "/cld/<cloud>/image/upload/f_auto/q_auto:best/w_1600,c_limit/furnwalk/vip/side-base-walnut.png",
          oak: "/cld/<cloud>/image/upload/f_auto/q_auto:best/w_1600,c_limit/furnwalk/vip/side-base-oak.png",
          rosewood: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1798464664/sas.png",
          default: "/cld/<cloud>/image/upload/f_auto/q_auto:best/w_1600,c_limit/furnwalk/vip/side-base-travertine.png",
          hardwood: "/cld/<cloud>/image/upload/f_auto/q_auto:best/w_1600,c_limit/furnwalk/vip/side-base-travertine.png",
        },
      },
      rims: {
        optionImages: {
          brass: "/cld/<cloud>/image/upload/f_auto/q_auto:best/w_1600,c_limit/furnwalk/vip/side-rim-brass.png",
          gunmetal: "/cld/<cloud>/image/upload/f_auto/q_auto:best/w_1600,c_limit/furnwalk/vip/side-rim-gunmetal.png",
        },
      },
    },
  },
  {
    id: "back",
    label: "Back Profile",
    category: "back",
    baseImage: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1798464922/don_t_change_anything_cb442355.png",
    partOverrides: {
      upholstery: {
        masksByMaterial: {
          velvet: "/cld/<cloud>/image/upload/f_auto/q_auto:best/w_1600,c_limit/furnwalk/vip/side-seat-velvet-gray.png",
          boucle: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1798467030/kng.png",
          leather: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1798466131/dj.png",
        },
        // textureMask: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1798460810/peo.png",
      },
      base: {
        optionImages: {
          walnut: "/cld/<cloud>/image/upload/f_auto/q_auto:best/w_1600,c_limit/furnwalk/vip/side-base-walnut.png",
          oak: "/cld/<cloud>/image/upload/f_auto/q_auto:best/w_1600,c_limit/furnwalk/vip/side-base-oak.png",
          rosewood: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1798465372/ddd.png",
          default: "/cld/<cloud>/image/upload/f_auto/q_auto:best/w_1600,c_limit/furnwalk/vip/side-base-travertine.png",
          hardwood: "/cld/<cloud>/image/upload/f_auto/q_auto:best/w_1600,c_limit/furnwalk/vip/side-base-travertine.png",
        },
      },
      rims: {
        optionImages: {
          brass: "/cld/<cloud>/image/upload/f_auto/q_auto:best/w_1600,c_limit/furnwalk/vip/side-rim-brass.png",
          gunmetal: "/cld/<cloud>/image/upload/f_auto/q_auto:best/w_1600,c_limit/furnwalk/vip/side-rim-gunmetal.png",
        },
      },
    },
  },
    {
      id: "interior",
      label: "Interior Context",
      category: "interior",
      baseImage: "/cld/<cloud>/image/upload/f_auto/q_auto:best/w_1600,c_limit/furnwalk/vip/interior-base.jpg",
      partOverrides: {
        upholstery: {
          textureMask: "/cld/<cloud>/image/upload/f_auto/q_auto:best/w_1600,c_limit/furnwalk/vip/interior-seat-gray.png",
        },
        base: {
          optionImages: {
            walnut: "/cld/<cloud>/image/upload/f_auto/q_auto:best/w_1600,c_limit/furnwalk/vip/interior-base-walnut.png",
            oak: "/cld/<cloud>/image/upload/f_auto/q_auto:best/w_1600,c_limit/furnwalk/vip/interior-base-oak.png",
          },
        },
      },
    },
  ],

  // 1-Click Curated Presets
  presets: [
    {
      id: "milano-warm",
      name: "Milano Warm",
      description: "Pearl Bouclé + Smoked Walnut",
      selections: {
        upholstery: { materialId: "boucle", optionKey: "pearl" },
        base: { materialId: "veneer", optionKey: "walnut" },
        rims: { materialId: "metal", optionKey: "brass" },
        pillows: { materialId: "pillow-velvet", optionKey: "rust" },
      },
      showPillows: true,
      showPillowBelts: true,
    },
    {
      id: "emerald-lounge",
      name: "Emerald Lounge",
      description: "Emerald Velvet + Travertine",
      selections: {
        upholstery: { materialId: "velvet", optionKey: "emerald" },
        base: { materialId: "travertine", optionKey: "ivory-trav" },
        rims: { materialId: "metal", optionKey: "gunmetal" },
      },
      showPillows: false,
    },
  ],

  dimensions: {
    metric: "W. 238 x H. 80 x D. 113 cm",
    imperial: '93.7"w x 31.5"h x 44.5"d',
    list: ["Width: 238 cm (93.7\")", "Height: 80 cm (31.5\")", "Depth: 113 cm (44.5\")"],
  },
  details:
    "Upholstered in TECHNO 2D, 3D or 4D fabric. Completely hand-made, entirely constructed with bi-density HR polyurethane foam on a solid wood frame. Exceptional comfort and bold design.",
},
  verio: {
  id: "verio",
  category: "Sofas",
  name: "Verio",
  type: "Curved 2-Seat Sofa",
  designer: "Sacha Lakic",
  stageAspect: "aspect-[4/3]", // Match your exported frame aspect ratio so hotspots never drift

  // 1. Upholstery (1 grayscale mask per fabric type -> unlimited colors)
  upholsteryMaterials: [
    {
      id: "velvet",
      label: "Velvet",
      finishType: "velvet",
      textureMask: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1798529672/velvet.png",
      tintOpacity: 0.85,
      colors: [
        { id: "glacier", name: "Glacier Blue", hex: "#e6b065" },
        { id: "emerald", name: "Deep Emerald", hex: "#a88780" },
        { id: "ochre", name: "Ochre Yellow", hex: "#8f6058" },
        { id: "sage", name: "Sage Green", hex: "#75796a" },
      ],
    },
    {
      id: "boucle",
      label: "Bouclé",
      finishType: "boucle",
      textureMask: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1798529235/boucle.png",
      tintOpacity: 0.95,
      colors: [
        { id: "pearl", name: "Pearl", hex: "#e5e3de" },
        { id: "sand", name: "Warm Sand", hex: "#cbbba0" },
        { id: "charcoal", name: "Charcoal", hex: "#3d3d3d" },
      ],
    },
    {
      id: "leather",
      label: "Full-Grain Leather",
      finishType: "leather",
      textureMask: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1798528280/texture.png",
      tintOpacity: 0.82,
      colors: [
        { id: "cognac", name: "Cognac", hex: "#8b4a2b" },
        { id: "espresso", name: "Espresso", hex: "#3b261d" },
      ],
    },
  ],

  // 2. Base / Wood Veneer / Travertine Stone (Direct PNG cutouts look most realistic)
  baseMaterials: [
    {
      id: "veneer",
      label: "Wood Veneer",
      finishType: "veneer",
      colors: [
        { id: "default", name: "default", hex: "#4a3728", image: "/images/vip/base-walnut.png" },
        { id: "walnut", name: "Crown-Cut Walnut", hex: "#a98359", image: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1798206326/crown-front.png" },
        { id: "rosewood", name: "Santos Rosewood & Palisander", hex: "#a98359", image: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1798445248/ven.png" },
        { id: "oak", name: "Smoked Vintage Oak", hex: "#a98359", image: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1798447236/ttt.png" },
        { id: "hardwood", name: "Ultra-Thin Stain-Ready Hardwood", hex: "#a98359", image: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1798448083/woo.png" },
        
      ],
    },
    {
      id: "travertine",
      label: "Travertine Stone",
      finishType: "travertine",
      colors: [
        { id: "ivory-trav", name: "Ivory Travertine", hex: "#d6cab6", image: "/images/vip/base-travertine.png" },
      ],
    },
  ],

  // 3. Metallic Rims / Trim
  rimMaterials: [
    {
      id: "metal",
      label: "Metal Trim",
      finishType: "metal",
      colors: [
        { id: "brass", name: "Brushed Brass", hex: "#b8964e", image: "/images/vip/rim-brass.png" },
        { id: "gunmetal", name: "Black Chrome", hex: "#2d3033", image: "/images/vip/rim-gunmetal.png" },
      ],
    },
  ],

  // 4. Pillows (Toggleable Visible/Hidden)
  pillowMaterials: [
    {
      id: "pillow-velvet",
      label: "Velvet",
      finishType: "velvet",
      textureMask: "/images/vip/studio-pillows-velvet-gray.png",
      colors: [
        { id: "rust", name: "Terracotta Rust", hex: "#9b4731" },
        { id: "sage", name: "Sage", hex: "#7a8a76" },
      ],
    },
  ],

  // 5. Pillow Belts (Toggleable; auto-disables when Pillows are Hidden)
  pillowBeltMaterials: [
    {
      id: "belt-leather",
      label: "Leather Strap",
      finishType: "leather",
      colors: [
        { id: "tan", name: "Saddle Tan", hex: "#8b5a2b", image: "/images/vip/belt-tan.png" },
        { id: "onyx", name: "Onyx Black", hex: "#1c1c1c", image: "/images/vip/belt-black.png" },
      ],
    },
  ],

  // Multi-angle views (front cutouts never bleed onto side/interior shots)
  views: [
    {
      id: "front",
      label: "Front Elevation",
      category: "elevation",
      baseImage: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1796710207/verio-white_1.avif",
      isDefault: true,
      hotspots: [
        { partId: "upholstery", number: 1, label: "Upholstery", x: 50, y: 50 },
        { partId: "base", number: 2, label: "Veneer Base", x: 50, y: 78 },
      ],
    },
    {
    id: "side",
    label: "Side Profile",
    category: "side",
    baseImage: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1798532477/Remove_pillows_e04a7a67_2K.png",
    partOverrides: {
      upholstery: {
        masksByMaterial: {
          velvet: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1798532228/vside-vv.png",
          boucle: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1798531892/vside-bb.png",
          leather: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1798531096/vside-l.png",
        },
        // textureMask: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1798460810/peo.png",
      },
      base: {
        optionImages: {
          walnut: "/cld/<cloud>/image/upload/f_auto/q_auto:best/w_1600,c_limit/furnwalk/vip/side-base-walnut.png",
          oak: "/cld/<cloud>/image/upload/f_auto/q_auto:best/w_1600,c_limit/furnwalk/vip/side-base-oak.png",
          rosewood: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1798464664/sas.png",
          default: "/cld/<cloud>/image/upload/f_auto/q_auto:best/w_1600,c_limit/furnwalk/vip/side-base-travertine.png",
          hardwood: "/cld/<cloud>/image/upload/f_auto/q_auto:best/w_1600,c_limit/furnwalk/vip/side-base-travertine.png",
        },
      },
      rims: {
        optionImages: {
          brass: "/cld/<cloud>/image/upload/f_auto/q_auto:best/w_1600,c_limit/furnwalk/vip/side-rim-brass.png",
          gunmetal: "/cld/<cloud>/image/upload/f_auto/q_auto:best/w_1600,c_limit/furnwalk/vip/side-rim-gunmetal.png",
        },
      },
    },
  },
  {
    id: "back",
    label: "Back Profile",
    category: "back",
    baseImage: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1796710208/verio-white_3.avif",
    partOverrides: {
      upholstery: {
        masksByMaterial: {
          velvet: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1798534275/vb-v.png",
          boucle: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1798533319/vb-bb.png",
          leather: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1798533898/vb-l.png",
        },
        // textureMask: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1798460810/peo.png",
      },
      base: {
        optionImages: {
          walnut: "/cld/<cloud>/image/upload/f_auto/q_auto:best/w_1600,c_limit/furnwalk/vip/side-base-walnut.png",
          oak: "/cld/<cloud>/image/upload/f_auto/q_auto:best/w_1600,c_limit/furnwalk/vip/side-base-oak.png",
          rosewood: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1798465372/ddd.png",
          default: "/cld/<cloud>/image/upload/f_auto/q_auto:best/w_1600,c_limit/furnwalk/vip/side-base-travertine.png",
          hardwood: "/cld/<cloud>/image/upload/f_auto/q_auto:best/w_1600,c_limit/furnwalk/vip/side-base-travertine.png",
        },
      },
      rims: {
        optionImages: {
          brass: "/cld/<cloud>/image/upload/f_auto/q_auto:best/w_1600,c_limit/furnwalk/vip/side-rim-brass.png",
          gunmetal: "/cld/<cloud>/image/upload/f_auto/q_auto:best/w_1600,c_limit/furnwalk/vip/side-rim-gunmetal.png",
        },
      },
    },
  },
    {
      id: "interior",
      label: "Interior Context",
      category: "interior",
      baseImage: "/cld/<cloud>/image/upload/f_auto/q_auto:best/w_1600,c_limit/furnwalk/vip/interior-base.jpg",
      partOverrides: {
        upholstery: {
          textureMask: "/cld/<cloud>/image/upload/f_auto/q_auto:best/w_1600,c_limit/furnwalk/vip/interior-seat-gray.png",
        },
        base: {
          optionImages: {
            walnut: "/cld/<cloud>/image/upload/f_auto/q_auto:best/w_1600,c_limit/furnwalk/vip/interior-base-walnut.png",
            oak: "/cld/<cloud>/image/upload/f_auto/q_auto:best/w_1600,c_limit/furnwalk/vip/interior-base-oak.png",
          },
        },
      },
    },
  ],

  // 1-Click Curated Presets
  presets: [
    {
      id: "milano-warm",
      name: "Milano Warm",
      description: "Pearl Bouclé + Smoked Walnut",
      selections: {
        upholstery: { materialId: "boucle", optionKey: "pearl" },
        base: { materialId: "veneer", optionKey: "walnut" },
        rims: { materialId: "metal", optionKey: "brass" },
        pillows: { materialId: "pillow-velvet", optionKey: "rust" },
      },
      showPillows: true,
      showPillowBelts: true,
    },
    {
      id: "emerald-lounge",
      name: "Emerald Lounge",
      description: "Emerald Velvet + Travertine",
      selections: {
        upholstery: { materialId: "velvet", optionKey: "emerald" },
        base: { materialId: "travertine", optionKey: "ivory-trav" },
        rims: { materialId: "metal", optionKey: "gunmetal" },
      },
      showPillows: false,
    },
  ],

  dimensions: {
    metric: "W. 238 x H. 80 x D. 113 cm",
    imperial: '93.7"w x 31.5"h x 44.5"d',
    list: ["Width: 238 cm (93.7\")", "Height: 80 cm (31.5\")", "Depth: 113 cm (44.5\")"],
  },
  details:
    "Upholstered in TECHNO 2D, 3D or 4D fabric. Completely hand-made, entirely constructed with bi-density HR polyurethane foam on a solid wood frame. Exceptional comfort and bold design.",
},
  milano: {
  id: "milano",
  category: "Sofas",
  name: "Milano",
  type: "3-Seat Sofa",
  designer: "Sacha Lakic",
  stageAspect: "aspect-[4/3]", // Match your exported frame aspect ratio so hotspots never drift

  // 1. Upholstery (1 grayscale mask per fabric type -> unlimited colors)
  upholsteryMaterials: [
    {
      id: "velvet",
      label: "Velvet",
      finishType: "velvet",
      textureMask: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1798539011/mil-v.png",
      tintOpacity: 0.85,
      colors: [
        { id: "glacier", name: "Glacier Blue", hex: "#e6b065" },
        { id: "emerald", name: "Deep Emerald", hex: "#a88780" },
        { id: "ochre", name: "Ochre Yellow", hex: "#8f6058" },
        { id: "sage", name: "Sage Green", hex: "#75796a" },
      ],
    },
    {
      id: "boucle",
      label: "Bouclé",
      finishType: "boucle",
      textureMask: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1798538241/mil-b.png",
      tintOpacity: 0.95,
      colors: [
        { id: "pearl", name: "Pearl", hex: "#e5e3de" },
        { id: "sand", name: "Warm Sand", hex: "#cbbba0" },
        { id: "charcoal", name: "Charcoal", hex: "#3d3d3d" },
      ],
    },
    {
      id: "leather",
      label: "Full-Grain Leather",
      finishType: "leather",
      textureMask: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1798537371/mil-l.png",
      tintOpacity: 0.82,
      colors: [
        { id: "cognac", name: "Cognac", hex: "#8b4a2b" },
        { id: "espresso", name: "Espresso", hex: "#3b261d" },
      ],
    },
  ],

  // 2. Base / Wood Veneer / Travertine Stone (Direct PNG cutouts look most realistic)
  baseMaterials: [
    {
      id: "veneer",
      label: "Wood Veneer",
      finishType: "veneer",
      colors: [
        { id: "default", name: "default", hex: "#4a3728", image: "/images/vip/base-walnut.png" },
        { id: "walnut", name: "Crown-Cut Walnut", hex: "#a98359", image: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1798206326/crown-front.png" },
        { id: "rosewood", name: "Santos Rosewood & Palisander", hex: "#a98359", image: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1798445248/ven.png" },
        { id: "oak", name: "Smoked Vintage Oak", hex: "#a98359", image: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1798447236/ttt.png" },
        { id: "hardwood", name: "Ultra-Thin Stain-Ready Hardwood", hex: "#a98359", image: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1798448083/woo.png" },
        
      ],
    },
    {
      id: "travertine",
      label: "Travertine Stone",
      finishType: "travertine",
      colors: [
        { id: "ivory-trav", name: "Ivory Travertine", hex: "#d6cab6", image: "/images/vip/base-travertine.png" },
      ],
    },
  ],

  // 3. Metallic Rims / Trim
  rimMaterials: [
    {
      id: "metal",
      label: "Metal Trim",
      finishType: "metal",
      colors: [
        { id: "brass", name: "Brushed Brass", hex: "#b8964e", image: "/images/vip/rim-brass.png" },
        { id: "gunmetal", name: "Black Chrome", hex: "#2d3033", image: "/images/vip/rim-gunmetal.png" },
      ],
    },
  ],

  // 4. Pillows (Toggleable Visible/Hidden)
  pillowMaterials: [
    {
      id: "pillow-velvet",
      label: "Velvet",
      finishType: "velvet",
      textureMask: "/images/vip/studio-pillows-velvet-gray.png",
      colors: [
        { id: "rust", name: "Terracotta Rust", hex: "#9b4731" },
        { id: "sage", name: "Sage", hex: "#7a8a76" },
      ],
    },
  ],

  // 5. Pillow Belts (Toggleable; auto-disables when Pillows are Hidden)
  pillowBeltMaterials: [
    {
      id: "belt-leather",
      label: "Leather Strap",
      finishType: "leather",
      colors: [
        { id: "tan", name: "Saddle Tan", hex: "#8b5a2b", image: "/images/vip/belt-tan.png" },
        { id: "onyx", name: "Onyx Black", hex: "#1c1c1c", image: "/images/vip/belt-black.png" },
      ],
    },
  ],

  // Multi-angle views (front cutouts never bleed onto side/interior shots)
  views: [
    {
      id: "front",
      label: "Front Elevation",
      category: "elevation",
      baseImage: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1796999016/milano-og_1.avif",
      isDefault: true,
      hotspots: [
        { partId: "upholstery", number: 1, label: "Upholstery", x: 50, y: 50 },
        { partId: "base", number: 2, label: "Veneer Base", x: 50, y: 78 },
      ],
    },
    {
    id: "side",
    label: "Side Profile",
    category: "side",
    baseImage: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1798550946/rrr.png",
    partOverrides: {
      upholstery: {
        masksByMaterial: {
          velvet: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1798549397/mils-vel.png",
          boucle: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1798548739/mils-bo.png",
          leather: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1798548096/mils-lt.png",
        },
        // textureMask: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1798460810/peo.png",
      },
      base: {
        optionImages: {
          walnut: "/cld/<cloud>/image/upload/f_auto/q_auto:best/w_1600,c_limit/furnwalk/vip/side-base-walnut.png",
          oak: "/cld/<cloud>/image/upload/f_auto/q_auto:best/w_1600,c_limit/furnwalk/vip/side-base-oak.png",
          rosewood: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1798464664/sas.png",
          default: "/cld/<cloud>/image/upload/f_auto/q_auto:best/w_1600,c_limit/furnwalk/vip/side-base-travertine.png",
          hardwood: "/cld/<cloud>/image/upload/f_auto/q_auto:best/w_1600,c_limit/furnwalk/vip/side-base-travertine.png",
        },
      },
      rims: {
        optionImages: {
          brass: "/cld/<cloud>/image/upload/f_auto/q_auto:best/w_1600,c_limit/furnwalk/vip/side-rim-brass.png",
          gunmetal: "/cld/<cloud>/image/upload/f_auto/q_auto:best/w_1600,c_limit/furnwalk/vip/side-rim-gunmetal.png",
        },
      },
    },
  },
  {
    id: "back",
    label: "Back Profile",
    category: "back",
    baseImage: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1796710208/verio-white_3.avif",
    partOverrides: {
      upholstery: {
        masksByMaterial: {
          velvet: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1798534275/vb-v.png",
          boucle: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1798533319/vb-bb.png",
          leather: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1798533898/vb-l.png",
        },
        // textureMask: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1798460810/peo.png",
      },
      base: {
        optionImages: {
          walnut: "/cld/<cloud>/image/upload/f_auto/q_auto:best/w_1600,c_limit/furnwalk/vip/side-base-walnut.png",
          oak: "/cld/<cloud>/image/upload/f_auto/q_auto:best/w_1600,c_limit/furnwalk/vip/side-base-oak.png",
          rosewood: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1798465372/ddd.png",
          default: "/cld/<cloud>/image/upload/f_auto/q_auto:best/w_1600,c_limit/furnwalk/vip/side-base-travertine.png",
          hardwood: "/cld/<cloud>/image/upload/f_auto/q_auto:best/w_1600,c_limit/furnwalk/vip/side-base-travertine.png",
        },
      },
      rims: {
        optionImages: {
          brass: "/cld/<cloud>/image/upload/f_auto/q_auto:best/w_1600,c_limit/furnwalk/vip/side-rim-brass.png",
          gunmetal: "/cld/<cloud>/image/upload/f_auto/q_auto:best/w_1600,c_limit/furnwalk/vip/side-rim-gunmetal.png",
        },
      },
    },
  },
    {
      id: "interior",
      label: "Interior Context",
      category: "interior",
      baseImage: "/cld/<cloud>/image/upload/f_auto/q_auto:best/w_1600,c_limit/furnwalk/vip/interior-base.jpg",
      partOverrides: {
        upholstery: {
          textureMask: "/cld/<cloud>/image/upload/f_auto/q_auto:best/w_1600,c_limit/furnwalk/vip/interior-seat-gray.png",
        },
        base: {
          optionImages: {
            walnut: "/cld/<cloud>/image/upload/f_auto/q_auto:best/w_1600,c_limit/furnwalk/vip/interior-base-walnut.png",
            oak: "/cld/<cloud>/image/upload/f_auto/q_auto:best/w_1600,c_limit/furnwalk/vip/interior-base-oak.png",
          },
        },
      },
    },
  ],

  // 1-Click Curated Presets
  presets: [
    {
      id: "milano-warm",
      name: "Milano Warm",
      description: "Pearl Bouclé + Smoked Walnut",
      selections: {
        upholstery: { materialId: "boucle", optionKey: "pearl" },
        base: { materialId: "veneer", optionKey: "walnut" },
        rims: { materialId: "metal", optionKey: "brass" },
        pillows: { materialId: "pillow-velvet", optionKey: "rust" },
      },
      showPillows: true,
      showPillowBelts: true,
    },
    {
      id: "emerald-lounge",
      name: "Emerald Lounge",
      description: "Emerald Velvet + Travertine",
      selections: {
        upholstery: { materialId: "velvet", optionKey: "emerald" },
        base: { materialId: "travertine", optionKey: "ivory-trav" },
        rims: { materialId: "metal", optionKey: "gunmetal" },
      },
      showPillows: false,
    },
  ],

  dimensions: {
    metric: "W. 238 x H. 80 x D. 113 cm",
    imperial: '93.7"w x 31.5"h x 44.5"d',
    list: ["Width: 238 cm (93.7\")", "Height: 80 cm (31.5\")", "Depth: 113 cm (44.5\")"],
  },
  details:
    "Upholstered in TECHNO 2D, 3D or 4D fabric. Completely hand-made, entirely constructed with bi-density HR polyurethane foam on a solid wood frame. Exceptional comfort and bold design.",
},
  "onsa": {
    id: "onsa",
    category: "Sofas",
    name: "Onsa",
    type: "Curved 3-Seat Sofa",
    designer: "Sacha Lakic",
    // baseImage: "/Catalogue Images/Sofa Sets/ci6.jpg",

    upholstery: [
      {
        name: "Velvet - Glacier Blue",
        hex: "#a5835a",
        image: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1796999151/onsa-og_1.avif",
        // Thumbnail strip images for Glacier Blue
        gallery: [
          { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1796999152/onsa-og_2.avif", label: "Side Profile", category: "angle" },
          { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1796999140/onsa-back.avif", label: "Back View", category: "angle" },
          // { url: "/images/sofa/blue-room.jpg", label: "Living Room", category: "interior" },
        ],
        // Editorial grid images below for Glacier Blue
        showcaseImages: [
          { url: "/gallery/g9.jpg", caption: "Glacier Blue in open living space" },
          { url: "/gallery/g10.jpg", caption: "Glacier Blue velvet grain" },
        ],
      },
      {
        name: "Boucle - Pearl",
        hex: "#9d6649",
        image: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1796999153/onsa-orange_1.avif",
        // Thumbnail strip images for Pearl
        gallery: [
          { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1796999154/onsa-orange_2.avif", label: "Side Profile", category: "angle" },
          { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1796999140/onsa-back.avif", label: "Back View", category: "angle" },
          // { url: "/images/sofa/pearl-room.jpg", label: "Living Room", category: "interior" },
        ],
        // Editorial grid images below for Pearl
        showcaseImages: [
          { url: "/images/sofa/pearl-interior-1.jpg", caption: "Pearl Boucle in sunlit lounge" },
          { url: "/images/sofa/pearl-detail-1.jpg", caption: "Pearl Boucle weave close-up" },
        ],
      },
      {
        name: "Velvet - Deep Emerald",
        hex: "#645141",
        image: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1796999142/onsa-cocoa_1.avif",
        gallery: [
          { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1796999143/onsa-cocoa_2.avif", label: "Side Profile", category: "angle" },
          { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1796999140/onsa-back.avif", label: "Back View", category: "angle" },
          // { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1796999140/onsa-back.avif", label: "Living Room", category: "interior" },
        ],
        showcaseImages: [
          { url: "/images/sofa/emerald-interior-1.jpg", caption: "Deep Emerald studio showcase" },
        ],
      },
      {
        name: "Velvet - Glacier Blue",
        hex: "#af8a7d",
        image: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1796999158/onsa-rose_1.avif",
        // Thumbnail strip images for Glacier Blue
        gallery: [
          { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1796999159/onsa-rose_2.avif", label: "Side Profile", category: "angle" },
          { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1796999140/onsa-back.avif", label: "Back View", category: "angle" },
          // { url: "/images/sofa/blue-room.jpg", label: "Living Room", category: "interior" },
        ],
        // Editorial grid images below for Glacier Blue
        showcaseImages: [
          { url: "/gallery/g9.jpg", caption: "Glacier Blue in open living space" },
          { url: "/gallery/g10.jpg", caption: "Glacier Blue velvet grain" },
        ],
      },
      {
        name: "Boucle - Pearl",
        hex: "#6b4244",
        image: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1796999156/onsa-plum_1.avif",
        // Thumbnail strip images for Pearl
        gallery: [
          { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1796999157/onsa-plum_2.avif", label: "Side Profile", category: "angle" },
          { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1796999140/onsa-back.avif", label: "Back View", category: "angle" },
          // { url: "/images/sofa/pearl-room.jpg", label: "Living Room", category: "interior" },
        ],
        // Editorial grid images below for Pearl
        showcaseImages: [
          { url: "/images/sofa/pearl-interior-1.jpg", caption: "Pearl Boucle in sunlit lounge" },
          { url: "/images/sofa/pearl-detail-1.jpg", caption: "Pearl Boucle weave close-up" },
        ],
      },
      {
        name: "Velvet - Deep Emerald",
        hex: "#d2c9b7",
        image: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1796999147/onsa-ivory_1.avif",
        gallery: [
          { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1796999148/onsa-ivory_2.avif", label: "Side Profile", category: "angle" },
          { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1796999140/onsa-back.avif", label: "Back View", category: "angle" },
          // { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1796999140/onsa-back.avif", label: "Living Room", category: "interior" },
        ],
        showcaseImages: [
          { url: "/images/sofa/emerald-interior-1.jpg", caption: "Deep Emerald studio showcase" },
        ],
      },
      {
        name: "Velvet - Glacier Blue",
        hex: "#80826d",
        image: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1796999149/onsa-lgreen_1.avif",
        // Thumbnail strip images for Glacier Blue
        gallery: [
          { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1796999150/onsa-lgreen_2.avif", label: "Side Profile", category: "angle" },
          { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1796999140/onsa-back.avif", label: "Back View", category: "angle" },
          // { url: "/images/sofa/blue-room.jpg", label: "Living Room", category: "interior" },
        ],
        // Editorial grid images below for Glacier Blue
        showcaseImages: [
          { url: "/gallery/g9.jpg", caption: "Glacier Blue in open living space" },
          { url: "/gallery/g10.jpg", caption: "Glacier Blue velvet grain" },
        ],
      },
      {
        name: "Boucle - Pearl",
        hex: "#4b564b",
        image: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1796999144/onsa-dgreen_1.avif",
        // Thumbnail strip images for Pearl
        gallery: [
          { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1796999146/onsa-dgreen_2.avif", label: "Side Profile", category: "angle" },
          { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1796999140/onsa-back.avif", label: "Back View", category: "angle" },
          // { url: "/images/sofa/pearl-room.jpg", label: "Living Room", category: "interior" },
        ],
        // Editorial grid images below for Pearl
        showcaseImages: [
          { url: "/images/sofa/pearl-interior-1.jpg", caption: "Pearl Boucle in sunlit lounge" },
          { url: "/images/sofa/pearl-detail-1.jpg", caption: "Pearl Boucle weave close-up" },
        ],
      },
      {
        name: "Velvet - Deep Emerald",
        hex: "#65767a",
        image: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1796999141/onsa-blue_1.avif",
        gallery: [
          { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1796999141/onsa-blue_2.avif", label: "Side Profile", category: "angle" },
          { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1796999140/onsa-back.avif", label: "Back View", category: "angle" },
          // { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1796999140/onsa-back.avif", label: "Living Room", category: "interior" },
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
  "mesh": {
    id: "mesh",
    category: "Sofas",
    name: "Mesh",
    type: "Curved 3-Seat Sofa",
    designer: "Sacha Lakic",
    // baseImage: "/Catalogue Images/Sofa Sets/ci6.jpg",

    upholstery: [
      {
        name: "Velvet - Glacier Blue",
        hex: "#c8c3be",
        image: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1796999414/mesh-raw_1.avif",
        // Thumbnail strip images for Glacier Blue
        gallery: [
          { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1796999417/mesh-raw_4.avif", label: "Side Profile", category: "angle" },
          { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1796999415/mesh-raw_2.avif", label: "Seat View", category: "angle" },
          { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1796999416/mesh-raw_3.avif", label: "Living Room", category: "interior" },
        ],
        // Editorial grid images below for Glacier Blue
        showcaseImages: [
          { url: "/gallery/g9.jpg", caption: "Glacier Blue in open living space" },
          { url: "/gallery/g10.jpg", caption: "Glacier Blue velvet grain" },
        ],
      },
      {
        name: "Velvet - Glacier Blue",
        hex: "#79898d",
        image: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797432823/mesh-blue_1.avif",
        // Thumbnail strip images for Glacier Blue
        gallery: [
          { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797432825/mesh-blue_3.avif", label: "Side Profile", category: "angle" },
          { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797432824/mesh-blue_2.avif", label: "Seat View", category: "angle" },
          // { url: "/images/sofa/blue-room.jpg", label: "Living Room", category: "interior" },
        ],
        // Editorial grid images below for Glacier Blue
        showcaseImages: [
          { url: "/gallery/g9.jpg", caption: "Glacier Blue in open living space" },
          { url: "/gallery/g10.jpg", caption: "Glacier Blue velvet grain" },
        ],
      },
      {
        name: "Boucle - Pearl",
        hex: "#8d8b7b",
        image: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797432830/mesh-lg_1.avif",
        // Thumbnail strip images for Pearl
        gallery: [
          { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797432831/mesh-lg_2.avif", label: "Side Profile", category: "angle" },
          { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797432832/mesh-lg_3.avif", label: "Seat View", category: "angle" },
          // { url: "/images/sofa/pearl-room.jpg", label: "Living Room", category: "interior" },
        ],
        // Editorial grid images below for Pearl
        showcaseImages: [
          { url: "/images/sofa/pearl-interior-1.jpg", caption: "Pearl Boucle in sunlit lounge" },
          { url: "/images/sofa/pearl-detail-1.jpg", caption: "Pearl Boucle weave close-up" },
        ],
      },
      {
        name: "Velvet - Deep Emerald",
        hex: "#3e3f33",
        image: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797432826/mesh-dg_1.avif",
        gallery: [
          { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797432829/mesh-dg_3.avif", label: "Side Profile", category: "angle" },
          { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797432827/mesh-dg_2.avif", label: "Seat View", category: "angle" },
          // { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1796999140/onsa-back.avif", label: "Living Room", category: "interior" },
        ],
        showcaseImages: [
          { url: "/images/sofa/emerald-interior-1.jpg", caption: "Deep Emerald studio showcase" },
        ],
      },
      {
        name: "Velvet - Glacier Blue",
        hex: "#815740",
        image: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797432834/mesh-or_1.avif",
        // Thumbnail strip images for Glacier Blue
        gallery: [
          { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797432835/mesh-or_2.avif", label: "Side Profile", category: "angle" },
          { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797432837/mesh-or_3.avif", label: "Seat View", category: "angle" },
          // { url: "/images/sofa/blue-room.jpg", label: "Living Room", category: "interior" },
        ],
        // Editorial grid images below for Glacier Blue
        showcaseImages: [
          { url: "/gallery/g9.jpg", caption: "Glacier Blue in open living space" },
          { url: "/gallery/g10.jpg", caption: "Glacier Blue velvet grain" },
        ],
      },
      {
        name: "Boucle - Pearl",
        hex: "#af9287",
        image: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797432838/mesh-pink_1.avif",
        // Thumbnail strip images for Pearl
        gallery: [
          { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797432841/mesh-pink_3.avif", label: "Side Profile", category: "angle" },
          { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797432839/mesh-pink_2.avif", label: "Seat View", category: "angle" },
          // { url: "/images/sofa/pearl-room.jpg", label: "Living Room", category: "interior" },
        ],
        // Editorial grid images below for Pearl
        showcaseImages: [
          { url: "/images/sofa/pearl-interior-1.jpg", caption: "Pearl Boucle in sunlit lounge" },
          { url: "/images/sofa/pearl-detail-1.jpg", caption: "Pearl Boucle weave close-up" },
        ],
      },
      {
        name: "Velvet - Deep Emerald",
        hex: "#563635",
        image: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797432842/mesh-plum_1.avif",
        gallery: [
          { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797432845/mesh-plum_3.avif", label: "Side Profile", category: "angle" },
          { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797432843/mesh-plum_2.avif", label: "Seat View", category: "angle" },
          // { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1796999140/onsa-back.avif", label: "Living Room", category: "interior" },
        ],
        showcaseImages: [
          { url: "/images/sofa/emerald-interior-1.jpg", caption: "Deep Emerald studio showcase" },
        ],
      },
      // {
      //   name: "Velvet - Glacier Blue",
      //   hex: "#80826d",
      //   image: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1796999149/onsa-lgreen_1.avif",
      //   // Thumbnail strip images for Glacier Blue
      //   gallery: [
      //     { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1796999150/onsa-lgreen_2.avif", label: "Side Profile", category: "angle" },
      //     { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1796999140/onsa-back.avif", label: "Back View", category: "angle" },
      //     // { url: "/images/sofa/blue-room.jpg", label: "Living Room", category: "interior" },
      //   ],
      //   // Editorial grid images below for Glacier Blue
      //   showcaseImages: [
      //     { url: "/gallery/g9.jpg", caption: "Glacier Blue in open living space" },
      //     { url: "/gallery/g10.jpg", caption: "Glacier Blue velvet grain" },
      //   ],
      // },
      // {
      //   name: "Boucle - Pearl",
      //   hex: "#4b564b",
      //   image: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1796999144/onsa-dgreen_1.avif",
      //   // Thumbnail strip images for Pearl
      //   gallery: [
      //     { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1796999146/onsa-dgreen_2.avif", label: "Side Profile", category: "angle" },
      //     { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1796999140/onsa-back.avif", label: "Back View", category: "angle" },
      //     // { url: "/images/sofa/pearl-room.jpg", label: "Living Room", category: "interior" },
      //   ],
      //   // Editorial grid images below for Pearl
      //   showcaseImages: [
      //     { url: "/images/sofa/pearl-interior-1.jpg", caption: "Pearl Boucle in sunlit lounge" },
      //     { url: "/images/sofa/pearl-detail-1.jpg", caption: "Pearl Boucle weave close-up" },
      //   ],
      // },
      // {
      //   name: "Velvet - Deep Emerald",
      //   hex: "#65767a",
      //   image: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1796999141/onsa-blue_1.avif",
      //   gallery: [
      //     { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1796999141/onsa-blue_2.avif", label: "Side Profile", category: "angle" },
      //     { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1796999140/onsa-back.avif", label: "Back View", category: "angle" },
      //     // { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1796999140/onsa-back.avif", label: "Living Room", category: "interior" },
      //   ],
      //   showcaseImages: [
      //     { url: "/images/sofa/emerald-interior-1.jpg", caption: "Deep Emerald studio showcase" },
      //   ],
      // },
    ],

    // Fallback arrays (used if a color variant doesn't have its own images)
    gallery: [],
    showcaseImages: [],
  },
  "shyn": {
    id: "shyn",
    category: "Sofas",
    name: "Shyn",
    type: "Curved 3-Seat Sofa",
    designer: "Sacha Lakic",
    // baseImage: "/Catalogue Images/Sofa Sets/ci6.jpg",

    upholstery: [
      {
        name: "Velvet - Glacier Blue",
        hex: "#d2d2ce",
        image: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797000083/shyn-raw_1.avif",
        // Thumbnail strip images for Glacier Blue
        gallery: [
          { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797000086/shyn-raw_3.avif", label: "Side Profile", category: "angle" },
          { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797000084/shyn-raw_2.avif", label: "Back View", category: "angle" },
          { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797000087/shyn-raw_4.avif", label: "Living Room", category: "interior" },
        ],
        // Editorial grid images below for Glacier Blue
        showcaseImages: [
          { url: "/gallery/g9.jpg", caption: "Glacier Blue in open living space" },
          { url: "/gallery/g10.jpg", caption: "Glacier Blue velvet grain" },
        ],
      },
      {
        name: "Velvet - Glacier Blue",
        hex: "#6d8186",
        image: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797432995/shyn-blue_1.avif",
        // Thumbnail strip images for Glacier Blue
        gallery: [
          { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797432997/shyn-blue_2.avif", label: "Side Profile", category: "angle" },
          // { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1796999140/onsa-back.avif", label: "Back View", category: "angle" },
          // { url: "/images/sofa/blue-room.jpg", label: "Living Room", category: "interior" },
        ],
        // Editorial grid images below for Glacier Blue
        showcaseImages: [
          { url: "/gallery/g9.jpg", caption: "Glacier Blue in open living space" },
          { url: "/gallery/g10.jpg", caption: "Glacier Blue velvet grain" },
        ],
      },
      {
        name: "Boucle - Pearl",
        hex: "#959688",
        image: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797432999/shyn-lg_1.avif",
        // Thumbnail strip images for Pearl
        gallery: [
          { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797433001/shyn-lg_2.avif", label: "Side Profile", category: "angle" },
          // { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1796999140/onsa-back.avif", label: "Back View", category: "angle" },
          // { url: "/images/sofa/pearl-room.jpg", label: "Living Room", category: "interior" },
        ],
        // Editorial grid images below for Pearl
        showcaseImages: [
          { url: "/images/sofa/pearl-interior-1.jpg", caption: "Pearl Boucle in sunlit lounge" },
          { url: "/images/sofa/pearl-detail-1.jpg", caption: "Pearl Boucle weave close-up" },
        ],
      },
      {
        name: "Velvet - Deep Emerald",
        hex: "#56594d",
        image: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797432997/shyn-dg_1.avif",
        gallery: [
          { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797432998/shyn-dg_2.avif", label: "Side Profile", category: "angle" },
          // { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1796999140/onsa-back.avif", label: "Back View", category: "angle" },
          // { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1796999140/onsa-back.avif", label: "Living Room", category: "interior" },
        ],
        showcaseImages: [
          { url: "/images/sofa/emerald-interior-1.jpg", caption: "Deep Emerald studio showcase" },
        ],
      },
      {
        name: "Velvet - Glacier Blue",
        hex: "#b89b90",
        image: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797433005/shyn-pink_1.avif",
        // Thumbnail strip images for Glacier Blue
        gallery: [
          { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797433006/shyn-pink_2.avif", label: "Side Profile", category: "angle" },
          // { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1796999140/onsa-back.avif", label: "Back View", category: "angle" },
          // { url: "/images/sofa/blue-room.jpg", label: "Living Room", category: "interior" },
        ],
        // Editorial grid images below for Glacier Blue
        showcaseImages: [
          { url: "/gallery/g9.jpg", caption: "Glacier Blue in open living space" },
          { url: "/gallery/g10.jpg", caption: "Glacier Blue velvet grain" },
        ],
      },
      {
        name: "Boucle - Pearl",
        hex: "#6a4a49",
        image: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797433008/shyn-plum_1.avif",
        // Thumbnail strip images for Pearl
        gallery: [
          { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797433010/shyn-plum_2.avif", label: "Side Profile", category: "angle" },
          // { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1796999140/onsa-back.avif", label: "Back View", category: "angle" },
          // { url: "/images/sofa/pearl-room.jpg", label: "Living Room", category: "interior" },
        ],
        // Editorial grid images below for Pearl
        showcaseImages: [
          { url: "/images/sofa/pearl-interior-1.jpg", caption: "Pearl Boucle in sunlit lounge" },
          { url: "/images/sofa/pearl-detail-1.jpg", caption: "Pearl Boucle weave close-up" },
        ],
      },
      {
        name: "Velvet - Deep Emerald",
        hex: "#976a50",
        image: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797433002/shyn-or_1.avif",
        gallery: [
          { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797433003/shyn-or_2.avif", label: "Side Profile", category: "angle" },
          // { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1796999140/onsa-back.avif", label: "Back View", category: "angle" },
          // { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1796999140/onsa-back.avif", label: "Living Room", category: "interior" },
        ],
        showcaseImages: [
          { url: "/images/sofa/emerald-interior-1.jpg", caption: "Deep Emerald studio showcase" },
        ],
      },
      // {
      //   name: "Velvet - Glacier Blue",
      //   hex: "#80826d",
      //   image: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1796999149/onsa-lgreen_1.avif",
      //   // Thumbnail strip images for Glacier Blue
      //   gallery: [
      //     { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1796999150/onsa-lgreen_2.avif", label: "Side Profile", category: "angle" },
      //     { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1796999140/onsa-back.avif", label: "Back View", category: "angle" },
      //     // { url: "/images/sofa/blue-room.jpg", label: "Living Room", category: "interior" },
      //   ],
      //   // Editorial grid images below for Glacier Blue
      //   showcaseImages: [
      //     { url: "/gallery/g9.jpg", caption: "Glacier Blue in open living space" },
      //     { url: "/gallery/g10.jpg", caption: "Glacier Blue velvet grain" },
      //   ],
      // },
      // {
      //   name: "Boucle - Pearl",
      //   hex: "#4b564b",
      //   image: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1796999144/onsa-dgreen_1.avif",
      //   // Thumbnail strip images for Pearl
      //   gallery: [
      //     { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1796999146/onsa-dgreen_2.avif", label: "Side Profile", category: "angle" },
      //     { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1796999140/onsa-back.avif", label: "Back View", category: "angle" },
      //     // { url: "/images/sofa/pearl-room.jpg", label: "Living Room", category: "interior" },
      //   ],
      //   // Editorial grid images below for Pearl
      //   showcaseImages: [
      //     { url: "/images/sofa/pearl-interior-1.jpg", caption: "Pearl Boucle in sunlit lounge" },
      //     { url: "/images/sofa/pearl-detail-1.jpg", caption: "Pearl Boucle weave close-up" },
      //   ],
      // },
      // {
      //   name: "Velvet - Deep Emerald",
      //   hex: "#65767a",
      //   image: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1796999141/onsa-blue_1.avif",
      //   gallery: [
      //     { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1796999141/onsa-blue_2.avif", label: "Side Profile", category: "angle" },
      //     { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1796999140/onsa-back.avif", label: "Back View", category: "angle" },
      //     // { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1796999140/onsa-back.avif", label: "Living Room", category: "interior" },
      //   ],
      //   showcaseImages: [
      //     { url: "/images/sofa/emerald-interior-1.jpg", caption: "Deep Emerald studio showcase" },
      //   ],
      // },
    ],

    // Fallback arrays (used if a color variant doesn't have its own images)
    gallery: [],
    showcaseImages: [],
  },
  "blew": {
    id: "blew",
    category: "Sofas",
    name: "Blew",
    type: "Curved 3-Seat Sofa",
    designer: "Sacha Lakic",
    // baseImage: "/Catalogue Images/Sofa Sets/ci6.jpg",

    upholstery: [
      {
        name: "Velvet - Glacier Blue",
        hex: "#52646a",
        image: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797000170/blew-raw_1.avif",
        // Thumbnail strip images for Glacier Blue
        gallery: [
          { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797000172/blew-raw_3.avif", label: "Side Profile", category: "angle" },
          { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797000170/blew-raw_2.avif", label: "Living Room", category: "interior" },
          { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797000174/blew-raw_4.avif", label: "Living Room", category: "interior" },
        ],
        // Editorial grid images below for Glacier Blue
        showcaseImages: [
          { url: "/gallery/g9.jpg", caption: "Glacier Blue in open living space" },
          { url: "/gallery/g10.jpg", caption: "Glacier Blue velvet grain" },
        ],
      },
      {
        name: "Boucle - Pearl",
        hex: "#5e6156",
        image: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797433207/blew-lg_1.avif",
        // Thumbnail strip images for Pearl
        gallery: [
          { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797433209/blew-lg_2.avif", label: "Side Profile", category: "angle" },
          // { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1796999140/onsa-back.avif", label: "Back View", category: "angle" },
          // { url: "/images/sofa/pearl-room.jpg", label: "Living Room", category: "interior" },
        ],
        // Editorial grid images below for Pearl
        showcaseImages: [
          { url: "/images/sofa/pearl-interior-1.jpg", caption: "Pearl Boucle in sunlit lounge" },
          { url: "/images/sofa/pearl-detail-1.jpg", caption: "Pearl Boucle weave close-up" },
        ],
      },
      {
        name: "Velvet - Deep Emerald",
        hex: "#3d3e32",
        image: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797433201/blew-dg_1.avif",
        gallery: [
          { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797433203/blew-dg_2.avif", label: "Side Profile", category: "angle" },
          // { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1796999140/onsa-back.avif", label: "Back View", category: "angle" },
          // { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1796999140/onsa-back.avif", label: "Living Room", category: "interior" },
        ],
        showcaseImages: [
          { url: "/images/sofa/emerald-interior-1.jpg", caption: "Deep Emerald studio showcase" },
        ],
      },
      {
        name: "Velvet - Glacier Blue",
        hex: "#9f8277",
        image: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797433216/blew-rose_1.avif",
        // Thumbnail strip images for Glacier Blue
        gallery: [
          { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797433219/blew-rose_2.avif", label: "Side Profile", category: "angle" },
          // { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1796999140/onsa-back.avif", label: "Back View", category: "angle" },
          // { url: "/images/sofa/blue-room.jpg", label: "Living Room", category: "interior" },
        ],
        // Editorial grid images below for Glacier Blue
        showcaseImages: [
          { url: "/gallery/g9.jpg", caption: "Glacier Blue in open living space" },
          { url: "/gallery/g10.jpg", caption: "Glacier Blue velvet grain" },
        ],
      },
      {
        name: "Boucle - Pearl",
        hex: "#664140",
        image: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797433213/blew-plum_1.avif",
        // Thumbnail strip images for Pearl
        gallery: [
          { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797433215/blew-plum_2.avif", label: "Side Profile", category: "angle" },
          // { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1796999140/onsa-back.avif", label: "Back View", category: "angle" },
          // { url: "/images/sofa/pearl-room.jpg", label: "Living Room", category: "interior" },
        ],
        // Editorial grid images below for Pearl
        showcaseImages: [
          { url: "/images/sofa/pearl-interior-1.jpg", caption: "Pearl Boucle in sunlit lounge" },
          { url: "/images/sofa/pearl-detail-1.jpg", caption: "Pearl Boucle weave close-up" },
        ],
      },
      {
        name: "Velvet - Deep Emerald",
        hex: "#7c503a",
        image: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797433210/blew-or_1.avif",
        gallery: [
          { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797433212/blew-or_2.avif", label: "Side Profile", category: "angle" },
          // { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1796999140/onsa-back.avif", label: "Back View", category: "angle" },
          // { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1796999140/onsa-back.avif", label: "Living Room", category: "interior" },
        ],
        showcaseImages: [
          { url: "/images/sofa/emerald-interior-1.jpg", caption: "Deep Emerald studio showcase" },
        ],
      },
      {
        name: "Velvet - Glacier Blue",
        hex: "#c0b7ac",
        image: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797433204/blew-ivory_1.avif",
        // Thumbnail strip images for Glacier Blue
        gallery: [
          { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797433206/blew-ivory_2.avif", label: "Side Profile", category: "angle" },
          // { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1796999140/onsa-back.avif", label: "Back View", category: "angle" },
          // { url: "/images/sofa/blue-room.jpg", label: "Living Room", category: "interior" },
        ],
        // Editorial grid images below for Glacier Blue
        showcaseImages: [
          { url: "/gallery/g9.jpg", caption: "Glacier Blue in open living space" },
          { url: "/gallery/g10.jpg", caption: "Glacier Blue velvet grain" },
        ],
      },
      // {
      //   name: "Boucle - Pearl",
      //   hex: "#4b564b",
      //   image: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1796999144/onsa-dgreen_1.avif",
      //   // Thumbnail strip images for Pearl
      //   gallery: [
      //     { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1796999146/onsa-dgreen_2.avif", label: "Side Profile", category: "angle" },
      //     { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1796999140/onsa-back.avif", label: "Back View", category: "angle" },
      //     // { url: "/images/sofa/pearl-room.jpg", label: "Living Room", category: "interior" },
      //   ],
      //   // Editorial grid images below for Pearl
      //   showcaseImages: [
      //     { url: "/images/sofa/pearl-interior-1.jpg", caption: "Pearl Boucle in sunlit lounge" },
      //     { url: "/images/sofa/pearl-detail-1.jpg", caption: "Pearl Boucle weave close-up" },
      //   ],
      // },
      // {
      //   name: "Velvet - Deep Emerald",
      //   hex: "#65767a",
      //   image: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1796999141/onsa-blue_1.avif",
      //   gallery: [
      //     { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1796999141/onsa-blue_2.avif", label: "Side Profile", category: "angle" },
      //     { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1796999140/onsa-back.avif", label: "Back View", category: "angle" },
      //     // { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1796999140/onsa-back.avif", label: "Living Room", category: "interior" },
      //   ],
      //   showcaseImages: [
      //     { url: "/images/sofa/emerald-interior-1.jpg", caption: "Deep Emerald studio showcase" },
      //   ],
      // },
    ],

    // Fallback arrays (used if a color variant doesn't have its own images)
    gallery: [],
    showcaseImages: [],
  },
  "quet": {
    id: "quet",
    category: "Sofas",
    name: "Quet",
    type: "Curved 3-Seat Sofa",
    designer: "Sacha Lakic",
    // baseImage: "/Catalogue Images/Sofa Sets/ci6.jpg",

    upholstery: [
      {
        name: "Velvet - Glacier Blue",
        hex: "#dcd2d0",
        image: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797000323/quet-raw_1.avif",
        // Thumbnail strip images for Glacier Blue
        gallery: [
          { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797000325/quet-raw_2.avif", label: "Side Profile", category: "angle" },
          { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797000327/quet-raw_3.avif", label: "Back View", category: "angle" },
          { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797488184/quet-int.avif", label: "Living Room", category: "interior" },
          { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797488185/quet-intt.avif", label: "Living Room", category: "interior" },
        ],
        // Editorial grid images below for Glacier Blue
        showcaseImages: [
          { url: "/gallery/g9.jpg", caption: "Glacier Blue in open living space" },
          { url: "/gallery/g10.jpg", caption: "Glacier Blue velvet grain" },
        ],
      },
      {
        name: "Boucle - Pearl",
        hex: "#8d8c80",
        image: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797485648/quet-lg_1.avif",
        // Thumbnail strip images for Pearl
        gallery: [
          { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797485648/quet-lg_2.avif", label: "Side Profile", category: "angle" },
          { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797485649/quet-lg_3.avif", label: "Back View", category: "angle" },
          // { url: "/images/sofa/pearl-room.jpg", label: "Living Room", category: "interior" },
        ],
        // Editorial grid images below for Pearl
        showcaseImages: [
          { url: "/images/sofa/pearl-interior-1.jpg", caption: "Pearl Boucle in sunlit lounge" },
          { url: "/images/sofa/pearl-detail-1.jpg", caption: "Pearl Boucle weave close-up" },
        ],
      },
      {
        name: "Velvet - Deep Emerald",
        hex: "#3f4234",
        image: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797485645/quet-dg_1.avif",
        gallery: [
          { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797485647/quet-dg_2.avif", label: "Side Profile", category: "angle" },
          { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797485647/quet-dg_3.avif", label: "Back View", category: "angle" },
          // { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1796999140/onsa-back.avif", label: "Living Room", category: "interior" },
        ],
        showcaseImages: [
          { url: "/images/sofa/emerald-interior-1.jpg", caption: "Deep Emerald studio showcase" },
        ],
      },
      {
        name: "Velvet - Glacier Blue",
        hex: "#c0a19a",
        image: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797485652/quet-rose_1.avif",
        // Thumbnail strip images for Glacier Blue
        gallery: [
          { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797485653/quet-rose_3.avif", label: "Side Profile", category: "angle" },
          { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797485652/quet-rose_2.avif", label: "Back View", category: "angle" },
          // { url: "/images/sofa/blue-room.jpg", label: "Living Room", category: "interior" },
        ],
        // Editorial grid images below for Glacier Blue
        showcaseImages: [
          { url: "/gallery/g9.jpg", caption: "Glacier Blue in open living space" },
          { url: "/gallery/g10.jpg", caption: "Glacier Blue velvet grain" },
        ],
      },
      {
        name: "Boucle - Pearl",
        hex: "#724849",
        image: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797485650/quet-plum_1.avif",
        // Thumbnail strip images for Pearl
        gallery: [
          { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797485651/quet-plum_2.avif", label: "Side Profile", category: "angle" },
          { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797485651/quet-plum_3.avif", label: "Back View", category: "angle" },
          // { url: "/images/sofa/pearl-room.jpg", label: "Living Room", category: "interior" },
        ],
        // Editorial grid images below for Pearl
        showcaseImages: [
          { url: "/images/sofa/pearl-interior-1.jpg", caption: "Pearl Boucle in sunlit lounge" },
          { url: "/images/sofa/pearl-detail-1.jpg", caption: "Pearl Boucle weave close-up" },
        ],
      },
      {
        name: "Velvet - Deep Emerald",
        hex: "#829399",
        image: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797485644/quet-blue_1.avif",
        gallery: [
          { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797485644/quet-blue_2.avif", label: "Side Profile", category: "angle" },
          { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797485644/quet-blue_3.avif", label: "Back View", category: "angle" },
          // { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1796999140/onsa-back.avif", label: "Living Room", category: "interior" },
        ],
        showcaseImages: [
          { url: "/images/sofa/emerald-interior-1.jpg", caption: "Deep Emerald studio showcase" },
        ],
      },
      {
        name: "Velvet - Glacier Blue",
        hex: "#887668",
        image: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797485645/quet-cocoa_1.avif",
        // Thumbnail strip images for Glacier Blue
        gallery: [
          { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797485645/quet-cocoa_3.avif", label: "Side Profile", category: "angle" },
          { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797485645/quet-cocoa_2.avif", label: "Back View", category: "angle" },
          // { url: "/images/sofa/blue-room.jpg", label: "Living Room", category: "interior" },
        ],
        // Editorial grid images below for Glacier Blue
        showcaseImages: [
          { url: "/gallery/g9.jpg", caption: "Glacier Blue in open living space" },
          { url: "/gallery/g10.jpg", caption: "Glacier Blue velvet grain" },
        ],
      },
      // {
      //   name: "Boucle - Pearl",
      //   hex: "#4b564b",
      //   image: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1796999144/onsa-dgreen_1.avif",
      //   // Thumbnail strip images for Pearl
      //   gallery: [
      //     { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1796999146/onsa-dgreen_2.avif", label: "Side Profile", category: "angle" },
      //     { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1796999140/onsa-back.avif", label: "Back View", category: "angle" },
      //     // { url: "/images/sofa/pearl-room.jpg", label: "Living Room", category: "interior" },
      //   ],
      //   // Editorial grid images below for Pearl
      //   showcaseImages: [
      //     { url: "/images/sofa/pearl-interior-1.jpg", caption: "Pearl Boucle in sunlit lounge" },
      //     { url: "/images/sofa/pearl-detail-1.jpg", caption: "Pearl Boucle weave close-up" },
      //   ],
      // },
      // {
      //   name: "Velvet - Deep Emerald",
      //   hex: "#65767a",
      //   image: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1796999141/onsa-blue_1.avif",
      //   gallery: [
      //     { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1796999141/onsa-blue_2.avif", label: "Side Profile", category: "angle" },
      //     { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1796999140/onsa-back.avif", label: "Back View", category: "angle" },
      //     // { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1796999140/onsa-back.avif", label: "Living Room", category: "interior" },
      //   ],
      //   showcaseImages: [
      //     { url: "/images/sofa/emerald-interior-1.jpg", caption: "Deep Emerald studio showcase" },
      //   ],
      // },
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
    // baseImage: "/Catalogue Images/Sofa Sets/ci6.jpg",

    upholstery: [
      {
        name: "Velvet - Glacier Blue",
        hex: "#c5b5a3",
        image: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797490408/encore-og_1.avif",
        // Thumbnail strip images for Glacier Blue
        gallery: [
          { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797490409/encore-og_3.avif", label: "Side Profile", category: "angle" },
          { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797490409/encore-og_2.avif", label: "Back View", category: "angle" },
          { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797491698/encore-int.avif", label: "Living Room", category: "interior" },
          { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797491698/encore-intt.avif", label: "Living Room", category:"interior" },
        ],
        // Editorial grid images below for Glacier Blue
        showcaseImages: [
          { url: "/gallery/g9.jpg", caption: "Glacier Blue in open living space" },
          { url: "/gallery/g10.jpg", caption: "Glacier Blue velvet grain" },
        ],
      },
      {
        name: "Boucle - Pearl",
        hex: "#796659",
        image: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797432059/encore-coco_1.avif",
        // Thumbnail strip images for Pearl
        gallery: [
          { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797432060/encore-coco_2.avif", label: "Side Profile", category: "angle" },
          { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797432059/encore-coco_3.avif", label: "Back View", category: "angle" },
          // { url: "/images/sofa/pearl-room.jpg", label: "Living Room", category: "interior" },
        ],
        // Editorial grid images below for Pearl
        showcaseImages: [
          { url: "/images/sofa/pearl-interior-1.jpg", caption: "Pearl Boucle in sunlit lounge" },
          { url: "/images/sofa/pearl-detail-1.jpg", caption: "Pearl Boucle weave close-up" },
        ],
      },
      {
        name: "Velvet - Deep Emerald",
        hex: "#989c87",
        image: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797432060/encore-lg_1.avif",
        gallery: [
          { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797432060/encore-lg_2.avif", label: "Side Profile", category: "angle" },
          { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797432060/encore-lg_3.avif", label: "Back View", category: "angle" },
          // { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1796999140/onsa-back.avif", label: "Living Room", category: "interior" },
        ],
        showcaseImages: [
          { url: "/images/sofa/emerald-interior-1.jpg", caption: "Deep Emerald studio showcase" },
        ],
      },
      {
        name: "Velvet - Glacier Blue",
        hex: "#464b3e",
        image: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797432059/encore-dg_1.avif",
        // Thumbnail strip images for Glacier Blue
        gallery: [
          { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797432060/encore-dg_2.avif", label: "Side Profile", category: "angle" },
          { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797432060/encore-dg_3.avif", label: "Back View", category: "angle" },
          // { url: "/images/sofa/blue-room.jpg", label: "Living Room", category: "interior" },
        ],
        // Editorial grid images below for Glacier Blue
        showcaseImages: [
          { url: "/gallery/g9.jpg", caption: "Glacier Blue in open living space" },
          { url: "/gallery/g10.jpg", caption: "Glacier Blue velvet grain" },
        ],
      },
      {
        name: "Boucle - Pearl",
        hex: "#aa8279",
        image: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797432061/encore-pink_1.avif",
        // Thumbnail strip images for Pearl
        gallery: [
          { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797432061/encore-pink_3.avif", label: "Side Profile", category: "angle" },
          { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797432061/encore-pink_2.avif", label: "Back View", category: "angle" },
          // { url: "/images/sofa/pearl-room.jpg", label: "Living Room", category: "interior" },
        ],
        // Editorial grid images below for Pearl
        showcaseImages: [
          { url: "/images/sofa/pearl-interior-1.jpg", caption: "Pearl Boucle in sunlit lounge" },
          { url: "/images/sofa/pearl-detail-1.jpg", caption: "Pearl Boucle weave close-up" },
        ],
      },
      {
        name: "Velvet - Deep Emerald",
        hex: "#5d393c",
        image: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797432062/encore-plum_1.avif",
        gallery: [
          { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797432064/encore-plum_2.avif", label: "Side Profile", category: "angle" },
          { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797432064/encore-plum_3.avif", label: "Back View", category: "angle" },
          // { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1796999140/onsa-back.avif", label: "Living Room", category: "interior" },
        ],
        showcaseImages: [
          { url: "/images/sofa/emerald-interior-1.jpg", caption: "Deep Emerald studio showcase" },
        ],
      },
      {
        name: "Velvet - Glacier Blue",
        hex: "#74878f",
        image: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797432059/encore-blue_1.avif",
        // Thumbnail strip images for Glacier Blue
        gallery: [
          { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797432059/encore-blue_2.avif", label: "Side Profile", category: "angle" },
          { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797432059/encore-blue_3.avif", label: "Back View", category: "angle" },
          // { url: "/images/sofa/blue-room.jpg", label: "Living Room", category: "interior" },
        ],
        // Editorial grid images below for Glacier Blue
        showcaseImages: [
          { url: "/gallery/g9.jpg", caption: "Glacier Blue in open living space" },
          { url: "/gallery/g10.jpg", caption: "Glacier Blue velvet grain" },
        ],
      },
      // {
      //   name: "Boucle - Pearl",
      //   hex: "#4b564b",
      //   image: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1796999144/onsa-dgreen_1.avif",
      //   // Thumbnail strip images for Pearl
      //   gallery: [
      //     { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1796999146/onsa-dgreen_2.avif", label: "Side Profile", category: "angle" },
      //     { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1796999140/onsa-back.avif", label: "Back View", category: "angle" },
      //     // { url: "/images/sofa/pearl-room.jpg", label: "Living Room", category: "interior" },
      //   ],
      //   // Editorial grid images below for Pearl
      //   showcaseImages: [
      //     { url: "/images/sofa/pearl-interior-1.jpg", caption: "Pearl Boucle in sunlit lounge" },
      //     { url: "/images/sofa/pearl-detail-1.jpg", caption: "Pearl Boucle weave close-up" },
      //   ],
      // },
      // {
      //   name: "Velvet - Deep Emerald",
      //   hex: "#65767a",
      //   image: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1796999141/onsa-blue_1.avif",
      //   gallery: [
      //     { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1796999141/onsa-blue_2.avif", label: "Side Profile", category: "angle" },
      //     { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1796999140/onsa-back.avif", label: "Back View", category: "angle" },
      //     // { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1796999140/onsa-back.avif", label: "Living Room", category: "interior" },
      //   ],
      //   showcaseImages: [
      //     { url: "/images/sofa/emerald-interior-1.jpg", caption: "Deep Emerald studio showcase" },
      //   ],
      // },
    ],

    // Fallback arrays (used if a color variant doesn't have its own images)
    gallery: [],
    showcaseImages: [],
  },
  "muave": {
    id: "muave",
    category: "Sofas",
    name: "Muave",
    type: "Curved 3-Seat Sofa",
    designer: "Sacha Lakic",
    // baseImage: "/Catalogue Images/Sofa Sets/ci6.jpg",

    upholstery: [
      {
        name: "Velvet - Glacier Blue",
        hex: "#2b3134",
        image: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797493794/muave-og.avif",
        // Thumbnail strip images for Glacier Blue
        gallery: [
          { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797493794/muave-og_2.avif", label: "Side Profile", category: "angle" },
          // { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797490409/encore-og_2.avif", label: "Back View", category: "angle" },
          { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797494293/y6tedcqc2cmjao7wbtb3.avif", label: "Living Room", category: "interior" },
          // { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797491698/encore-intt.avif", label: "Living Room", category:"interior" },
        ],
        // Editorial grid images below for Glacier Blue
        showcaseImages: [
          { url: "/gallery/g9.jpg", caption: "Glacier Blue in open living space" },
          { url: "/gallery/g10.jpg", caption: "Glacier Blue velvet grain" },
        ],
      },
      {
        name: "Boucle - Pearl",
        hex: "#757668",
        image: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797432219/muave-lg_1.avif",
        // Thumbnail strip images for Pearl
        gallery: [
          { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797432220/muave-lg_2.avif", label: "Side Profile", category: "angle" },
          // { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797432059/encore-coco_3.avif", label: "Back View", category: "angle" },
          // { url: "/images/sofa/pearl-room.jpg", label: "Living Room", category: "interior" },
        ],
        // Editorial grid images below for Pearl
        showcaseImages: [
          { url: "/images/sofa/pearl-interior-1.jpg", caption: "Pearl Boucle in sunlit lounge" },
          { url: "/images/sofa/pearl-detail-1.jpg", caption: "Pearl Boucle weave close-up" },
        ],
      },
      {
        name: "Velvet - Deep Emerald",
        hex: "#49565f",
        image: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797432219/muave-blue_1.avif",
        gallery: [
          { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797432219/muave-blue_2.avif", label: "Side Profile", category: "angle" },
          // { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797432060/encore-lg_3.avif", label: "Back View", category: "angle" },
          // { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1796999140/onsa-back.avif", label: "Living Room", category: "interior" },
        ],
        showcaseImages: [
          { url: "/images/sofa/emerald-interior-1.jpg", caption: "Deep Emerald studio showcase" },
        ],
      },
      {
        name: "Velvet - Glacier Blue",
        hex: "#8b6d6a",
        image: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797432220/muave-pink_1.avif",
        // Thumbnail strip images for Glacier Blue
        gallery: [
          { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797432220/muave-pink_2.avif", label: "Side Profile", category: "angle" },
          // { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797432060/encore-dg_3.avif", label: "Back View", category: "angle" },
          // { url: "/images/sofa/blue-room.jpg", label: "Living Room", category: "interior" },
        ],
        // Editorial grid images below for Glacier Blue
        showcaseImages: [
          { url: "/gallery/g9.jpg", caption: "Glacier Blue in open living space" },
          { url: "/gallery/g10.jpg", caption: "Glacier Blue velvet grain" },
        ],
      },
      {
        name: "Boucle - Pearl",
        hex: "#5c3e43",
        image: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797432221/muave-plum_1.avif",
        // Thumbnail strip images for Pearl
        gallery: [
          { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797432222/muave-plum_2.avif", label: "Side Profile", category: "angle" },
          // { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797432061/encore-pink_2.avif", label: "Back View", category: "angle" },
          // { url: "/images/sofa/pearl-room.jpg", label: "Living Room", category: "interior" },
        ],
        // Editorial grid images below for Pearl
        showcaseImages: [
          { url: "/images/sofa/pearl-interior-1.jpg", caption: "Pearl Boucle in sunlit lounge" },
          { url: "/images/sofa/pearl-detail-1.jpg", caption: "Pearl Boucle weave close-up" },
        ],
      },
      // {
      //   name: "Velvet - Deep Emerald",
      //   hex: "#d2c9b7",
      //   image: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797432062/encore-plum_1.avif",
      //   gallery: [
      //     { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797432064/encore-plum_2.avif", label: "Side Profile", category: "angle" },
      //     { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797432064/encore-plum_3.avif", label: "Back View", category: "angle" },
      //     // { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1796999140/onsa-back.avif", label: "Living Room", category: "interior" },
      //   ],
      //   showcaseImages: [
      //     { url: "/images/sofa/emerald-interior-1.jpg", caption: "Deep Emerald studio showcase" },
      //   ],
      // },
      // {
      //   name: "Velvet - Glacier Blue",
      //   hex: "#80826d",
      //   image: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797432059/encore-blue_1.avif",
      //   // Thumbnail strip images for Glacier Blue
      //   gallery: [
      //     { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797432059/encore-blue_2.avif", label: "Side Profile", category: "angle" },
      //     { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797432059/encore-blue_3.avif", label: "Back View", category: "angle" },
      //     // { url: "/images/sofa/blue-room.jpg", label: "Living Room", category: "interior" },
      //   ],
      //   // Editorial grid images below for Glacier Blue
      //   showcaseImages: [
      //     { url: "/gallery/g9.jpg", caption: "Glacier Blue in open living space" },
      //     { url: "/gallery/g10.jpg", caption: "Glacier Blue velvet grain" },
      //   ],
      // },
      // {
      //   name: "Boucle - Pearl",
      //   hex: "#4b564b",
      //   image: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1796999144/onsa-dgreen_1.avif",
      //   // Thumbnail strip images for Pearl
      //   gallery: [
      //     { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1796999146/onsa-dgreen_2.avif", label: "Side Profile", category: "angle" },
      //     { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1796999140/onsa-back.avif", label: "Back View", category: "angle" },
      //     // { url: "/images/sofa/pearl-room.jpg", label: "Living Room", category: "interior" },
      //   ],
      //   // Editorial grid images below for Pearl
      //   showcaseImages: [
      //     { url: "/images/sofa/pearl-interior-1.jpg", caption: "Pearl Boucle in sunlit lounge" },
      //     { url: "/images/sofa/pearl-detail-1.jpg", caption: "Pearl Boucle weave close-up" },
      //   ],
      // },
      // {
      //   name: "Velvet - Deep Emerald",
      //   hex: "#65767a",
      //   image: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1796999141/onsa-blue_1.avif",
      //   gallery: [
      //     { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1796999141/onsa-blue_2.avif", label: "Side Profile", category: "angle" },
      //     { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1796999140/onsa-back.avif", label: "Back View", category: "angle" },
      //     // { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1796999140/onsa-back.avif", label: "Living Room", category: "interior" },
      //   ],
      //   showcaseImages: [
      //     { url: "/images/sofa/emerald-interior-1.jpg", caption: "Deep Emerald studio showcase" },
      //   ],
      // },
    ],

    // Fallback arrays (used if a color variant doesn't have its own images)
    gallery: [],
    showcaseImages: [],
  },
  "deluxe": {
    id: "deluxe",
    category: "Sofas",
    name: "Deluxe",
    type: "Curved 3-Seat Sofa",
    designer: "Sacha Lakic",
    // baseImage: "/Catalogue Images/Sofa Sets/ci6.jpg",

    upholstery: [
      {
        name: "Velvet - Glacier Blue",
        hex: "#5a5046",
        image: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797498700/deluxe-og_1.avif",
        // Thumbnail strip images for Glacier Blue
        gallery: [
          { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797498701/deluxe-og_2.avif", label: "Side Profile", category: "angle" },
          // { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797490409/encore-og_2.avif", label: "Back View", category: "angle" },
          { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797498820/Placing_sofa_in_luxury_interior_fb08249e_2K.avif", label: "Living Room", category: "interior" },
          // { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797491698/encore-intt.avif", label: "Living Room", category:"interior" },
        ],
        // Editorial grid images below for Glacier Blue
        showcaseImages: [
          { url: "/gallery/g9.jpg", caption: "Glacier Blue in open living space" },
          { url: "/gallery/g10.jpg", caption: "Glacier Blue velvet grain" },
        ],
      },
      {
        name: "Boucle - Pearl",
        hex: "#71534ep",
        image: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797432359/deluxe-pink_1.avif",
        // Thumbnail strip images for Pearl
        gallery: [
          { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797432360/deluxe-pink_2.avif", label: "Side Profile", category: "angle" },
          // { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797432059/encore-coco_3.avif", label: "Back View", category: "angle" },
          // { url: "/images/sofa/pearl-room.jpg", label: "Living Room", category: "interior" },
        ],
        // Editorial grid images below for Pearl
        showcaseImages: [
          { url: "/images/sofa/pearl-interior-1.jpg", caption: "Pearl Boucle in sunlit lounge" },
          { url: "/images/sofa/pearl-detail-1.jpg", caption: "Pearl Boucle weave close-up" },
        ],
      },
      {
        name: "Velvet - Deep Emerald",
        hex: "#5a3a39",
        image: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797432362/deluxe-plum_1.avif",
        gallery: [
          { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797432363/deluxe-plum_2.avif", label: "Side Profile", category: "angle" },
          // { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797432060/encore-lg_3.avif", label: "Back View", category: "angle" },
          // { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1796999140/onsa-back.avif", label: "Living Room", category: "interior" },
        ],
        showcaseImages: [
          { url: "/images/sofa/emerald-interior-1.jpg", caption: "Deep Emerald studio showcase" },
        ],
      },
      {
        name: "Velvet - Glacier Blue",
        hex: "#515a5c",
        image: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797432353/deluxe-blue_1.avif",
        // Thumbnail strip images for Glacier Blue
        gallery: [
          { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797432355/deluxe-blue_2.avif", label: "Side Profile", category: "angle" },
          // { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797432060/encore-dg_3.avif", label: "Back View", category: "angle" },
          // { url: "/images/sofa/blue-room.jpg", label: "Living Room", category: "interior" },
        ],
        // Editorial grid images below for Glacier Blue
        showcaseImages: [
          { url: "/gallery/g9.jpg", caption: "Glacier Blue in open living space" },
          { url: "/gallery/g10.jpg", caption: "Glacier Blue velvet grain" },
        ],
      },
      {
        name: "Boucle - Pearl",
        hex: "#363b33",
        image: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797432356/deluxe-dg_1.avif",
        // Thumbnail strip images for Pearl
        gallery: [
          { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797432356/deluxe-dg_2.avif", label: "Side Profile", category: "angle" },
          // { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797432061/encore-pink_2.avif", label: "Back View", category: "angle" },
          // { url: "/images/sofa/pearl-room.jpg", label: "Living Room", category: "interior" },
        ],
        // Editorial grid images below for Pearl
        showcaseImages: [
          { url: "/images/sofa/pearl-interior-1.jpg", caption: "Pearl Boucle in sunlit lounge" },
          { url: "/images/sofa/pearl-detail-1.jpg", caption: "Pearl Boucle weave close-up" },
        ],
      },
      // {
      //   name: "Velvet - Deep Emerald",
      //   hex: "#d2c9b7",
      //   image: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797432062/encore-plum_1.avif",
      //   gallery: [
      //     { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797432064/encore-plum_2.avif", label: "Side Profile", category: "angle" },
      //     { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797432064/encore-plum_3.avif", label: "Back View", category: "angle" },
      //     // { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1796999140/onsa-back.avif", label: "Living Room", category: "interior" },
      //   ],
      //   showcaseImages: [
      //     { url: "/images/sofa/emerald-interior-1.jpg", caption: "Deep Emerald studio showcase" },
      //   ],
      // },
      // {
      //   name: "Velvet - Glacier Blue",
      //   hex: "#80826d",
      //   image: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797432059/encore-blue_1.avif",
      //   // Thumbnail strip images for Glacier Blue
      //   gallery: [
      //     { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797432059/encore-blue_2.avif", label: "Side Profile", category: "angle" },
      //     { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797432059/encore-blue_3.avif", label: "Back View", category: "angle" },
      //     // { url: "/images/sofa/blue-room.jpg", label: "Living Room", category: "interior" },
      //   ],
      //   // Editorial grid images below for Glacier Blue
      //   showcaseImages: [
      //     { url: "/gallery/g9.jpg", caption: "Glacier Blue in open living space" },
      //     { url: "/gallery/g10.jpg", caption: "Glacier Blue velvet grain" },
      //   ],
      // },
      // {
      //   name: "Boucle - Pearl",
      //   hex: "#4b564b",
      //   image: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1796999144/onsa-dgreen_1.avif",
      //   // Thumbnail strip images for Pearl
      //   gallery: [
      //     { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1796999146/onsa-dgreen_2.avif", label: "Side Profile", category: "angle" },
      //     { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1796999140/onsa-back.avif", label: "Back View", category: "angle" },
      //     // { url: "/images/sofa/pearl-room.jpg", label: "Living Room", category: "interior" },
      //   ],
      //   // Editorial grid images below for Pearl
      //   showcaseImages: [
      //     { url: "/images/sofa/pearl-interior-1.jpg", caption: "Pearl Boucle in sunlit lounge" },
      //     { url: "/images/sofa/pearl-detail-1.jpg", caption: "Pearl Boucle weave close-up" },
      //   ],
      // },
      // {
      //   name: "Velvet - Deep Emerald",
      //   hex: "#65767a",
      //   image: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1796999141/onsa-blue_1.avif",
      //   gallery: [
      //     { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1796999141/onsa-blue_2.avif", label: "Side Profile", category: "angle" },
      //     { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1796999140/onsa-back.avif", label: "Back View", category: "angle" },
      //     // { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1796999140/onsa-back.avif", label: "Living Room", category: "interior" },
      //   ],
      //   showcaseImages: [
      //     { url: "/images/sofa/emerald-interior-1.jpg", caption: "Deep Emerald studio showcase" },
      //   ],
      // },
    ],

    // Fallback arrays (used if a color variant doesn't have its own images)
    gallery: [],
    showcaseImages: [],
  },
  "coze": {
    id: "coze",
    category: "Sofas",
    name: "Coze",
    type: "Curved 3-Seat Sofa",
    designer: "Sacha Lakic",
    // baseImage: "/Catalogue Images/Sofa Sets/ci6.jpg",

    upholstery: [
      {
        name: "Velvet - Glacier Blue",
        hex: "#c5bcb2",
        image: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797499192/coze-og_1.avif",
        // Thumbnail strip images for Glacier Blue
        gallery: [
          { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797499193/coze-og_2.avif", label: "Side Profile", category: "angle" },
          // { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797490409/encore-og_2.avif", label: "Back View", category: "angle" },
          { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797499861/Place_sofa_in_luxury_interior_e5736935_2K.avif", label: "Living Room", category: "interior" },
          // { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797491698/encore-intt.avif", label: "Living Room", category:"interior" },
        ],
        // Editorial grid images below for Glacier Blue
        showcaseImages: [
          { url: "/gallery/g9.jpg", caption: "Glacier Blue in open living space" },
          { url: "/gallery/g10.jpg", caption: "Glacier Blue velvet grain" },
        ],
      },
      {
        name: "Boucle - Pearl",
        hex: "#8c665d",
        image: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797432473/coze-rose_1.avif",
        // Thumbnail strip images for Pearl
        gallery: [
          { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797432478/coze-rose_2.avif", label: "Side Profile", category: "angle" },
          // { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797432059/encore-coco_3.avif", label: "Back View", category: "angle" },
          // { url: "/images/sofa/pearl-room.jpg", label: "Living Room", category: "interior" },
        ],
        // Editorial grid images below for Pearl
        showcaseImages: [
          { url: "/images/sofa/pearl-interior-1.jpg", caption: "Pearl Boucle in sunlit lounge" },
          { url: "/images/sofa/pearl-detail-1.jpg", caption: "Pearl Boucle weave close-up" },
        ],
      },
      {
        name: "Velvet - Deep Emerald",
        hex: "#573738",
        image: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797432471/coze-plum_1.avif",
        gallery: [
          { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797432472/coze-plum_2.avif", label: "Side Profile", category: "angle" },
          // { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797432060/encore-lg_3.avif", label: "Back View", category: "angle" },
          // { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1796999140/onsa-back.avif", label: "Living Room", category: "interior" },
        ],
        showcaseImages: [
          { url: "/images/sofa/emerald-interior-1.jpg", caption: "Deep Emerald studio showcase" },
        ],
      },
      {
        name: "Velvet - Glacier Blue",
        hex: "#48493b",
        image: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797432469/coze-green_1.avif",
        // Thumbnail strip images for Glacier Blue
        gallery: [
          { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797432470/coze-green_2.avif", label: "Side Profile", category: "angle" },
          // { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797432060/encore-dg_3.avif", label: "Back View", category: "angle" },
          // { url: "/images/sofa/blue-room.jpg", label: "Living Room", category: "interior" },
        ],
        // Editorial grid images below for Glacier Blue
        showcaseImages: [
          { url: "/gallery/g9.jpg", caption: "Glacier Blue in open living space" },
          { url: "/gallery/g10.jpg", caption: "Glacier Blue velvet grain" },
        ],
      },
      {
        name: "Boucle - Pearl",
        hex: "#4d5a63",
        image: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797432468/coze-blue_1.avif",
        // Thumbnail strip images for Pearl
        gallery: [
          { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797432468/coze-blue_2.avif", label: "Side Profile", category: "angle" },
          // { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797432061/encore-pink_2.avif", label: "Back View", category: "angle" },
          // { url: "/images/sofa/pearl-room.jpg", label: "Living Room", category: "interior" },
        ],
        // Editorial grid images below for Pearl
        showcaseImages: [
          { url: "/images/sofa/pearl-interior-1.jpg", caption: "Pearl Boucle in sunlit lounge" },
          { url: "/images/sofa/pearl-detail-1.jpg", caption: "Pearl Boucle weave close-up" },
        ],
      },
      // {
      //   name: "Velvet - Deep Emerald",
      //   hex: "#d2c9b7",
      //   image: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797432062/encore-plum_1.avif",
      //   gallery: [
      //     { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797432064/encore-plum_2.avif", label: "Side Profile", category: "angle" },
      //     { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797432064/encore-plum_3.avif", label: "Back View", category: "angle" },
      //     // { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1796999140/onsa-back.avif", label: "Living Room", category: "interior" },
      //   ],
      //   showcaseImages: [
      //     { url: "/images/sofa/emerald-interior-1.jpg", caption: "Deep Emerald studio showcase" },
      //   ],
      // },
      // {
      //   name: "Velvet - Glacier Blue",
      //   hex: "#80826d",
      //   image: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797432059/encore-blue_1.avif",
      //   // Thumbnail strip images for Glacier Blue
      //   gallery: [
      //     { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797432059/encore-blue_2.avif", label: "Side Profile", category: "angle" },
      //     { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797432059/encore-blue_3.avif", label: "Back View", category: "angle" },
      //     // { url: "/images/sofa/blue-room.jpg", label: "Living Room", category: "interior" },
      //   ],
      //   // Editorial grid images below for Glacier Blue
      //   showcaseImages: [
      //     { url: "/gallery/g9.jpg", caption: "Glacier Blue in open living space" },
      //     { url: "/gallery/g10.jpg", caption: "Glacier Blue velvet grain" },
      //   ],
      // },
      // {
      //   name: "Boucle - Pearl",
      //   hex: "#4b564b",
      //   image: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1796999144/onsa-dgreen_1.avif",
      //   // Thumbnail strip images for Pearl
      //   gallery: [
      //     { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1796999146/onsa-dgreen_2.avif", label: "Side Profile", category: "angle" },
      //     { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1796999140/onsa-back.avif", label: "Back View", category: "angle" },
      //     // { url: "/images/sofa/pearl-room.jpg", label: "Living Room", category: "interior" },
      //   ],
      //   // Editorial grid images below for Pearl
      //   showcaseImages: [
      //     { url: "/images/sofa/pearl-interior-1.jpg", caption: "Pearl Boucle in sunlit lounge" },
      //     { url: "/images/sofa/pearl-detail-1.jpg", caption: "Pearl Boucle weave close-up" },
      //   ],
      // },
      // {
      //   name: "Velvet - Deep Emerald",
      //   hex: "#65767a",
      //   image: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1796999141/onsa-blue_1.avif",
      //   gallery: [
      //     { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1796999141/onsa-blue_2.avif", label: "Side Profile", category: "angle" },
      //     { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1796999140/onsa-back.avif", label: "Back View", category: "angle" },
      //     // { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1796999140/onsa-back.avif", label: "Living Room", category: "interior" },
      //   ],
      //   showcaseImages: [
      //     { url: "/images/sofa/emerald-interior-1.jpg", caption: "Deep Emerald studio showcase" },
      //   ],
      // },
    ],

    // Fallback arrays (used if a color variant doesn't have its own images)
    gallery: [],
    showcaseImages: [],
  },
  "trops": {
    id: "trops",
    category: "Sofas",
    name: "Trops",
    type: "Curved 3-Seat Sofa",
    designer: "Sacha Lakic",
    // baseImage: "/Catalogue Images/Sofa Sets/ci6.jpg",

    upholstery: [
      {
        name: "Velvet - Glacier Blue",
        hex: "#75664b",
        image: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797501336/trops-og_1.avif",
        // Thumbnail strip images for Glacier Blue
        gallery: [
          { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797501338/trops-og_2.avif", label: "Side Profile", category: "angle" },
          { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797501340/trops-og_3.avif", label: "Back View", category: "angle" },
          { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797501754/trops-int.avif", label: "Living Room", category: "interior" },
          // { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797491698/encore-intt.avif", label: "Living Room", category:"interior" },
        ],
        // Editorial grid images below for Glacier Blue
        showcaseImages: [
          { url: "/gallery/g9.jpg", caption: "Glacier Blue in open living space" },
          { url: "/gallery/g10.jpg", caption: "Glacier Blue velvet grain" },
        ],
      },
      {
        name: "Boucle - Pearl",
        hex: "#494a3c",
        image: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797432629/trops-green_1.avif",
        // Thumbnail strip images for Pearl
        gallery: [
          { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797432630/trops-green_2.avif", label: "Side Profile", category: "angle" },
          { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797432631/trops-green_3.avif", label: "Back View", category: "angle" },
          // { url: "/images/sofa/pearl-room.jpg", label: "Living Room", category: "interior" },
        ],
        // Editorial grid images below for Pearl
        showcaseImages: [
          { url: "/images/sofa/pearl-interior-1.jpg", caption: "Pearl Boucle in sunlit lounge" },
          { url: "/images/sofa/pearl-detail-1.jpg", caption: "Pearl Boucle weave close-up" },
        ],
      },
      {
        name: "Velvet - Deep Emerald",
        hex: "#374145",
        image: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797432625/trops-blue_1.avif",
        gallery: [
          { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797432626/trops-blue_2.avif", label: "Side Profile", category: "angle" },
          { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797432628/trops-blue_3.avif", label: "Back View", category: "angle" },
          // { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1796999140/onsa-back.avif", label: "Living Room", category: "interior" },
        ],
        showcaseImages: [
          { url: "/images/sofa/emerald-interior-1.jpg", caption: "Deep Emerald studio showcase" },
        ],
      },
      {
        name: "Velvet - Glacier Blue",
        hex: "#765550",
        image: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797432631/trops-pink_1.avif",
        // Thumbnail strip images for Glacier Blue
        gallery: [
          { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797432632/trops-pink_2.avif", label: "Side Profile", category: "angle" },
          { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797432634/trops-pink_3.avif", label: "Back View", category: "angle" },
          // { url: "/images/sofa/blue-room.jpg", label: "Living Room", category: "interior" },
        ],
        // Editorial grid images below for Glacier Blue
        showcaseImages: [
          { url: "/gallery/g9.jpg", caption: "Glacier Blue in open living space" },
          { url: "/gallery/g10.jpg", caption: "Glacier Blue velvet grain" },
        ],
      },
      {
        name: "Boucle - Pearl",
        hex: "#452825",
        image: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797432635/trops-plum_1.avif",
        // Thumbnail strip images for Pearl
        gallery: [
          { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797432636/trops-plum_2.avif", label: "Side Profile", category: "angle" },
          { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797432637/trops-plum_3.avif", label: "Back View", category: "angle" },
          // { url: "/images/sofa/pearl-room.jpg", label: "Living Room", category: "interior" },
        ],
        // Editorial grid images below for Pearl
        showcaseImages: [
          { url: "/images/sofa/pearl-interior-1.jpg", caption: "Pearl Boucle in sunlit lounge" },
          { url: "/images/sofa/pearl-detail-1.jpg", caption: "Pearl Boucle weave close-up" },
        ],
      },
      // {
      //   name: "Velvet - Deep Emerald",
      //   hex: "#d2c9b7",
      //   image: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797432062/encore-plum_1.avif",
      //   gallery: [
      //     { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797432064/encore-plum_2.avif", label: "Side Profile", category: "angle" },
      //     { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797432064/encore-plum_3.avif", label: "Back View", category: "angle" },
      //     // { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1796999140/onsa-back.avif", label: "Living Room", category: "interior" },
      //   ],
      //   showcaseImages: [
      //     { url: "/images/sofa/emerald-interior-1.jpg", caption: "Deep Emerald studio showcase" },
      //   ],
      // },
      // {
      //   name: "Velvet - Glacier Blue",
      //   hex: "#80826d",
      //   image: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797432059/encore-blue_1.avif",
      //   // Thumbnail strip images for Glacier Blue
      //   gallery: [
      //     { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797432059/encore-blue_2.avif", label: "Side Profile", category: "angle" },
      //     { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797432059/encore-blue_3.avif", label: "Back View", category: "angle" },
      //     // { url: "/images/sofa/blue-room.jpg", label: "Living Room", category: "interior" },
      //   ],
      //   // Editorial grid images below for Glacier Blue
      //   showcaseImages: [
      //     { url: "/gallery/g9.jpg", caption: "Glacier Blue in open living space" },
      //     { url: "/gallery/g10.jpg", caption: "Glacier Blue velvet grain" },
      //   ],
      // },
      // {
      //   name: "Boucle - Pearl",
      //   hex: "#4b564b",
      //   image: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1796999144/onsa-dgreen_1.avif",
      //   // Thumbnail strip images for Pearl
      //   gallery: [
      //     { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1796999146/onsa-dgreen_2.avif", label: "Side Profile", category: "angle" },
      //     { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1796999140/onsa-back.avif", label: "Back View", category: "angle" },
      //     // { url: "/images/sofa/pearl-room.jpg", label: "Living Room", category: "interior" },
      //   ],
      //   // Editorial grid images below for Pearl
      //   showcaseImages: [
      //     { url: "/images/sofa/pearl-interior-1.jpg", caption: "Pearl Boucle in sunlit lounge" },
      //     { url: "/images/sofa/pearl-detail-1.jpg", caption: "Pearl Boucle weave close-up" },
      //   ],
      // },
      // {
      //   name: "Velvet - Deep Emerald",
      //   hex: "#65767a",
      //   image: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1796999141/onsa-blue_1.avif",
      //   gallery: [
      //     { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1796999141/onsa-blue_2.avif", label: "Side Profile", category: "angle" },
      //     { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1796999140/onsa-back.avif", label: "Back View", category: "angle" },
      //     // { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1796999140/onsa-back.avif", label: "Living Room", category: "interior" },
      //   ],
      //   showcaseImages: [
      //     { url: "/images/sofa/emerald-interior-1.jpg", caption: "Deep Emerald studio showcase" },
      //   ],
      // },
    ],

    // Fallback arrays (used if a color variant doesn't have its own images)
    gallery: [],
    showcaseImages: [],
  },
  "sun": {
    id: "sun",
    category: "Sofas",
    name: "Sun",
    type: "Curved 3-Seat Sofa",
    designer: "Sacha Lakic",
    // baseImage: "/Catalogue Images/Sofa Sets/ci6.jpg",

    upholstery: [
      {
        name: "Velvet - Glacier Blue",
        hex: "#7b573e",
        image: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797507193/sun-coco_1.avif",
        // Thumbnail strip images for Glacier Blue
        gallery: [
          { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797507195/sun-coco_2.avif", label: "Side Profile", category: "angle" },
          // { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797501340/trops-og_3.avif", label: "Back View", category: "angle" },
          { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797507217/Place_sofa_in_luxury_interior_2518cfdb_2K.avif", label: "Living Room", category: "interior" },
          // { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797491698/encore-intt.avif", label: "Living Room", category:"interior" },
        ],
        // Editorial grid images below for Glacier Blue
        showcaseImages: [
          { url: "/gallery/g9.jpg", caption: "Glacier Blue in open living space" },
          { url: "/gallery/g10.jpg", caption: "Glacier Blue velvet grain" },
        ],
      },
      {
        name: "Boucle - Pearl",
        hex: "#a47667",
        image: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797507207/sun-rose_1.avif",
        // Thumbnail strip images for Pearl
        gallery: [
          { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797507209/sun-rose_2.avif", label: "Side Profile", category: "angle" },
          // { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797432631/trops-green_3.avif", label: "Back View", category: "angle" },
          // { url: "/images/sofa/pearl-room.jpg", label: "Living Room", category: "interior" },
        ],
        // Editorial grid images below for Pearl
        showcaseImages: [
          { url: "/images/sofa/pearl-interior-1.jpg", caption: "Pearl Boucle in sunlit lounge" },
          { url: "/images/sofa/pearl-detail-1.jpg", caption: "Pearl Boucle weave close-up" },
        ],
      },
      {
        name: "Velvet - Deep Emerald",
        hex: "#492825",
        image: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797507202/sun-plum_1.avif",
        gallery: [
          { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797507205/sun-plum_2.avif", label: "Side Profile", category: "angle" },
          // { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797432628/trops-blue_3.avif", label: "Back View", category: "angle" },
          // { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1796999140/onsa-back.avif", label: "Living Room", category: "interior" },
        ],
        showcaseImages: [
          { url: "/images/sofa/emerald-interior-1.jpg", caption: "Deep Emerald studio showcase" },
        ],
      },
      {
        name: "Velvet - Glacier Blue",
        hex: "#576368",
        image: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797507189/sun-blue_1.avif",
        // Thumbnail strip images for Glacier Blue
        gallery: [
          { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797507191/sun-blue_2.avif", label: "Side Profile", category: "angle" },
          // { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797432634/trops-pink_3.avif", label: "Back View", category: "angle" },
          // { url: "/images/sofa/blue-room.jpg", label: "Living Room", category: "interior" },
        ],
        // Editorial grid images below for Glacier Blue
        showcaseImages: [
          { url: "/gallery/g9.jpg", caption: "Glacier Blue in open living space" },
          { url: "/gallery/g10.jpg", caption: "Glacier Blue velvet grain" },
        ],
      },
      {
        name: "Boucle - Pearl",
        hex: "#3e3c2a",
        image: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797507198/sun-green_1.avif",
        // Thumbnail strip images for Pearl
        gallery: [
          { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797507200/sun-green_2.avif", label: "Side Profile", category: "angle" },
          // { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797432637/trops-plum_3.avif", label: "Back View", category: "angle" },
          // { url: "/images/sofa/pearl-room.jpg", label: "Living Room", category: "interior" },
        ],
        // Editorial grid images below for Pearl
        showcaseImages: [
          { url: "/images/sofa/pearl-interior-1.jpg", caption: "Pearl Boucle in sunlit lounge" },
          { url: "/images/sofa/pearl-detail-1.jpg", caption: "Pearl Boucle weave close-up" },
        ],
      },
      // {
      //   name: "Velvet - Deep Emerald",
      //   hex: "#d2c9b7",
      //   image: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797432062/encore-plum_1.avif",
      //   gallery: [
      //     { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797432064/encore-plum_2.avif", label: "Side Profile", category: "angle" },
      //     { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797432064/encore-plum_3.avif", label: "Back View", category: "angle" },
      //     // { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1796999140/onsa-back.avif", label: "Living Room", category: "interior" },
      //   ],
      //   showcaseImages: [
      //     { url: "/images/sofa/emerald-interior-1.jpg", caption: "Deep Emerald studio showcase" },
      //   ],
      // },
      // {
      //   name: "Velvet - Glacier Blue",
      //   hex: "#80826d",
      //   image: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797432059/encore-blue_1.avif",
      //   // Thumbnail strip images for Glacier Blue
      //   gallery: [
      //     { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797432059/encore-blue_2.avif", label: "Side Profile", category: "angle" },
      //     { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797432059/encore-blue_3.avif", label: "Back View", category: "angle" },
      //     // { url: "/images/sofa/blue-room.jpg", label: "Living Room", category: "interior" },
      //   ],
      //   // Editorial grid images below for Glacier Blue
      //   showcaseImages: [
      //     { url: "/gallery/g9.jpg", caption: "Glacier Blue in open living space" },
      //     { url: "/gallery/g10.jpg", caption: "Glacier Blue velvet grain" },
      //   ],
      // },
      // {
      //   name: "Boucle - Pearl",
      //   hex: "#4b564b",
      //   image: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1796999144/onsa-dgreen_1.avif",
      //   // Thumbnail strip images for Pearl
      //   gallery: [
      //     { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1796999146/onsa-dgreen_2.avif", label: "Side Profile", category: "angle" },
      //     { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1796999140/onsa-back.avif", label: "Back View", category: "angle" },
      //     // { url: "/images/sofa/pearl-room.jpg", label: "Living Room", category: "interior" },
      //   ],
      //   // Editorial grid images below for Pearl
      //   showcaseImages: [
      //     { url: "/images/sofa/pearl-interior-1.jpg", caption: "Pearl Boucle in sunlit lounge" },
      //     { url: "/images/sofa/pearl-detail-1.jpg", caption: "Pearl Boucle weave close-up" },
      //   ],
      // },
      // {
      //   name: "Velvet - Deep Emerald",
      //   hex: "#65767a",
      //   image: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1796999141/onsa-blue_1.avif",
      //   gallery: [
      //     { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1796999141/onsa-blue_2.avif", label: "Side Profile", category: "angle" },
      //     { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1796999140/onsa-back.avif", label: "Back View", category: "angle" },
      //     // { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1796999140/onsa-back.avif", label: "Living Room", category: "interior" },
      //   ],
      //   showcaseImages: [
      //     { url: "/images/sofa/emerald-interior-1.jpg", caption: "Deep Emerald studio showcase" },
      //   ],
      // },
    ],

    // Fallback arrays (used if a color variant doesn't have its own images)
    gallery: [],
    showcaseImages: [],
  },
  "plain": {
    id: "plain",
    category: "Sofas",
    name: "Plain",
    type: "Curved 3-Seat Sofa",
    designer: "Sacha Lakic",
    // baseImage: "/Catalogue Images/Sofa Sets/ci6.jpg",

    upholstery: [
      {
        name: "Velvet - Glacier Blue",
        hex: "#c8c5c8",
        image: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797663123/plain-white_1.avif",
        // Thumbnail strip images for Glacier Blue
        gallery: [
          { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797663124/plain-white_2.avif", label: "Side Profile", category: "angle" },
          // { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797501340/trops-og_3.avif", label: "Back View", category: "angle" },
          { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797663122/plain-int.avif", label: "Living Room", category: "interior" },
          // { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797491698/encore-intt.avif", label: "Living Room", category:"interior" },
        ],
        // Editorial grid images below for Glacier Blue
        showcaseImages: [
          { url: "/gallery/g9.jpg", caption: "Glacier Blue in open living space" },
          { url: "/gallery/g10.jpg", caption: "Glacier Blue velvet grain" },
        ],
      },
      {
        name: "Boucle - Pearl",
        hex: "#ab8d8a",
        image: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797663122/plain-rose_1.avif",
        // Thumbnail strip images for Pearl
        gallery: [
          { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797663123/plain-rose_2.avif", label: "Side Profile", category: "angle" },
          // { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797432631/trops-green_3.avif", label: "Back View", category: "angle" },
          // { url: "/images/sofa/pearl-room.jpg", label: "Living Room", category: "interior" },
        ],
        // Editorial grid images below for Pearl
        showcaseImages: [
          { url: "/images/sofa/pearl-interior-1.jpg", caption: "Pearl Boucle in sunlit lounge" },
          { url: "/images/sofa/pearl-detail-1.jpg", caption: "Pearl Boucle weave close-up" },
        ],
      },
      {
        name: "Velvet - Deep Emerald",
        hex: "#4b2d30",
        image: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797663122/plain-plum_1.avif",
        gallery: [
          { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797663122/plain-plum_2.avif", label: "Side Profile", category: "angle" },
          // { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797432628/trops-blue_3.avif", label: "Back View", category: "angle" },
          // { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1796999140/onsa-back.avif", label: "Living Room", category: "interior" },
        ],
        showcaseImages: [
          { url: "/images/sofa/emerald-interior-1.jpg", caption: "Deep Emerald studio showcase" },
        ],
      },
      {
        name: "Velvet - Glacier Blue",
        hex: "#4e4f41",
        image: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797663120/plain-gr_1.avif",
        // Thumbnail strip images for Glacier Blue
        gallery: [
          { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797663121/plain-gr_2.avif", label: "Side Profile", category: "angle" },
          // { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797432634/trops-pink_3.avif", label: "Back View", category: "angle" },
          // { url: "/images/sofa/blue-room.jpg", label: "Living Room", category: "interior" },
        ],
        // Editorial grid images below for Glacier Blue
        showcaseImages: [
          { url: "/gallery/g9.jpg", caption: "Glacier Blue in open living space" },
          { url: "/gallery/g10.jpg", caption: "Glacier Blue velvet grain" },
        ],
      },
      {
        name: "Boucle - Pearl",
        hex: "#4e5b62",
        image: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797663121/plain-blue_1.avif",
        // Thumbnail strip images for Pearl
        gallery: [
          { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797663121/plain-blue_2.avif", label: "Side Profile", category: "angle" },
          // { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797432637/trops-plum_3.avif", label: "Back View", category: "angle" },
          // { url: "/images/sofa/pearl-room.jpg", label: "Living Room", category: "interior" },
        ],
        // Editorial grid images below for Pearl
        showcaseImages: [
          { url: "/images/sofa/pearl-interior-1.jpg", caption: "Pearl Boucle in sunlit lounge" },
          { url: "/images/sofa/pearl-detail-1.jpg", caption: "Pearl Boucle weave close-up" },
        ],
      },
      // {
      //   name: "Velvet - Deep Emerald",
      //   hex: "#d2c9b7",
      //   image: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797432062/encore-plum_1.avif",
      //   gallery: [
      //     { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797432064/encore-plum_2.avif", label: "Side Profile", category: "angle" },
      //     { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797432064/encore-plum_3.avif", label: "Back View", category: "angle" },
      //     // { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1796999140/onsa-back.avif", label: "Living Room", category: "interior" },
      //   ],
      //   showcaseImages: [
      //     { url: "/images/sofa/emerald-interior-1.jpg", caption: "Deep Emerald studio showcase" },
      //   ],
      // },
    ],

    // Fallback arrays (used if a color variant doesn't have its own images)
    gallery: [],
    showcaseImages: [],
  },
  "cobalt": {
    id: "cobalt",
    category: "Sofas",
    name: "Cobalt",
    type: "Curved 3-Seat Sofa",
    designer: "Sacha Lakic",
    // baseImage: "/Catalogue Images/Sofa Sets/ci6.jpg",

    upholstery: [
      {
        name: "Velvet - Glacier Blue",
        hex: "#2d2d2d",
        image: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797663144/cobalt-og_1.avif",
        // Thumbnail strip images for Glacier Blue
        gallery: [
          { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797663148/cobalt-og_3.avif", label: "Side Profile", category: "angle" },
          { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797663148/cobalt-og_4.avif", label: "Side View", category: "angle" },
          { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797663147/cobalt-og_2.avif", label: "Side View", category: "angle" },
          { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797663144/cobalt-int.avif", label: "Living Room", category:"interior" },
        ],
        // Editorial grid images below for Glacier Blue
        showcaseImages: [
          { url: "/gallery/g9.jpg", caption: "Glacier Blue in open living space" },
          { url: "/gallery/g10.jpg", caption: "Glacier Blue velvet grain" },
        ],
      },
      {
        name: "Boucle - Pearl",
        hex: "#363729",
        image: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797663143/cobalt-green_1.avif",
        // Thumbnail strip images for Pearl
        gallery: [
          { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797663144/cobalt-green_2.avif", label: "Side Profile", category: "angle" },
          // { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797432631/trops-green_3.avif", label: "Back View", category: "angle" },
          // { url: "/images/sofa/pearl-room.jpg", label: "Living Room", category: "interior" },
        ],
        // Editorial grid images below for Pearl
        showcaseImages: [
          { url: "/images/sofa/pearl-interior-1.jpg", caption: "Pearl Boucle in sunlit lounge" },
          { url: "/images/sofa/pearl-detail-1.jpg", caption: "Pearl Boucle weave close-up" },
        ],
      },
      {
        name: "Velvet - Deep Emerald",
        hex: "#785950",
        image: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797663150/cobalt-rose_1.avif",
        gallery: [
          { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797663151/cobalt-rose_2.avif", label: "Side Profile", category: "angle" },
          // { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797432628/trops-blue_3.avif", label: "Back View", category: "angle" },
          // { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1796999140/onsa-back.avif", label: "Living Room", category: "interior" },
        ],
        showcaseImages: [
          { url: "/images/sofa/emerald-interior-1.jpg", caption: "Deep Emerald studio showcase" },
        ],
      },
      {
        name: "Velvet - Glacier Blue",
        hex: "#352323",
        image: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797663149/cobalt-plum_1.avif",
        // Thumbnail strip images for Glacier Blue
        gallery: [
          { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797663149/cobalt-plum_2.avif", label: "Side Profile", category: "angle" },
          // { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797432634/trops-pink_3.avif", label: "Back View", category: "angle" },
          // { url: "/images/sofa/blue-room.jpg", label: "Living Room", category: "interior" },
        ],
        // Editorial grid images below for Glacier Blue
        showcaseImages: [
          { url: "/gallery/g9.jpg", caption: "Glacier Blue in open living space" },
          { url: "/gallery/g10.jpg", caption: "Glacier Blue velvet grain" },
        ],
      },
      {
        name: "Boucle - Pearl",
        hex: "#3e4d54",
        image: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797663142/cobalt-blue_1.avif",
        // Thumbnail strip images for Pearl
        gallery: [
          { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797663143/cobalt-blue_2.avif", label: "Side Profile", category: "angle" },
          // { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797432637/trops-plum_3.avif", label: "Back View", category: "angle" },
          // { url: "/images/sofa/pearl-room.jpg", label: "Living Room", category: "interior" },
        ],
        // Editorial grid images below for Pearl
        showcaseImages: [
          { url: "/images/sofa/pearl-interior-1.jpg", caption: "Pearl Boucle in sunlit lounge" },
          { url: "/images/sofa/pearl-detail-1.jpg", caption: "Pearl Boucle weave close-up" },
        ],
      },
      // {
      //   name: "Velvet - Deep Emerald",
      //   hex: "#d2c9b7",
      //   image: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797432062/encore-plum_1.avif",
      //   gallery: [
      //     { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797432064/encore-plum_2.avif", label: "Side Profile", category: "angle" },
      //     { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797432064/encore-plum_3.avif", label: "Back View", category: "angle" },
      //     // { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1796999140/onsa-back.avif", label: "Living Room", category: "interior" },
      //   ],
      //   showcaseImages: [
      //     { url: "/images/sofa/emerald-interior-1.jpg", caption: "Deep Emerald studio showcase" },
      //   ],
      // },
    ],

    // Fallback arrays (used if a color variant doesn't have its own images)
    gallery: [],
    showcaseImages: [],
  },
  "matte": {
    id: "matte",
    category: "Sofas",
    name: "Matte",
    type: "Curved 3-Seat Sofa",
    designer: "Sacha Lakic",
    // baseImage: "/Catalogue Images/Sofa Sets/ci6.jpg",

    upholstery: [
      {
        name: "Velvet - Glacier Blue",
        hex: "#2c2c2c",
        image: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797663167/matte-og_1.avif",
        // Thumbnail strip images for Glacier Blue
        gallery: [
          { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797663169/matte-og_2.avif", label: "Side Profile", category: "angle" },
          // { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797663148/cobalt-og_4.avif", label: "Side View", category: "angle" },
          // { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797663147/cobalt-og_2.avif", label: "Side View", category: "angle" },
          { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797663167/matte-int.avif", label: "Living Room", category:"interior" },
        ],
        // Editorial grid images below for Glacier Blue
        showcaseImages: [
          { url: "/gallery/g9.jpg", caption: "Glacier Blue in open living space" },
          { url: "/gallery/g10.jpg", caption: "Glacier Blue velvet grain" },
        ],
      },
      {
        name: "Boucle - Pearl",
        hex: "#3e4e54",
        image: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797663165/matte-blue_1.avif",
        // Thumbnail strip images for Pearl
        gallery: [
          { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797663166/matte-blue_2.avif", label: "Side Profile", category: "angle" },
          // { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797432631/trops-green_3.avif", label: "Back View", category: "angle" },
          // { url: "/images/sofa/pearl-room.jpg", label: "Living Room", category: "interior" },
        ],
        // Editorial grid images below for Pearl
        showcaseImages: [
          { url: "/images/sofa/pearl-interior-1.jpg", caption: "Pearl Boucle in sunlit lounge" },
          { url: "/images/sofa/pearl-detail-1.jpg", caption: "Pearl Boucle weave close-up" },
        ],
      },
      {
        name: "Velvet - Deep Emerald",
        hex: "#37382c",
        image: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797663167/matte-green_1.avif",
        gallery: [
          { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797663166/matte-green_2.avif", label: "Side Profile", category: "angle" },
          // { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797432628/trops-blue_3.avif", label: "Back View", category: "angle" },
          // { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1796999140/onsa-back.avif", label: "Living Room", category: "interior" },
        ],
        showcaseImages: [
          { url: "/images/sofa/emerald-interior-1.jpg", caption: "Deep Emerald studio showcase" },
        ],
      },
      {
        name: "Velvet - Glacier Blue",
        hex: "#876059",
        image: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797663172/matte-rose_1.avif",
        // Thumbnail strip images for Glacier Blue
        gallery: [
          { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797663174/matte-rose_2.avif", label: "Side Profile", category: "angle" },
          // { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797432634/trops-pink_3.avif", label: "Back View", category: "angle" },
          // { url: "/images/sofa/blue-room.jpg", label: "Living Room", category: "interior" },
        ],
        // Editorial grid images below for Glacier Blue
        showcaseImages: [
          { url: "/gallery/g9.jpg", caption: "Glacier Blue in open living space" },
          { url: "/gallery/g10.jpg", caption: "Glacier Blue velvet grain" },
        ],
      },
      {
        name: "Boucle - Pearl",
        hex: "#42272b",
        image: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797663171/matte-plum_1.avif",
        // Thumbnail strip images for Pearl
        gallery: [
          { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797663172/matte-plum_2.avif", label: "Side Profile", category: "angle" },
          // { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797432637/trops-plum_3.avif", label: "Back View", category: "angle" },
          // { url: "/images/sofa/pearl-room.jpg", label: "Living Room", category: "interior" },
        ],
        // Editorial grid images below for Pearl
        showcaseImages: [
          { url: "/images/sofa/pearl-interior-1.jpg", caption: "Pearl Boucle in sunlit lounge" },
          { url: "/images/sofa/pearl-detail-1.jpg", caption: "Pearl Boucle weave close-up" },
        ],
      },
      // {
      //   name: "Velvet - Deep Emerald",
      //   hex: "#d2c9b7",
      //   image: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797432062/encore-plum_1.avif",
      //   gallery: [
      //     { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797432064/encore-plum_2.avif", label: "Side Profile", category: "angle" },
      //     { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797432064/encore-plum_3.avif", label: "Back View", category: "angle" },
      //     // { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1796999140/onsa-back.avif", label: "Living Room", category: "interior" },
      //   ],
      //   showcaseImages: [
      //     { url: "/images/sofa/emerald-interior-1.jpg", caption: "Deep Emerald studio showcase" },
      //   ],
      // },
    ],

    // Fallback arrays (used if a color variant doesn't have its own images)
    gallery: [],
    showcaseImages: [],
  },
 "nature": {
    id: "nature",
    category: "Sofas",
    name: "Nature",
    type: "Curved 3-Seat Sofa",
    designer: "Sacha Lakic",
    // baseImage: "/Catalogue Images/Sofa Sets/ci6.jpg",

    upholstery: [
      {
        name: "Velvet - Glacier Blue",
        hex: "#20352a",
        image: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797663185/nature-og_1.avif",
        // Thumbnail strip images for Glacier Blue
        gallery: [
          { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797663187/nature-og_2.avif", label: "Side Profile", category: "angle" },
          // { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797663148/cobalt-og_4.avif", label: "Side View", category: "angle" },
          // { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797663147/cobalt-og_2.avif", label: "Side View", category: "angle" },
          { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797663184/nature-int.avif", label: "Living Room", category:"interior" },
        ],
        // Editorial grid images below for Glacier Blue
        showcaseImages: [
          { url: "/gallery/g9.jpg", caption: "Glacier Blue in open living space" },
          { url: "/gallery/g10.jpg", caption: "Glacier Blue velvet grain" },
        ],
      },
      {
        name: "Boucle - Pearl",
        hex: "#35362c",
        image: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797663183/nature-dgreen_1.avif",
        // Thumbnail strip images for Pearl
        gallery: [
          { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797663183/nature-dgreen_2.avif", label: "Side Profile", category: "angle" },
          // { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797432631/trops-green_3.avif", label: "Back View", category: "angle" },
          // { url: "/images/sofa/pearl-room.jpg", label: "Living Room", category: "interior" },
        ],
        // Editorial grid images below for Pearl
        showcaseImages: [
          { url: "/images/sofa/pearl-interior-1.jpg", caption: "Pearl Boucle in sunlit lounge" },
          { url: "/images/sofa/pearl-detail-1.jpg", caption: "Pearl Boucle weave close-up" },
        ],
      },
      {
        name: "Velvet - Deep Emerald",
        hex: "#2e414b",
        image: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797663183/nature-blue_1.avif",
        gallery: [
          { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797663182/nature-blue_2.avif", label: "Side Profile", category: "angle" },
          // { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797432628/trops-blue_3.avif", label: "Back View", category: "angle" },
          // { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1796999140/onsa-back.avif", label: "Living Room", category: "interior" },
        ],
        showcaseImages: [
          { url: "/images/sofa/emerald-interior-1.jpg", caption: "Deep Emerald studio showcase" },
        ],
      },
      {
        name: "Velvet - Glacier Blue",
        hex: "#7e635d",
        image: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797663188/nature-rose_1.avif",
        // Thumbnail strip images for Glacier Blue
        gallery: [
          { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797663190/nature-rose_2.avif", label: "Side Profile", category: "angle" },
          // { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797432634/trops-pink_3.avif", label: "Back View", category: "angle" },
          // { url: "/images/sofa/blue-room.jpg", label: "Living Room", category: "interior" },
        ],
        // Editorial grid images below for Glacier Blue
        showcaseImages: [
          { url: "/gallery/g9.jpg", caption: "Glacier Blue in open living space" },
          { url: "/gallery/g10.jpg", caption: "Glacier Blue velvet grain" },
        ],
      },
      {
        name: "Boucle - Pearl",
        hex: "#483233",
        image: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797663187/nature-plum_1.avif",
        // Thumbnail strip images for Pearl
        gallery: [
          { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797663187/nature-plum_2.avif", label: "Side Profile", category: "angle" },
          // { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797432637/trops-plum_3.avif", label: "Back View", category: "angle" },
          // { url: "/images/sofa/pearl-room.jpg", label: "Living Room", category: "interior" },
        ],
        // Editorial grid images below for Pearl
        showcaseImages: [
          { url: "/images/sofa/pearl-interior-1.jpg", caption: "Pearl Boucle in sunlit lounge" },
          { url: "/images/sofa/pearl-detail-1.jpg", caption: "Pearl Boucle weave close-up" },
        ],
      },
      // {
      //   name: "Velvet - Deep Emerald",
      //   hex: "#d2c9b7",
      //   image: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797432062/encore-plum_1.avif",
      //   gallery: [
      //     { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797432064/encore-plum_2.avif", label: "Side Profile", category: "angle" },
      //     { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797432064/encore-plum_3.avif", label: "Back View", category: "angle" },
      //     // { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1796999140/onsa-back.avif", label: "Living Room", category: "interior" },
      //   ],
      //   showcaseImages: [
      //     { url: "/images/sofa/emerald-interior-1.jpg", caption: "Deep Emerald studio showcase" },
      //   ],
      // },
    ],

    // Fallback arrays (used if a color variant doesn't have its own images)
    gallery: [],
    showcaseImages: [],
  },
  "avant": {
    id: "avant",
    category: "Sofas",
    name: "Avant",
    type: "Curved 3-Seat Sofa",
    designer: "Sacha Lakic",
    // baseImage: "/Catalogue Images/Sofa Sets/ci6.jpg",

    upholstery: [
      {
        name: "Velvet - Glacier Blue",
        hex: "#055764",
        image: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797663201/avant-og_1.avif",
        // Thumbnail strip images for Glacier Blue
        gallery: [
          { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797663203/avant-og_2.avif", label: "Side Profile", category: "angle" },
          // { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797663148/cobalt-og_4.avif", label: "Side View", category: "angle" },
          { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797663199/avant-int_2.avif", label: "Living Room", category: "interior" },
          { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797663198/avant-int_1.avif", label: "Living Room", category:"interior" },
        ],
        // Editorial grid images below for Glacier Blue
        showcaseImages: [
          { url: "/gallery/g9.jpg", caption: "Glacier Blue in open living space" },
          { url: "/gallery/g10.jpg", caption: "Glacier Blue velvet grain" },
        ],
      },
      {
        name: "Boucle - Pearl",
        hex: "#34525f",
        image: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797663198/avant-blue_1.avif",
        // Thumbnail strip images for Pearl
        gallery: [
          { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797663195/avant-blue_2.avif", label: "Side Profile", category: "angle" },
          // { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797432631/trops-green_3.avif", label: "Back View", category: "angle" },
          // { url: "/images/sofa/pearl-room.jpg", label: "Living Room", category: "interior" },
        ],
        // Editorial grid images below for Pearl
        showcaseImages: [
          { url: "/images/sofa/pearl-interior-1.jpg", caption: "Pearl Boucle in sunlit lounge" },
          { url: "/images/sofa/pearl-detail-1.jpg", caption: "Pearl Boucle weave close-up" },
        ],
      },
      {
        name: "Velvet - Deep Emerald",
        hex: "#323c34",
        image: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797663197/avant-dg_1.avif",
        gallery: [
          { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797663196/avant-dg_2.avif", label: "Side Profile", category: "angle" },
          // { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797432628/trops-blue_3.avif", label: "Back View", category: "angle" },
          // { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1796999140/onsa-back.avif", label: "Living Room", category: "interior" },
        ],
        showcaseImages: [
          { url: "/images/sofa/emerald-interior-1.jpg", caption: "Deep Emerald studio showcase" },
        ],
      },
      {
        name: "Velvet - Glacier Blue",
        hex: "#865856",
        image: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797663204/avant-rose_1.avif",
        // Thumbnail strip images for Glacier Blue
        gallery: [
          { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797663206/avant-rose_2.avif", label: "Side Profile", category: "angle" },
          // { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797432634/trops-pink_3.avif", label: "Back View", category: "angle" },
          // { url: "/images/sofa/blue-room.jpg", label: "Living Room", category: "interior" },
        ],
        // Editorial grid images below for Glacier Blue
        showcaseImages: [
          { url: "/gallery/g9.jpg", caption: "Glacier Blue in open living space" },
          { url: "/gallery/g10.jpg", caption: "Glacier Blue velvet grain" },
        ],
      },
      {
        name: "Boucle - Pearl",
        hex: "#46151e",
        image: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797663203/avant-plum_1.avif",
        // Thumbnail strip images for Pearl
        gallery: [
          { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797663207/avant-plum_2.avif", label: "Side Profile", category: "angle" },
          // { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797432637/trops-plum_3.avif", label: "Back View", category: "angle" },
          // { url: "/images/sofa/pearl-room.jpg", label: "Living Room", category: "interior" },
        ],
        // Editorial grid images below for Pearl
        showcaseImages: [
          { url: "/images/sofa/pearl-interior-1.jpg", caption: "Pearl Boucle in sunlit lounge" },
          { url: "/images/sofa/pearl-detail-1.jpg", caption: "Pearl Boucle weave close-up" },
        ],
      },
      // {
      //   name: "Velvet - Deep Emerald",
      //   hex: "#d2c9b7",
      //   image: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797432062/encore-plum_1.avif",
      //   gallery: [
      //     { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797432064/encore-plum_2.avif", label: "Side Profile", category: "angle" },
      //     { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797432064/encore-plum_3.avif", label: "Back View", category: "angle" },
      //     // { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1796999140/onsa-back.avif", label: "Living Room", category: "interior" },
      //   ],
      //   showcaseImages: [
      //     { url: "/images/sofa/emerald-interior-1.jpg", caption: "Deep Emerald studio showcase" },
      //   ],
      // },
    ],

    // Fallback arrays (used if a color variant doesn't have its own images)
    gallery: [],
    showcaseImages: [],
  },
  "sky": {
    id: "sky",
    category: "Sofas",
    name: "Sky",
    type: "Curved 3-Seat Sofa",
    designer: "Sacha Lakic",
    // baseImage: "/Catalogue Images/Sofa Sets/ci6.jpg",

    upholstery: [
      {
        name: "Velvet - Glacier Blue",
        hex: "#7085a2",
        image: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797663255/sky-og_1.avif",
        // Thumbnail strip images for Glacier Blue
        gallery: [
          { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797663257/sky-og_2.avif", label: "Side Profile", category: "angle" },
          // { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797663148/cobalt-og_4.avif", label: "Side View", category: "angle" },
          { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797663255/sky-int_2.avif", label: "Living Room", category: "interior" },
          // { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797663198/avant-int_1.avif", label: "Living Room", category:"interior" },
        ],
        // Editorial grid images below for Glacier Blue
        showcaseImages: [
          { url: "/gallery/g9.jpg", caption: "Glacier Blue in open living space" },
          { url: "/gallery/g10.jpg", caption: "Glacier Blue velvet grain" },
        ],
      },
      {
        name: "Boucle - Pearl",
        hex: "#3b4651",
        image: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797663251/sky-blue_1.avif",
        // Thumbnail strip images for Pearl
        gallery: [
          { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797663250/sky-blue_2.avif", label: "Side Profile", category: "angle" },
          // { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797432631/trops-green_3.avif", label: "Back View", category: "angle" },
          // { url: "/images/sofa/pearl-room.jpg", label: "Living Room", category: "interior" },
        ],
        // Editorial grid images below for Pearl
        showcaseImages: [
          { url: "/images/sofa/pearl-interior-1.jpg", caption: "Pearl Boucle in sunlit lounge" },
          { url: "/images/sofa/pearl-detail-1.jpg", caption: "Pearl Boucle weave close-up" },
        ],
      },
      {
        name: "Velvet - Deep Emerald",
        hex: "#434944",
        image: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797663251/sky-green_1.avif",
        gallery: [
          { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797663252/sky-green_2.avif", label: "Side Profile", category: "angle" },
          // { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797432628/trops-blue_3.avif", label: "Back View", category: "angle" },
          // { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1796999140/onsa-back.avif", label: "Living Room", category: "interior" },
        ],
        showcaseImages: [
          { url: "/images/sofa/emerald-interior-1.jpg", caption: "Deep Emerald studio showcase" },
        ],
      },
      {
        name: "Velvet - Glacier Blue",
        hex: "#7a6465",
        image: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797663260/sky-rose_1.avif",
        // Thumbnail strip images for Glacier Blue
        gallery: [
          { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797663260/sky-rose_2.avif", label: "Side Profile", category: "angle" },
          // { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797432634/trops-pink_3.avif", label: "Back View", category: "angle" },
          // { url: "/images/sofa/blue-room.jpg", label: "Living Room", category: "interior" },
        ],
        // Editorial grid images below for Glacier Blue
        showcaseImages: [
          { url: "/gallery/g9.jpg", caption: "Glacier Blue in open living space" },
          { url: "/gallery/g10.jpg", caption: "Glacier Blue velvet grain" },
        ],
      },
      {
        name: "Boucle - Pearl",
        hex: "#4d393d",
        image: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797663257/sky-plum_1.avif",
        // Thumbnail strip images for Pearl
        gallery: [
          { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797663259/sky-plum_2.avif", label: "Side Profile", category: "angle" },
          // { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797432637/trops-plum_3.avif", label: "Back View", category: "angle" },
          // { url: "/images/sofa/pearl-room.jpg", label: "Living Room", category: "interior" },
        ],
        // Editorial grid images below for Pearl
        showcaseImages: [
          { url: "/images/sofa/pearl-interior-1.jpg", caption: "Pearl Boucle in sunlit lounge" },
          { url: "/images/sofa/pearl-detail-1.jpg", caption: "Pearl Boucle weave close-up" },
        ],
      },
      // {
      //   name: "Velvet - Deep Emerald",
      //   hex: "#d2c9b7",
      //   image: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797432062/encore-plum_1.avif",
      //   gallery: [
      //     { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797432064/encore-plum_2.avif", label: "Side Profile", category: "angle" },
      //     { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797432064/encore-plum_3.avif", label: "Back View", category: "angle" },
      //     // { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1796999140/onsa-back.avif", label: "Living Room", category: "interior" },
      //   ],
      //   showcaseImages: [
      //     { url: "/images/sofa/emerald-interior-1.jpg", caption: "Deep Emerald studio showcase" },
      //   ],
      // },
    ],

    // Fallback arrays (used if a color variant doesn't have its own images)
    gallery: [],
    showcaseImages: [],
  },
  "retro": {
    id: "retro",
    category: "Sofas",
    name: "Retro",
    type: "Curved 3-Seat Sofa",
    designer: "Sacha Lakic",
    // baseImage: "/Catalogue Images/Sofa Sets/ci6.jpg",

    upholstery: [
      {
        name: "Velvet - Glacier Blue",
        hex: "#9b5d34",
        image: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797663278/retro-og_1.avif",
        // Thumbnail strip images for Glacier Blue
        gallery: [
          { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797663278/retro-og_2.avif", label: "Side Profile", category: "angle" },
          // { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797663148/cobalt-og_4.avif", label: "Side View", category: "angle" },
          { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797663276/retro-int.avif", label: "Living Room", category: "interior" },
          // { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797663198/avant-int_1.avif", label: "Living Room", category:"interior" },
        ],
        // Editorial grid images below for Glacier Blue
        showcaseImages: [
          { url: "/gallery/g9.jpg", caption: "Glacier Blue in open living space" },
          { url: "/gallery/g10.jpg", caption: "Glacier Blue velvet grain" },
        ],
      },
      {
        name: "Boucle - Pearl",
        hex: "#92665a",
        image: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797663283/retro-rose_1.avif",
        // Thumbnail strip images for Pearl
        gallery: [
          { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797663284/retro-rose_2.avif", label: "Side Profile", category: "angle" },
          // { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797432631/trops-green_3.avif", label: "Back View", category: "angle" },
          // { url: "/images/sofa/pearl-room.jpg", label: "Living Room", category: "interior" },
        ],
        // Editorial grid images below for Pearl
        showcaseImages: [
          { url: "/images/sofa/pearl-interior-1.jpg", caption: "Pearl Boucle in sunlit lounge" },
          { url: "/images/sofa/pearl-detail-1.jpg", caption: "Pearl Boucle weave close-up" },
        ],
      },
      {
        name: "Velvet - Deep Emerald",
        hex: "#673832",
        image: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797663279/retro-plum_1.avif",
        gallery: [
          { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797663281/retro-plum_2.avif", label: "Side Profile", category: "angle" },
          // { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797432628/trops-blue_3.avif", label: "Back View", category: "angle" },
          // { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1796999140/onsa-back.avif", label: "Living Room", category: "interior" },
        ],
        showcaseImages: [
          { url: "/images/sofa/emerald-interior-1.jpg", caption: "Deep Emerald studio showcase" },
        ],
      },
      {
        name: "Velvet - Glacier Blue",
        hex: "#474e51",
        image: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797663271/retro-blue_1.avif",
        // Thumbnail strip images for Glacier Blue
        gallery: [
          { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797663270/retro-blue_2.avif", label: "Side Profile", category: "angle" },
          // { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797432634/trops-pink_3.avif", label: "Back View", category: "angle" },
          // { url: "/images/sofa/blue-room.jpg", label: "Living Room", category: "interior" },
        ],
        // Editorial grid images below for Glacier Blue
        showcaseImages: [
          { url: "/gallery/g9.jpg", caption: "Glacier Blue in open living space" },
          { url: "/gallery/g10.jpg", caption: "Glacier Blue velvet grain" },
        ],
      },
      {
        name: "Boucle - Pearl",
        hex: "#454130",
        image: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797663270/retro-green_1.avif",
        // Thumbnail strip images for Pearl
        gallery: [
          { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797663271/retro-green_2.avif", label: "Side Profile", category: "angle" },
          // { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797432637/trops-plum_3.avif", label: "Back View", category: "angle" },
          // { url: "/images/sofa/pearl-room.jpg", label: "Living Room", category: "interior" },
        ],
        // Editorial grid images below for Pearl
        showcaseImages: [
          { url: "/images/sofa/pearl-interior-1.jpg", caption: "Pearl Boucle in sunlit lounge" },
          { url: "/images/sofa/pearl-detail-1.jpg", caption: "Pearl Boucle weave close-up" },
        ],
      },
      // {
      //   name: "Velvet - Deep Emerald",
      //   hex: "#d2c9b7",
      //   image: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797432062/encore-plum_1.avif",
      //   gallery: [
      //     { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797432064/encore-plum_2.avif", label: "Side Profile", category: "angle" },
      //     { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797432064/encore-plum_3.avif", label: "Back View", category: "angle" },
      //     // { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1796999140/onsa-back.avif", label: "Living Room", category: "interior" },
      //   ],
      //   showcaseImages: [
      //     { url: "/images/sofa/emerald-interior-1.jpg", caption: "Deep Emerald studio showcase" },
      //   ],
      // },
    ],

    // Fallback arrays (used if a color variant doesn't have its own images)
    gallery: [],
    showcaseImages: [],
  },
  vip: {
  id: "vip",
  category: "Sofas",
  name: "Vip",
  type: "Curved 3-Seat Sofa",
  designer: "Sacha Lakic",
  stageAspect: "aspect-[4/3]", // Match your exported frame aspect ratio so hotspots never drift

  // 1. Upholstery (1 grayscale mask per fabric type -> unlimited colors)
  upholsteryMaterials: [
    {
      id: "velvet",
      label: "Velvet",
      finishType: "velvet",
      textureMask: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797663323/vip-og_1.avif",
      tintOpacity: 0.88,
      colors: [
        { id: "glacier", name: "Glacier Blue", hex: "#76939e" },
        { id: "emerald", name: "Deep Emerald", hex: "#23423c" },
        { id: "ochre", name: "Ochre Yellow", hex: "#c79a2b" },
      ],
    },
    {
      id: "boucle",
      label: "Bouclé",
      finishType: "boucle",
      textureMask: "/images/vip/studio-seat-boucle-gray.png",
      tintOpacity: 0.95,
      colors: [
        { id: "pearl", name: "Pearl", hex: "#e5e3de" },
        { id: "sand", name: "Warm Sand", hex: "#cbbba0" },
        { id: "charcoal", name: "Charcoal", hex: "#3d3d3d" },
      ],
    },
    {
      id: "leather",
      label: "Full-Grain Leather",
      finishType: "leather",
      textureMask: "/images/vip/studio-seat-leather-gray.png",
      tintOpacity: 0.82,
      colors: [
        { id: "cognac", name: "Cognac", hex: "#8b4a2b" },
        { id: "espresso", name: "Espresso", hex: "#3b261d" },
      ],
    },
  ],

  // 2. Base / Wood Veneer / Travertine Stone (Direct PNG cutouts look most realistic)
  baseMaterials: [
    {
      id: "veneer",
      label: "Wood Veneer",
      finishType: "veneer",
      colors: [
        { id: "walnut", name: "Smoked Walnut", hex: "#4a3728", image: "/images/vip/base-walnut.png" },
        { id: "oak", name: "Natural Oak", hex: "#a98359", image: "/images/vip/base-oak.png" },
      ],
    },
    {
      id: "travertine",
      label: "Travertine Stone",
      finishType: "travertine",
      colors: [
        { id: "ivory-trav", name: "Ivory Travertine", hex: "#d6cab6", image: "/images/vip/base-travertine.png" },
      ],
    },
  ],

  // 3. Metallic Rims / Trim
  rimMaterials: [
    {
      id: "metal",
      label: "Metal Trim",
      finishType: "metal",
      colors: [
        { id: "brass", name: "Brushed Brass", hex: "#b8964e", image: "/images/vip/rim-brass.png" },
        { id: "gunmetal", name: "Black Chrome", hex: "#2d3033", image: "/images/vip/rim-gunmetal.png" },
      ],
    },
  ],

  // 4. Pillows (Toggleable Visible/Hidden)
  pillowMaterials: [
    {
      id: "pillow-velvet",
      label: "Velvet",
      finishType: "velvet",
      textureMask: "/images/vip/studio-pillows-velvet-gray.png",
      colors: [
        { id: "rust", name: "Terracotta Rust", hex: "#9b4731" },
        { id: "sage", name: "Sage", hex: "#7a8a76" },
      ],
    },
  ],

  // 5. Pillow Belts (Toggleable; auto-disables when Pillows are Hidden)
  pillowBeltMaterials: [
    {
      id: "belt-leather",
      label: "Leather Strap",
      finishType: "leather",
      colors: [
        { id: "tan", name: "Saddle Tan", hex: "#8b5a2b", image: "/images/vip/belt-tan.png" },
        { id: "onyx", name: "Onyx Black", hex: "#1c1c1c", image: "/images/vip/belt-black.png" },
      ],
    },
  ],

  // Multi-angle views (front cutouts never bleed onto side/interior shots)
  views: [
    {
      id: "studio",
      label: "3/4 Studio",
      category: "studio",
      baseImage: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797663323/vip-og_1.avif",
      isDefault: true,
      hotspots: [
        { partId: "upholstery", number: 1, label: "Upholstery", x: 52, y: 48 },
        { partId: "base", number: 2, label: "Veneer Base", x: 46, y: 74 },
        { partId: "rims", number: 3, label: "Rim", x: 26, y: 69 },
        { partId: "pillows", number: 4, label: "Pillows", x: 38, y: 38 },
        { partId: "pillowBelts", number: 5, label: "Belt", x: 64, y: 41 },
      ],
    },
    {
      id: "front",
      label: "Front Elevation",
      category: "elevation",
      baseImage: "/images/vip/front-base.jpg",
      partOverrides: {
        upholstery: { textureMask: "/images/vip/front-seat-gray.png" },
      },
      hotspots: [
        { partId: "upholstery", number: 1, label: "Upholstery", x: 50, y: 50 },
        { partId: "base", number: 2, label: "Veneer Base", x: 50, y: 78 },
      ],
    },
    {
      id: "side",
      label: "Side Profile",
      category: "side",
      baseImage: "/images/vip/side-base.jpg",
      imagesByOption: {
        glacier: "/images/vip/side-glacier.jpg",
        emerald: "/images/vip/side-emerald.jpg",
      },
    },
    {
      id: "interior",
      label: "Interior Context",
      category: "interior",
      baseImage: "/images/vip/interior-room.jpg",
    },
  ],

  // 1-Click Curated Presets
  presets: [
    {
      id: "milano-warm",
      name: "Milano Warm",
      description: "Pearl Bouclé + Smoked Walnut",
      selections: {
        upholstery: { materialId: "boucle", optionKey: "pearl" },
        base: { materialId: "veneer", optionKey: "walnut" },
        rims: { materialId: "metal", optionKey: "brass" },
        pillows: { materialId: "pillow-velvet", optionKey: "rust" },
      },
      showPillows: true,
      showPillowBelts: true,
    },
    {
      id: "emerald-lounge",
      name: "Emerald Lounge",
      description: "Emerald Velvet + Travertine",
      selections: {
        upholstery: { materialId: "velvet", optionKey: "emerald" },
        base: { materialId: "travertine", optionKey: "ivory-trav" },
        rims: { materialId: "metal", optionKey: "gunmetal" },
      },
      showPillows: false,
    },
  ],

  dimensions: {
    metric: "W. 238 x H. 80 x D. 113 cm",
    imperial: '93.7"w x 31.5"h x 44.5"d',
    list: ["Width: 238 cm (93.7\")", "Height: 80 cm (31.5\")", "Depth: 113 cm (44.5\")"],
  },
  details:
    "Upholstered in TECHNO 2D, 3D or 4D fabric. Completely hand-made, entirely constructed with bi-density HR polyurethane foam on a solid wood frame. Exceptional comfort and bold design.",
},

  "foam": {
    id: "foam",
    category: "Sofas",
    name: "Foam",
    type: "Curved 3-Seat Sofa",
    designer: "Sacha Lakic",
    // baseImage: "/Catalogue Images/Sofa Sets/ci6.jpg",

    upholstery: [
      {
        name: "Velvet - Glacier Blue",
        hex: "#0c0c0c",
        image: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797663347/foam-og_1.avif",
        // Thumbnail strip images for Glacier Blue
        gallery: [
          { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797663349/foam-og_2.avif", label: "Side Profile", category: "angle" },
          // { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797663148/cobalt-og_4.avif", label: "Side View", category: "angle" },
          { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797663347/foam-int.avif", label: "Living Room", category: "interior" },
          // { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797663198/avant-int_1.avif", label: "Living Room", category:"interior" },
        ],
        // Editorial grid images below for Glacier Blue
        showcaseImages: [
          { url: "/gallery/g9.jpg", caption: "Glacier Blue in open living space" },
          { url: "/gallery/g10.jpg", caption: "Glacier Blue velvet grain" },
        ],
      }, 
      {
        name: "Boucle - Pearl",
        hex: "#2d1f20",
        image: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797663350/foam-plum_1.avif",
        // Thumbnail strip images for Pearl
        gallery: [
          { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797663351/foam-plum_2.avif", label: "Side Profile", category: "angle" },
          // { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797432631/trops-green_3.avif", label: "Back View", category: "angle" },
          // { url: "/images/sofa/pearl-room.jpg", label: "Living Room", category: "interior" },
        ],
        // Editorial grid images below for Pearl
        showcaseImages: [
          { url: "/images/sofa/pearl-interior-1.jpg", caption: "Pearl Boucle in sunlit lounge" },
          { url: "/images/sofa/pearl-detail-1.jpg", caption: "Pearl Boucle weave close-up" },
        ],
      },
      {
        name: "Velvet - Deep Emerald",
        hex: "#795855",
        image: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797663352/foam-rose_1.avif",
        gallery: [
          { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797663353/foam-rose_2.avif", label: "Side Profile", category: "angle" },
          // { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797432628/trops-blue_3.avif", label: "Back View", category: "angle" },
          // { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1796999140/onsa-back.avif", label: "Living Room", category: "interior" },
        ],
        showcaseImages: [
          { url: "/images/sofa/emerald-interior-1.jpg", caption: "Deep Emerald studio showcase" },
        ],
      },
      {
        name: "Velvet - Glacier Blue",
        hex: "#3e474f",
        image: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797663338/foam-blue_1.avif",
        // Thumbnail strip images for Glacier Blue
        gallery: [
          { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797663339/foam-blue_2.avif", label: "Side Profile", category: "angle" },
          // { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797432634/trops-pink_3.avif", label: "Back View", category: "angle" },
          // { url: "/images/sofa/blue-room.jpg", label: "Living Room", category: "interior" },
        ],
        // Editorial grid images below for Glacier Blue
        showcaseImages: [
          { url: "/gallery/g9.jpg", caption: "Glacier Blue in open living space" },
          { url: "/gallery/g10.jpg", caption: "Glacier Blue velvet grain" },
        ],
      },
      {
        name: "Boucle - Pearl",
        hex: "#302f22",
        image: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797663341/foam-green_1.avif",
        // Thumbnail strip images for Pearl
        gallery: [
          { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797663344/foam-green_2.avif", label: "Side Profile", category: "angle" },
          // { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797432637/trops-plum_3.avif", label: "Back View", category: "angle" },
          // { url: "/images/sofa/pearl-room.jpg", label: "Living Room", category: "interior" },
        ],
        // Editorial grid images below for Pearl
        showcaseImages: [
          { url: "/images/sofa/pearl-interior-1.jpg", caption: "Pearl Boucle in sunlit lounge" },
          { url: "/images/sofa/pearl-detail-1.jpg", caption: "Pearl Boucle weave close-up" },
        ],
      },
      // {
      //   name: "Velvet - Deep Emerald",
      //   hex: "#d2c9b7",
      //   image: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797432062/encore-plum_1.avif",
      //   gallery: [
      //     { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797432064/encore-plum_2.avif", label: "Side Profile", category: "angle" },
      //     { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797432064/encore-plum_3.avif", label: "Back View", category: "angle" },
      //     // { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1796999140/onsa-back.avif", label: "Living Room", category: "interior" },
      //   ],
      //   showcaseImages: [
      //     { url: "/images/sofa/emerald-interior-1.jpg", caption: "Deep Emerald studio showcase" },
      //   ],
      // },
    ],

    // Fallback arrays (used if a color variant doesn't have its own images)
    gallery: [],
    showcaseImages: [],
  },
  // "famy": {
  //   id: "famy",
  //   category: "Sofas",
  //   name: "Famy",
  //   type: "Curved 3-Seat Sofa",
  //   designer: "Sacha Lakic",
  //   images: [
  //     "/Secondary/047.jpg",
  //     "/Secondary/048.jpg",
  //     "/Secondary/049.jpg",
  //     "/Secondary/049(2).jpg"
  //   ],
  //   swatches: [
  //     { name: "Techno 2D - Yellow", hex: "#dcb935" },
  //     { name: "Techno 3D - Cobalt", hex: "#2b4a78" },
  //     { name: "Techno 4D - Graphite", hex: "#525252" }
  //   ],
  //   dimensions: {
  //     metric: "W. 238 x H. 80 x D. 113 cm",
  //     imperial: "93.7\"w x 31.5\"h x 44.5\"d",
  //     list: [
  //       "Width: 238 cm (93.7\")",
  //       "Height: 80 cm (31.5\")",
  //       "Depth: 113 cm (44.5\")"
  //     ]
  //   },
  //   details: "Upholstered in TECHNO 2D, 3D or 4D fabric. Completely hand-made, entirely constructed with bi-density HR polyurethane foam on a solid wood frame. Exceptional comfort and bold design."
  // },
  // "cloud": {
  //   id: "cloud",
  //   category: "Sofas",
  //   name: "Cloud",
  //   type: "Curved 3-Seat Sofa",
  //   designer: "Sacha Lakic",
  //   images: [
  //     "/Secondary/050.jpg",
  //     "/Secondary/051.jpg",
  //     "/Secondary/052.jpg",
  //     "/Secondary/053.jpg"
  //   ],
  //   swatches: [
  //     { name: "Techno 2D - Yellow", hex: "#dcb935" },
  //     { name: "Techno 3D - Cobalt", hex: "#2b4a78" },
  //     { name: "Techno 4D - Graphite", hex: "#525252" }
  //   ],
  //   dimensions: {
  //     metric: "W. 238 x H. 80 x D. 113 cm",
  //     imperial: "93.7\"w x 31.5\"h x 44.5\"d",
  //     list: [
  //       "Width: 238 cm (93.7\")",
  //       "Height: 80 cm (31.5\")",
  //       "Depth: 113 cm (44.5\")"
  //     ]
  //   },
  //   details: "Upholstered in TECHNO 2D, 3D or 4D fabric. Completely hand-made, entirely constructed with bi-density HR polyurethane foam on a solid wood frame. Exceptional comfort and bold design."
  // },
  "casu": {
    id: "casu",
    category: "Sofas",
    name: "Casu",
    type: "Curved 3-Seat Sofa",
    designer: "Sacha Lakic",
    // baseImage: "/Catalogue Images/Sofa Sets/ci6.jpg",

    upholstery: [
      {
        name: "Velvet - Glacier Blue",
        hex: "#4d5948",
        image: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797663366/casu-lg_1.avif",
        // Thumbnail strip images for Glacier Blue
        gallery: [
          { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797663367/casu-lg_2.avif", label: "Side Profile", category: "angle" },
          // { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797663148/cobalt-og_4.avif", label: "Side View", category: "angle" },
          { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797663366/casu-int.avif", label: "Living Room", category: "interior" },
          // { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797663198/avant-int_1.avif", label: "Living Room", category:"interior" },
        ],
        // Editorial grid images below for Glacier Blue
        showcaseImages: [
          { url: "/gallery/g9.jpg", caption: "Glacier Blue in open living space" },
          { url: "/gallery/g10.jpg", caption: "Glacier Blue velvet grain" },
        ],
      }, 
      {
        name: "Boucle - Pearl",
        hex: "#2b3325",
        image: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797663362/casu-dg_1.avif",
        // Thumbnail strip images for Pearl
        gallery: [
          { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797663363/casu-dg_2.avif", label: "Side Profile", category: "angle" },
          // { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797432631/trops-green_3.avif", label: "Back View", category: "angle" },
          // { url: "/images/sofa/pearl-room.jpg", label: "Living Room", category: "interior" },
        ],
        // Editorial grid images below for Pearl
        showcaseImages: [
          { url: "/images/sofa/pearl-interior-1.jpg", caption: "Pearl Boucle in sunlit lounge" },
          { url: "/images/sofa/pearl-detail-1.jpg", caption: "Pearl Boucle weave close-up" },
        ],
      },
      {
        name: "Velvet - Deep Emerald",
        hex: "#38484e",
        image: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797663360/casu-blue_1.avif",
        gallery: [
          { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797663361/casu-blue_2.avif", label: "Side Profile", category: "angle" },
          // { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797432628/trops-blue_3.avif", label: "Back View", category: "angle" },
          // { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1796999140/onsa-back.avif", label: "Living Room", category: "interior" },
        ],
        showcaseImages: [
          { url: "/images/sofa/emerald-interior-1.jpg", caption: "Deep Emerald studio showcase" },
        ],
      },
      {
        name: "Velvet - Glacier Blue",
        hex: "#7e594f",
        image: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797663371/casu-rose_1.avif",
        // Thumbnail strip images for Glacier Blue
        gallery: [
          { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797663372/casu-rose_2.avif", label: "Side Profile", category: "angle" },
          // { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797432634/trops-pink_3.avif", label: "Back View", category: "angle" },
          // { url: "/images/sofa/blue-room.jpg", label: "Living Room", category: "interior" },
        ],
        // Editorial grid images below for Glacier Blue
        showcaseImages: [
          { url: "/gallery/g9.jpg", caption: "Glacier Blue in open living space" },
          { url: "/gallery/g10.jpg", caption: "Glacier Blue velvet grain" },
        ],
      },
      {
        name: "Boucle - Pearl",
        hex: "#392523",
        image: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797663369/casu-plum_1.avif",
        // Thumbnail strip images for Pearl
        gallery: [
          { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797663370/casu-plum_2.avif", label: "Side Profile", category: "angle" },
          // { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797432637/trops-plum_3.avif", label: "Back View", category: "angle" },
          // { url: "/images/sofa/pearl-room.jpg", label: "Living Room", category: "interior" },
        ],
        // Editorial grid images below for Pearl
        showcaseImages: [
          { url: "/images/sofa/pearl-interior-1.jpg", caption: "Pearl Boucle in sunlit lounge" },
          { url: "/images/sofa/pearl-detail-1.jpg", caption: "Pearl Boucle weave close-up" },
        ],
      },
      // {
      //   name: "Velvet - Deep Emerald",
      //   hex: "#d2c9b7",
      //   image: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797432062/encore-plum_1.avif",
      //   gallery: [
      //     { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797432064/encore-plum_2.avif", label: "Side Profile", category: "angle" },
      //     { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797432064/encore-plum_3.avif", label: "Back View", category: "angle" },
      //     // { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1796999140/onsa-back.avif", label: "Living Room", category: "interior" },
      //   ],
      //   showcaseImages: [
      //     { url: "/images/sofa/emerald-interior-1.jpg", caption: "Deep Emerald studio showcase" },
      //   ],
      // },
    ],

    // Fallback arrays (used if a color variant doesn't have its own images)
    gallery: [],
    showcaseImages: [],
  },
  // "sway": {
  //   id: "sway",
  //   category: "Sofas",
  //   name: "Sway",
  //   type: "Curved 3-Seat Sofa",
  //   designer: "Sacha Lakic",
  //   images: [
  //     "/Secondary/058.jpg",
  //     "/Secondary/059.jpg",
  //     "/Secondary/060.jpg",
  //     "/Secondary/061.jpg"
  //   ],
  //   swatches: [
  //     { name: "Techno 2D - Yellow", hex: "#dcb935" },
  //     { name: "Techno 3D - Cobalt", hex: "#2b4a78" },
  //     { name: "Techno 4D - Graphite", hex: "#525252" }
  //   ],
  //   dimensions: {
  //     metric: "W. 238 x H. 80 x D. 113 cm",
  //     imperial: "93.7\"w x 31.5\"h x 44.5\"d",
  //     list: [
  //       "Width: 238 cm (93.7\")",
  //       "Height: 80 cm (31.5\")",
  //       "Depth: 113 cm (44.5\")"
  //     ]
  //   },
  //   details: "Upholstered in TECHNO 2D, 3D or 4D fabric. Completely hand-made, entirely constructed with bi-density HR polyurethane foam on a solid wood frame. Exceptional comfort and bold design."
  // },
  "peace": {
    id: "peace",
    category: "Sofas",
    name: "Peace",
    type: "Curved 3-Seat Sofa",
    designer: "Sacha Lakic",
    // baseImage: "/Catalogue Images/Sofa Sets/ci6.jpg",

    upholstery: [
      {
        name: "Velvet - Glacier Blue",
        hex: "#c1aea0",
        image: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797663390/peace-og_1.avif",
        // Thumbnail strip images for Glacier Blue
        gallery: [
          { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797663393/peace-og_3.avif", label: "Side Profile", category: "angle" },
          // { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797663148/cobalt-og_4.avif", label: "Side View", category: "angle" },
          { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797663388/peace-int.avif", label: "Living Room", category: "interior" },
          // { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797663198/avant-int_1.avif", label: "Living Room", category:"interior" },
        ],
        // Editorial grid images below for Glacier Blue
        showcaseImages: [
          { url: "/gallery/g9.jpg", caption: "Glacier Blue in open living space" },
          { url: "/gallery/g10.jpg", caption: "Glacier Blue velvet grain" },
        ],
      }, 
      {
        name: "Boucle - Pearl",
        hex: "#475155",
        image: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797663381/peace-blue_1.avif",
        // Thumbnail strip images for Pearl
        gallery: [
          { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797663383/peace-blue_2.avif", label: "Side Profile", category: "angle" },
          // { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797432631/trops-green_3.avif", label: "Back View", category: "angle" },
          // { url: "/images/sofa/pearl-room.jpg", label: "Living Room", category: "interior" },
        ],
        // Editorial grid images below for Pearl
        showcaseImages: [
          { url: "/images/sofa/pearl-interior-1.jpg", caption: "Pearl Boucle in sunlit lounge" },
          { url: "/images/sofa/pearl-detail-1.jpg", caption: "Pearl Boucle weave close-up" },
        ],
      },
      {
        name: "Velvet - Deep Emerald",
        hex: "#494939",
        image: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797663383/peace-green_1.avif",
        gallery: [
          { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797663385/peace-green_2.avif", label: "Side Profile", category: "angle" },
          // { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797432628/trops-blue_3.avif", label: "Back View", category: "angle" },
          // { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1796999140/onsa-back.avif", label: "Living Room", category: "interior" },
        ],
        showcaseImages: [
          { url: "/images/sofa/emerald-interior-1.jpg", caption: "Deep Emerald studio showcase" },
        ],
      },
      {
        name: "Velvet - Glacier Blue",
        hex: "#895e50",
        image: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797663397/peace-rose_1.avif",
        // Thumbnail strip images for Glacier Blue
        gallery: [
          { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797663399/peace-rose_2.avif", label: "Side Profile", category: "angle" },
          // { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797432634/trops-pink_3.avif", label: "Back View", category: "angle" },
          // { url: "/images/sofa/blue-room.jpg", label: "Living Room", category: "interior" },
        ],
        // Editorial grid images below for Glacier Blue
        showcaseImages: [
          { url: "/gallery/g9.jpg", caption: "Glacier Blue in open living space" },
          { url: "/gallery/g10.jpg", caption: "Glacier Blue velvet grain" },
        ],
      },
      {
        name: "Boucle - Pearl",
        hex: "#5c3a38",
        image: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797663394/peace-plum_1.avif",
        // Thumbnail strip images for Pearl
        gallery: [
          { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797663396/peace-plum_2.avif", label: "Side Profile", category: "angle" },
          // { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797432637/trops-plum_3.avif", label: "Back View", category: "angle" },
          // { url: "/images/sofa/pearl-room.jpg", label: "Living Room", category: "interior" },
        ],
        // Editorial grid images below for Pearl
        showcaseImages: [
          { url: "/images/sofa/pearl-interior-1.jpg", caption: "Pearl Boucle in sunlit lounge" },
          { url: "/images/sofa/pearl-detail-1.jpg", caption: "Pearl Boucle weave close-up" },
        ],
      },
      // {
      //   name: "Velvet - Deep Emerald",
      //   hex: "#d2c9b7",
      //   image: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797432062/encore-plum_1.avif",
      //   gallery: [
      //     { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797432064/encore-plum_2.avif", label: "Side Profile", category: "angle" },
      //     { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797432064/encore-plum_3.avif", label: "Back View", category: "angle" },
      //     // { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1796999140/onsa-back.avif", label: "Living Room", category: "interior" },
      //   ],
      //   showcaseImages: [
      //     { url: "/images/sofa/emerald-interior-1.jpg", caption: "Deep Emerald studio showcase" },
      //   ],
      // },
    ],

    // Fallback arrays (used if a color variant doesn't have its own images)
    gallery: [],
    showcaseImages: [],
  },
  "comba": {
    id: "comba",
    category: "Sofas",
    name: "Comba",
    type: "Curved 3-Seat Sofa",
    designer: "Sacha Lakic",
    // baseImage: "/Catalogue Images/Sofa Sets/ci6.jpg",

    upholstery: [
      {
        name: "Velvet - Glacier Blue",
        hex: "#8a7769",
        image: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797663410/comba-og_1.avif",
        // Thumbnail strip images for Glacier Blue
        gallery: [
          { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797663411/comba-og_2.avif", label: "Side Profile", category: "angle" },
          // { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797663148/cobalt-og_4.avif", label: "Side View", category: "angle" },
          { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797663412/comba-int.avif", label: "Living Room", category: "interior" },
          // { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797663198/avant-int_1.avif", label: "Living Room", category:"interior" },
        ],
        // Editorial grid images below for Glacier Blue
        showcaseImages: [
          { url: "/gallery/g9.jpg", caption: "Glacier Blue in open living space" },
          { url: "/gallery/g10.jpg", caption: "Glacier Blue velvet grain" },
        ],
      }, 
      {
        name: "Boucle - Pearl",
        hex: "#a3847d",
        image: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797663415/comba-rose_1.avif",
        // Thumbnail strip images for Pearl
        gallery: [
          { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797663417/comba-rose_2.avif", label: "Side Profile", category: "angle" },
          // { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797432631/trops-green_3.avif", label: "Back View", category: "angle" },
          // { url: "/images/sofa/pearl-room.jpg", label: "Living Room", category: "interior" },
        ],
        // Editorial grid images below for Pearl
        showcaseImages: [
          { url: "/images/sofa/pearl-interior-1.jpg", caption: "Pearl Boucle in sunlit lounge" },
          { url: "/images/sofa/pearl-detail-1.jpg", caption: "Pearl Boucle weave close-up" },
        ],
      },
      {
        name: "Velvet - Deep Emerald",
        hex: "#422e2e",
        image: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797663413/comba-plum_1.avif",
        gallery: [
          { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797663414/comba-plum_2.avif", label: "Side Profile", category: "angle" },
          // { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797432628/trops-blue_3.avif", label: "Back View", category: "angle" },
          // { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1796999140/onsa-back.avif", label: "Living Room", category: "interior" },
        ],
        showcaseImages: [
          { url: "/images/sofa/emerald-interior-1.jpg", caption: "Deep Emerald studio showcase" },
        ],
      },
      {
        name: "Velvet - Glacier Blue",
        hex: "#435057",
        image: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797663403/comba-blue_1.avif",
        // Thumbnail strip images for Glacier Blue
        gallery: [
          { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797663403/comba-blue_1.avif", label: "Side Profile", category: "angle" },
          // { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797432634/trops-pink_3.avif", label: "Back View", category: "angle" },
          // { url: "/images/sofa/blue-room.jpg", label: "Living Room", category: "interior" },
        ],
        // Editorial grid images below for Glacier Blue
        showcaseImages: [
          { url: "/gallery/g9.jpg", caption: "Glacier Blue in open living space" },
          { url: "/gallery/g10.jpg", caption: "Glacier Blue velvet grain" },
        ],
      },
      {
        name: "Boucle - Pearl",
        hex: "#35362a",
        image: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797663406/comba-green_1.avif",
        // Thumbnail strip images for Pearl
        gallery: [
          { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797663408/comba-green_2.avif", label: "Side Profile", category: "angle" },
          // { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797432637/trops-plum_3.avif", label: "Back View", category: "angle" },
          // { url: "/images/sofa/pearl-room.jpg", label: "Living Room", category: "interior" },
        ],
        // Editorial grid images below for Pearl
        showcaseImages: [
          { url: "/images/sofa/pearl-interior-1.jpg", caption: "Pearl Boucle in sunlit lounge" },
          { url: "/images/sofa/pearl-detail-1.jpg", caption: "Pearl Boucle weave close-up" },
        ],
      },
      // {
      //   name: "Velvet - Deep Emerald",
      //   hex: "#d2c9b7",
      //   image: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797432062/encore-plum_1.avif",
      //   gallery: [
      //     { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797432064/encore-plum_2.avif", label: "Side Profile", category: "angle" },
      //     { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797432064/encore-plum_3.avif", label: "Back View", category: "angle" },
      //     // { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1796999140/onsa-back.avif", label: "Living Room", category: "interior" },
      //   ],
      //   showcaseImages: [
      //     { url: "/images/sofa/emerald-interior-1.jpg", caption: "Deep Emerald studio showcase" },
      //   ],
      // },
    ],

    // Fallback arrays (used if a color variant doesn't have its own images)
    gallery: [],
    showcaseImages: [],
  },
  "musta": {
    id: "musta",
    category: "Sofas",
    name: "Musta",
    type: "Curved 3-Seat Sofa",
    designer: "Sacha Lakic",
    // baseImage: "/Catalogue Images/Sofa Sets/ci6.jpg",

    upholstery: [
      {
        name: "Velvet - Glacier Blue",
        hex: "#644b2b",
        image: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797663429/musta-og_1.avif",
        // Thumbnail strip images for Glacier Blue
        gallery: [
          { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797663432/musta-og_2.avif", label: "Side Profile", category: "angle" },
          // { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797663148/cobalt-og_4.avif", label: "Side View", category: "angle" },
          { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797663431/musta-int.avif", label: "Living Room", category: "interior" },
          // { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797663198/avant-int_1.avif", label: "Living Room", category:"interior" },
        ],
        // Editorial grid images below for Glacier Blue
        showcaseImages: [
          { url: "/gallery/g9.jpg", caption: "Glacier Blue in open living space" },
          { url: "/gallery/g10.jpg", caption: "Glacier Blue velvet grain" },
        ],
      }, 
      {
        name: "Boucle - Pearl",
        hex: "#7b5649",
        image: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797663434/musta-rose_1.avif",
        // Thumbnail strip images for Pearl
        gallery: [
          { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797663436/musta-rose_2.avif", label: "Side Profile", category: "angle" },
          // { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797432631/trops-green_3.avif", label: "Back View", category: "angle" },
          // { url: "/images/sofa/pearl-room.jpg", label: "Living Room", category: "interior" },
        ],
        // Editorial grid images below for Pearl
        showcaseImages: [
          { url: "/images/sofa/pearl-interior-1.jpg", caption: "Pearl Boucle in sunlit lounge" },
          { url: "/images/sofa/pearl-detail-1.jpg", caption: "Pearl Boucle weave close-up" },
        ],
      },
      {
        name: "Velvet - Deep Emerald",
        hex: "#543730",
        image: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797663431/musta-plum_1.avif",
        gallery: [
          { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797663433/musta-plum_2.avif", label: "Side Profile", category: "angle" },
          // { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797432628/trops-blue_3.avif", label: "Back View", category: "angle" },
          // { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1796999140/onsa-back.avif", label: "Living Room", category: "interior" },
        ],
        showcaseImages: [
          { url: "/images/sofa/emerald-interior-1.jpg", caption: "Deep Emerald studio showcase" },
        ],
      },
      {
        name: "Velvet - Glacier Blue",
        hex: "#414b4d",
        image: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797663422/musta-blue_1.avif",
        // Thumbnail strip images for Glacier Blue
        gallery: [
          { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797663424/musta-blue_2.avif", label: "Side Profile", category: "angle" },
          // { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797432634/trops-pink_3.avif", label: "Back View", category: "angle" },
          // { url: "/images/sofa/blue-room.jpg", label: "Living Room", category: "interior" },
        ],
        // Editorial grid images below for Glacier Blue
        showcaseImages: [
          { url: "/gallery/g9.jpg", caption: "Glacier Blue in open living space" },
          { url: "/gallery/g10.jpg", caption: "Glacier Blue velvet grain" },
        ],
      },
      {
        name: "Boucle - Pearl",
        hex: "#41402e",
        image: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797663426/musta-green_1.avif",
        // Thumbnail strip images for Pearl
        gallery: [
          { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797663427/musta-green_2.avif", label: "Side Profile", category: "angle" },
          // { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797432637/trops-plum_3.avif", label: "Back View", category: "angle" },
          // { url: "/images/sofa/pearl-room.jpg", label: "Living Room", category: "interior" },
        ],
        // Editorial grid images below for Pearl
        showcaseImages: [
          { url: "/images/sofa/pearl-interior-1.jpg", caption: "Pearl Boucle in sunlit lounge" },
          { url: "/images/sofa/pearl-detail-1.jpg", caption: "Pearl Boucle weave close-up" },
        ],
      },
      // {
      //   name: "Velvet - Deep Emerald",
      //   hex: "#d2c9b7",
      //   image: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797432062/encore-plum_1.avif",
      //   gallery: [
      //     { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797432064/encore-plum_2.avif", label: "Side Profile", category: "angle" },
      //     { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797432064/encore-plum_3.avif", label: "Back View", category: "angle" },
      //     // { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1796999140/onsa-back.avif", label: "Living Room", category: "interior" },
      //   ],
      //   showcaseImages: [
      //     { url: "/images/sofa/emerald-interior-1.jpg", caption: "Deep Emerald studio showcase" },
      //   ],
      // },
    ],

    // Fallback arrays (used if a color variant doesn't have its own images)
    gallery: [],
    showcaseImages: [],
  },
  "baw": {
    id: "baw",
    category: "Sofas",
    name: "Baw",
    type: "Curved 3-Seat Sofa",
    designer: "Sacha Lakic",
    // baseImage: "/Catalogue Images/Sofa Sets/ci6.jpg",

    upholstery: [
      {
        name: "Velvet - Glacier Blue",
        hex: "#64605b",
        image: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797663447/baw-og_1.avif",
        // Thumbnail strip images for Glacier Blue
        gallery: [
          { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797663448/baw-og_2.avif", label: "Side Profile", category: "angle" },
          // { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797663148/cobalt-og_4.avif", label: "Side View", category: "angle" },
          { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797663452/baw-int.avif", label: "Living Room", category: "interior" },
          // { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797663198/avant-int_1.avif", label: "Living Room", category:"interior" },
        ],
        // Editorial grid images below for Glacier Blue
        showcaseImages: [
          { url: "/gallery/g9.jpg", caption: "Glacier Blue in open living space" },
          { url: "/gallery/g10.jpg", caption: "Glacier Blue velvet grain" },
        ],
      }, 
      {
        name: "Boucle - Pearl",
        hex: "#626b71",
        image: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797663440/baw-blue_1.avif",
        // Thumbnail strip images for Pearl
        gallery: [
          { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797663441/baw-blue_2.avif", label: "Side Profile", category: "angle" },
          // { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797432631/trops-green_3.avif", label: "Back View", category: "angle" },
          // { url: "/images/sofa/pearl-room.jpg", label: "Living Room", category: "interior" },
        ],
        // Editorial grid images below for Pearl
        showcaseImages: [
          { url: "/images/sofa/pearl-interior-1.jpg", caption: "Pearl Boucle in sunlit lounge" },
          { url: "/images/sofa/pearl-detail-1.jpg", caption: "Pearl Boucle weave close-up" },
        ],
      },
      {
        name: "Velvet - Deep Emerald",
        hex: "#3b3e30",
        image: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797663441/baw-dg_1.avif",
        gallery: [
          { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797663444/baw-dg_2.avif", label: "Side Profile", category: "angle" },
          // { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797432628/trops-blue_3.avif", label: "Back View", category: "angle" },
          // { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1796999140/onsa-back.avif", label: "Living Room", category: "interior" },
        ],
        showcaseImages: [
          { url: "/images/sofa/emerald-interior-1.jpg", caption: "Deep Emerald studio showcase" },
        ],
      },
      {
        name: "Velvet - Glacier Blue",
        hex: "#8c6e69",
        image: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797663451/baw-rose_1.avif",
        // Thumbnail strip images for Glacier Blue
        gallery: [
          { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797663453/baw-rose_2.avif", label: "Side Profile", category: "angle" },
          // { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797432634/trops-pink_3.avif", label: "Back View", category: "angle" },
          // { url: "/images/sofa/blue-room.jpg", label: "Living Room", category: "interior" },
        ],
        // Editorial grid images below for Glacier Blue
        showcaseImages: [
          { url: "/gallery/g9.jpg", caption: "Glacier Blue in open living space" },
          { url: "/gallery/g10.jpg", caption: "Glacier Blue velvet grain" },
        ],
      },
      {
        name: "Boucle - Pearl",
        hex: "#5b3a3e",
        image: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797663449/baw-plum_1.avif",
        // Thumbnail strip images for Pearl
        gallery: [
          { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797663450/baw-plum_2.avif", label: "Side Profile", category: "angle" },
          // { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797432637/trops-plum_3.avif", label: "Back View", category: "angle" },
          // { url: "/images/sofa/pearl-room.jpg", label: "Living Room", category: "interior" },
        ],
        // Editorial grid images below for Pearl
        showcaseImages: [
          { url: "/images/sofa/pearl-interior-1.jpg", caption: "Pearl Boucle in sunlit lounge" },
          { url: "/images/sofa/pearl-detail-1.jpg", caption: "Pearl Boucle weave close-up" },
        ],
      },
      // {
      //   name: "Velvet - Deep Emerald",
      //   hex: "#d2c9b7",
      //   image: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797432062/encore-plum_1.avif",
      //   gallery: [
      //     { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797432064/encore-plum_2.avif", label: "Side Profile", category: "angle" },
      //     { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797432064/encore-plum_3.avif", label: "Back View", category: "angle" },
      //     // { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1796999140/onsa-back.avif", label: "Living Room", category: "interior" },
      //   ],
      //   showcaseImages: [
      //     { url: "/images/sofa/emerald-interior-1.jpg", caption: "Deep Emerald studio showcase" },
      //   ],
      // },
    ],

    // Fallback arrays (used if a color variant doesn't have its own images)
    gallery: [],
    showcaseImages: [],
  },
  "tide": {
    id: "tide",
    category: "Sofas",
    name: "Tide",
    type: "Curved 3-Seat Sofa",
    designer: "Sacha Lakic",
    // baseImage: "/Catalogue Images/Sofa Sets/ci6.jpg",

    upholstery: [
      {
        name: "Velvet - Glacier Blue",
        hex: "#c6c1b6",
        image: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797663464/tide-og_1.avif",
        // Thumbnail strip images for Glacier Blue
        gallery: [
          { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797663465/tide-og_2.avif", label: "Side Profile", category: "angle" },
          // { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797663148/cobalt-og_4.avif", label: "Side View", category: "angle" },
          { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797663465/tide-int.avif", label: "Living Room", category: "interior" },
          // { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797663198/avant-int_1.avif", label: "Living Room", category:"interior" },
        ],
        // Editorial grid images below for Glacier Blue
        showcaseImages: [
          { url: "/gallery/g9.jpg", caption: "Glacier Blue in open living space" },
          { url: "/gallery/g10.jpg", caption: "Glacier Blue velvet grain" },
        ],
      }, 
      {
        name: "Boucle - Pearl",
        hex: "#a38176",
        image: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797663468/tide-rose_1.avif",
        // Thumbnail strip images for Pearl
        gallery: [
          { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797663470/tide-rose_2.avif", label: "Side Profile", category: "angle" },
          // { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797432631/trops-green_3.avif", label: "Back View", category: "angle" },
          // { url: "/images/sofa/pearl-room.jpg", label: "Living Room", category: "interior" },
        ],
        // Editorial grid images below for Pearl
        showcaseImages: [
          { url: "/images/sofa/pearl-interior-1.jpg", caption: "Pearl Boucle in sunlit lounge" },
          { url: "/images/sofa/pearl-detail-1.jpg", caption: "Pearl Boucle weave close-up" },
        ],
      },
      {
        name: "Velvet - Deep Emerald",
        hex: "#452d2b",
        image: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797663466/tide-plum_1.avif",
        gallery: [
          { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797663468/tide-plum_2.avif", label: "Side Profile", category: "angle" },
          // { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797432628/trops-blue_3.avif", label: "Back View", category: "angle" },
          // { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1796999140/onsa-back.avif", label: "Living Room", category: "interior" },
        ],
        showcaseImages: [
          { url: "/images/sofa/emerald-interior-1.jpg", caption: "Deep Emerald studio showcase" },
        ],
      },
      {
        name: "Velvet - Glacier Blue",
        hex: "#4d575b",
        image: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797663456/tide-blue_1.avif",
        // Thumbnail strip images for Glacier Blue
        gallery: [
          { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797663459/tide-blue_2.avif", label: "Side Profile", category: "angle" },
          // { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797432634/trops-pink_3.avif", label: "Back View", category: "angle" },
          // { url: "/images/sofa/blue-room.jpg", label: "Living Room", category: "interior" },
        ],
        // Editorial grid images below for Glacier Blue
        showcaseImages: [
          { url: "/gallery/g9.jpg", caption: "Glacier Blue in open living space" },
          { url: "/gallery/g10.jpg", caption: "Glacier Blue velvet grain" },
        ],
      },
      {
        name: "Boucle - Pearl",
        hex: "#3c4134",
        image: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797663459/tide-green_1.avif",
        // Thumbnail strip images for Pearl
        gallery: [
          { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797663461/tide-green_2.avif", label: "Side Profile", category: "angle" },
          // { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797432637/trops-plum_3.avif", label: "Back View", category: "angle" },
          // { url: "/images/sofa/pearl-room.jpg", label: "Living Room", category: "interior" },
        ],
        // Editorial grid images below for Pearl
        showcaseImages: [
          { url: "/images/sofa/pearl-interior-1.jpg", caption: "Pearl Boucle in sunlit lounge" },
          { url: "/images/sofa/pearl-detail-1.jpg", caption: "Pearl Boucle weave close-up" },
        ],
      },
      // {
      //   name: "Velvet - Deep Emerald",
      //   hex: "#d2c9b7",
      //   image: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797432062/encore-plum_1.avif",
      //   gallery: [
      //     { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797432064/encore-plum_2.avif", label: "Side Profile", category: "angle" },
      //     { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797432064/encore-plum_3.avif", label: "Back View", category: "angle" },
      //     // { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1796999140/onsa-back.avif", label: "Living Room", category: "interior" },
      //   ],
      //   showcaseImages: [
      //     { url: "/images/sofa/emerald-interior-1.jpg", caption: "Deep Emerald studio showcase" },
      //   ],
      // },
    ],

    // Fallback arrays (used if a color variant doesn't have its own images)
    gallery: [],
    showcaseImages: [],
  },
  "ancie": {
    id: "ancie",
    category: "Sofas",
    name: "Ancie",
    type: "Curved 3-Seat Sofa",
    designer: "Sacha Lakic",
    // baseImage: "/Catalogue Images/Sofa Sets/ci6.jpg",

    upholstery: [
      {
        name: "Velvet - Glacier Blue",
        hex: "#c4b3ab",
        image: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797663554/ancie-og_1.avif",
        // Thumbnail strip images for Glacier Blue
        gallery: [
          { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797663555/ancie-og_2.avif", label: "Side Profile", category: "angle" },
          // { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797663148/cobalt-og_4.avif", label: "Side View", category: "angle" },
          { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797663554/ancie-int.avif", label: "Living Room", category: "interior" },
          // { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797663198/avant-int_1.avif", label: "Living Room", category:"interior" },
        ],
        // Editorial grid images below for Glacier Blue
        showcaseImages: [
          { url: "/gallery/g9.jpg", caption: "Glacier Blue in open living space" },
          { url: "/gallery/g10.jpg", caption: "Glacier Blue velvet grain" },
        ],
      }, 
      {
        name: "Boucle - Pearl",
        hex: "#bd948b",
        image: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797663560/ancie-rose_1.avif",
        // Thumbnail strip images for Pearl
        gallery: [
          { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797663561/ancie-rose_2.avif", label: "Side Profile", category: "angle" },
          // { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797432631/trops-green_3.avif", label: "Back View", category: "angle" },
          // { url: "/images/sofa/pearl-room.jpg", label: "Living Room", category: "interior" },
        ],
        // Editorial grid images below for Pearl
        showcaseImages: [
          { url: "/images/sofa/pearl-interior-1.jpg", caption: "Pearl Boucle in sunlit lounge" },
          { url: "/images/sofa/pearl-detail-1.jpg", caption: "Pearl Boucle weave close-up" },
        ],
      },
      {
        name: "Velvet - Deep Emerald",
        hex: "#552f31",
        image: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797663557/ancie-plum_1.avif",
        gallery: [
          { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797663558/ancie-plum_2.avif", label: "Side Profile", category: "angle" },
          // { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797432628/trops-blue_3.avif", label: "Back View", category: "angle" },
          // { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1796999140/onsa-back.avif", label: "Living Room", category: "interior" },
        ],
        showcaseImages: [
          { url: "/images/sofa/emerald-interior-1.jpg", caption: "Deep Emerald studio showcase" },
        ],
      },
      {
        name: "Velvet - Glacier Blue",
        hex: "#485157",
        image: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797663546/ancie-blue_1.avif",
        // Thumbnail strip images for Glacier Blue
        gallery: [
          { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797663547/ancie-blue_2.avif", label: "Side Profile", category: "angle" },
          // { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797432634/trops-pink_3.avif", label: "Back View", category: "angle" },
          // { url: "/images/sofa/blue-room.jpg", label: "Living Room", category: "interior" },
        ],
        // Editorial grid images below for Glacier Blue
        showcaseImages: [
          { url: "/gallery/g9.jpg", caption: "Glacier Blue in open living space" },
          { url: "/gallery/g10.jpg", caption: "Glacier Blue velvet grain" },
        ],
      },
      {
        name: "Boucle - Pearl",
        hex: "#3e4035",
        image: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797663549/ancie-dg_1.avif",
        // Thumbnail strip images for Pearl
        gallery: [
          { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797663551/ancie-dg_2.avif", label: "Side Profile", category: "angle" },
          // { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797432637/trops-plum_3.avif", label: "Back View", category: "angle" },
          // { url: "/images/sofa/pearl-room.jpg", label: "Living Room", category: "interior" },
        ],
        // Editorial grid images below for Pearl
        showcaseImages: [
          { url: "/images/sofa/pearl-interior-1.jpg", caption: "Pearl Boucle in sunlit lounge" },
          { url: "/images/sofa/pearl-detail-1.jpg", caption: "Pearl Boucle weave close-up" },
        ],
      },
      // {
      //   name: "Velvet - Deep Emerald",
      //   hex: "#d2c9b7",
      //   image: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797432062/encore-plum_1.avif",
      //   gallery: [
      //     { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797432064/encore-plum_2.avif", label: "Side Profile", category: "angle" },
      //     { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797432064/encore-plum_3.avif", label: "Back View", category: "angle" },
      //     // { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1796999140/onsa-back.avif", label: "Living Room", category: "interior" },
      //   ],
      //   showcaseImages: [
      //     { url: "/images/sofa/emerald-interior-1.jpg", caption: "Deep Emerald studio showcase" },
      //   ],
      // },
    ],

    // Fallback arrays (used if a color variant doesn't have its own images)
    gallery: [],
    showcaseImages: [],
  },
 "neat": {
    id: "neat",
    category: "Sofas",
    name: "Neat",
    type: "Curved 3-Seat Sofa",
    designer: "Sacha Lakic",
    // baseImage: "/Catalogue Images/Sofa Sets/ci6.jpg",

    upholstery: [
      {
        name: "Velvet - Glacier Blue",
        hex: "#c2c3bf",
        image: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797663599/neat-og_1.avif",
        // Thumbnail strip images for Glacier Blue
        gallery: [
          { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797663602/neat-og_2.avif", label: "Side Profile", category: "angle" },
          // { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797663148/cobalt-og_4.avif", label: "Side View", category: "angle" },
          { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797663598/neat-int.avif", label: "Living Room", category: "interior" },
          // { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797663198/avant-int_1.avif", label: "Living Room", category:"interior" },
        ],
        // Editorial grid images below for Glacier Blue
        showcaseImages: [
          { url: "/gallery/g9.jpg", caption: "Glacier Blue in open living space" },
          { url: "/gallery/g10.jpg", caption: "Glacier Blue velvet grain" },
        ],
      }, 
      {
        name: "Boucle - Pearl",
        hex: "#b68e87",
        image: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797663606/neat-rose_1.avif",
        // Thumbnail strip images for Pearl
        gallery: [
          { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797663609/neat-rose_2.avif", label: "Side Profile", category: "angle" },
          // { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797432631/trops-green_3.avif", label: "Back View", category: "angle" },
          // { url: "/images/sofa/pearl-room.jpg", label: "Living Room", category: "interior" },
        ],
        // Editorial grid images below for Pearl
        showcaseImages: [
          { url: "/images/sofa/pearl-interior-1.jpg", caption: "Pearl Boucle in sunlit lounge" },
          { url: "/images/sofa/pearl-detail-1.jpg", caption: "Pearl Boucle weave close-up" },
        ],
      },
      {
        name: "Velvet - Deep Emerald",
        hex: "#4e2c2d",
        image: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797663603/neat-plum_1.avif",
        gallery: [
          { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797663605/neat-plum_2.avif", label: "Side Profile", category: "angle" },
          // { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797432628/trops-blue_3.avif", label: "Back View", category: "angle" },
          // { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1796999140/onsa-back.avif", label: "Living Room", category: "interior" },
        ],
        showcaseImages: [
          { url: "/images/sofa/emerald-interior-1.jpg", caption: "Deep Emerald studio showcase" },
        ],
      },
      {
        name: "Velvet - Glacier Blue",
        hex: "#4f5a63",
        image: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797663589/neat-blue_1.avif",
        // Thumbnail strip images for Glacier Blue
        gallery: [
          { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797663591/neat-blue_2.avif", label: "Side Profile", category: "angle" },
          // { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797432634/trops-pink_3.avif", label: "Back View", category: "angle" },
          // { url: "/images/sofa/blue-room.jpg", label: "Living Room", category: "interior" },
        ],
        // Editorial grid images below for Glacier Blue
        showcaseImages: [
          { url: "/gallery/g9.jpg", caption: "Glacier Blue in open living space" },
          { url: "/gallery/g10.jpg", caption: "Glacier Blue velvet grain" },
        ],
      },
      {
        name: "Boucle - Pearl",
        hex: "#31342a",
        image: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797663592/neat-green_1.avif",
        // Thumbnail strip images for Pearl
        gallery: [
          { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797663596/neat-green_2.avif", label: "Side Profile", category: "angle" },
          // { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797432637/trops-plum_3.avif", label: "Back View", category: "angle" },
          // { url: "/images/sofa/pearl-room.jpg", label: "Living Room", category: "interior" },
        ],
        // Editorial grid images below for Pearl
        showcaseImages: [
          { url: "/images/sofa/pearl-interior-1.jpg", caption: "Pearl Boucle in sunlit lounge" },
          { url: "/images/sofa/pearl-detail-1.jpg", caption: "Pearl Boucle weave close-up" },
        ],
      },
      // {
      //   name: "Velvet - Deep Emerald",
      //   hex: "#d2c9b7",
      //   image: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797432062/encore-plum_1.avif",
      //   gallery: [
      //     { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797432064/encore-plum_2.avif", label: "Side Profile", category: "angle" },
      //     { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797432064/encore-plum_3.avif", label: "Back View", category: "angle" },
      //     // { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1796999140/onsa-back.avif", label: "Living Room", category: "interior" },
      //   ],
      //   showcaseImages: [
      //     { url: "/images/sofa/emerald-interior-1.jpg", caption: "Deep Emerald studio showcase" },
      //   ],
      // },
    ],

    // Fallback arrays (used if a color variant doesn't have its own images)
    gallery: [],
    showcaseImages: [],
  },
  "grace": {
    id: "grace",
    category: "Sofas",
    name: "Grace",
    type: "Curved 3-Seat Sofa",
    designer: "Sacha Lakic",
    // baseImage: "/Catalogue Images/Sofa Sets/ci6.jpg",

    upholstery: [
      {
        name: "Velvet - Glacier Blue",
        hex: "#202f24",
        image: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797663619/grace-og_1.avif",
        // Thumbnail strip images for Glacier Blue
        gallery: [
          { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797663621/grace-og_2.avif", label: "Side Profile", category: "angle" },
          // { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797663148/cobalt-og_4.avif", label: "Side View", category: "angle" },
          { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797663630/izlxcdz5bhrr5erkrqoy.avif", label: "Living Room", category: "interior" },
          // { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797663198/avant-int_1.avif", label: "Living Room", category:"interior" },
        ],
        // Editorial grid images below for Glacier Blue
        showcaseImages: [
          { url: "/gallery/g9.jpg", caption: "Glacier Blue in open living space" },
          { url: "/gallery/g10.jpg", caption: "Glacier Blue velvet grain" },
        ],
      }, 
      {
        name: "Boucle - Pearl",
        hex: "#292c22",
        image: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797663616/grace-lg_1.avif",
        // Thumbnail strip images for Pearl
        gallery: [
          { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797663619/grace-lg_2.avif", label: "Side Profile", category: "angle" },
          // { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797432631/trops-green_3.avif", label: "Back View", category: "angle" },
          // { url: "/images/sofa/pearl-room.jpg", label: "Living Room", category: "interior" },
        ],
        // Editorial grid images below for Pearl
        showcaseImages: [
          { url: "/images/sofa/pearl-interior-1.jpg", caption: "Pearl Boucle in sunlit lounge" },
          { url: "/images/sofa/pearl-detail-1.jpg", caption: "Pearl Boucle weave close-up" },
        ],
      },
      {
        name: "Velvet - Deep Emerald",
        hex: "#2f3f41",
        image: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797663613/grace-blue_1.avif",
        gallery: [
          { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797663615/grace-blue_2.avif", label: "Side Profile", category: "angle" },
          // { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797432628/trops-blue_3.avif", label: "Back View", category: "angle" },
          // { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1796999140/onsa-back.avif", label: "Living Room", category: "interior" },
        ],
        showcaseImages: [
          { url: "/images/sofa/emerald-interior-1.jpg", caption: "Deep Emerald studio showcase" },
        ],
      },
      {
        name: "Velvet - Glacier Blue",
        hex: "#65433d",
        image: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797663625/grace-rose_1.avif",
        // Thumbnail strip images for Glacier Blue
        gallery: [
          { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797663627/grace-rose_2.avif", label: "Side Profile", category: "angle" },
          // { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797432634/trops-pink_3.avif", label: "Back View", category: "angle" },
          // { url: "/images/sofa/blue-room.jpg", label: "Living Room", category: "interior" },
        ],
        // Editorial grid images below for Glacier Blue
        showcaseImages: [
          { url: "/gallery/g9.jpg", caption: "Glacier Blue in open living space" },
          { url: "/gallery/g10.jpg", caption: "Glacier Blue velvet grain" },
        ],
      },
      {
        name: "Boucle - Pearl",
        hex: "#2d1d1c",
        image: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797663622/grace-plum_1.avif",
        // Thumbnail strip images for Pearl
        gallery: [
          { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797663624/grace-plum_2.avif", label: "Side Profile", category: "angle" },
          // { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797432637/trops-plum_3.avif", label: "Back View", category: "angle" },
          // { url: "/images/sofa/pearl-room.jpg", label: "Living Room", category: "interior" },
        ],
        // Editorial grid images below for Pearl
        showcaseImages: [
          { url: "/images/sofa/pearl-interior-1.jpg", caption: "Pearl Boucle in sunlit lounge" },
          { url: "/images/sofa/pearl-detail-1.jpg", caption: "Pearl Boucle weave close-up" },
        ],
      },
      // {
      //   name: "Velvet - Deep Emerald",
      //   hex: "#d2c9b7",
      //   image: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797432062/encore-plum_1.avif",
      //   gallery: [
      //     { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797432064/encore-plum_2.avif", label: "Side Profile", category: "angle" },
      //     { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797432064/encore-plum_3.avif", label: "Back View", category: "angle" },
      //     // { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1796999140/onsa-back.avif", label: "Living Room", category: "interior" },
      //   ],
      //   showcaseImages: [
      //     { url: "/images/sofa/emerald-interior-1.jpg", caption: "Deep Emerald studio showcase" },
      //   ],
      // },
    ],

    // Fallback arrays (used if a color variant doesn't have its own images)
    gallery: [],
    showcaseImages: [],
  },
  "smoth": {
    id: "smoth",
    category: "Sofas",
    name: "Smoth",
    type: "Curved 3-Seat Sofa",
    designer: "Sacha Lakic",
    // baseImage: "/Catalogue Images/Sofa Sets/ci6.jpg",

    upholstery: [
      {
        name: "Velvet - Glacier Blue",
        hex: "#232b29",
        image: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797663642/smoth-og_1.avif",
        // Thumbnail strip images for Glacier Blue
        gallery: [
          { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797663644/smoth-og_2.avif", label: "Side Profile", category: "angle" },
          // { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797663148/cobalt-og_4.avif", label: "Side View", category: "angle" },
          { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797663642/smoth-int.avif", label: "Living Room", category: "interior" },
          // { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797663198/avant-int_1.avif", label: "Living Room", category:"interior" },
        ],
        // Editorial grid images below for Glacier Blue
        showcaseImages: [
          { url: "/gallery/g9.jpg", caption: "Glacier Blue in open living space" },
          { url: "/gallery/g10.jpg", caption: "Glacier Blue velvet grain" },
        ],
      }, 
      {
        name: "Boucle - Pearl",
        hex: "#4b4c40",
        image: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797663636/smoth-dg_1.avif",
        // Thumbnail strip images for Pearl
        gallery: [
          { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797663639/smoth-dg_2.avif", label: "Side Profile", category: "angle" },
          // { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797432631/trops-green_3.avif", label: "Back View", category: "angle" },
          // { url: "/images/sofa/pearl-room.jpg", label: "Living Room", category: "interior" },
        ],
        // Editorial grid images below for Pearl
        showcaseImages: [
          { url: "/images/sofa/pearl-interior-1.jpg", caption: "Pearl Boucle in sunlit lounge" },
          { url: "/images/sofa/pearl-detail-1.jpg", caption: "Pearl Boucle weave close-up" },
        ],
      },
      {
        name: "Velvet - Deep Emerald",
        hex: "#586971",
        image: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797663632/smoth-blue_1.avif",
        gallery: [
          { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797663635/smoth-blue_2.avif", label: "Side Profile", category: "angle" },
          // { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797432628/trops-blue_3.avif", label: "Back View", category: "angle" },
          // { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1796999140/onsa-back.avif", label: "Living Room", category: "interior" },
        ],
        showcaseImages: [
          { url: "/images/sofa/emerald-interior-1.jpg", caption: "Deep Emerald studio showcase" },
        ],
      },
      {
        name: "Velvet - Glacier Blue",
        hex: "#9d7e79",
        image: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797663648/smoth-rose_1.avif",
        // Thumbnail strip images for Glacier Blue
        gallery: [
          { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797663650/smoth-rose_2.avif", label: "Side Profile", category: "angle" },
          // { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797432634/trops-pink_3.avif", label: "Back View", category: "angle" },
          // { url: "/images/sofa/blue-room.jpg", label: "Living Room", category: "interior" },
        ],
        // Editorial grid images below for Glacier Blue
        showcaseImages: [
          { url: "/gallery/g9.jpg", caption: "Glacier Blue in open living space" },
          { url: "/gallery/g10.jpg", caption: "Glacier Blue velvet grain" },
        ],
      },
      {
        name: "Boucle - Pearl",
        hex: "#4f3232",
        image: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797663645/smoth-plum_1.avif",
        // Thumbnail strip images for Pearl
        gallery: [
          { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797663647/smoth-plum_2.avif", label: "Side Profile", category: "angle" },
          // { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797432637/trops-plum_3.avif", label: "Back View", category: "angle" },
          // { url: "/images/sofa/pearl-room.jpg", label: "Living Room", category: "interior" },
        ],
        // Editorial grid images below for Pearl
        showcaseImages: [
          { url: "/images/sofa/pearl-interior-1.jpg", caption: "Pearl Boucle in sunlit lounge" },
          { url: "/images/sofa/pearl-detail-1.jpg", caption: "Pearl Boucle weave close-up" },
        ],
      },
      // {
      //   name: "Velvet - Deep Emerald",
      //   hex: "#d2c9b7",
      //   image: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797432062/encore-plum_1.avif",
      //   gallery: [
      //     { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797432064/encore-plum_2.avif", label: "Side Profile", category: "angle" },
      //     { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797432064/encore-plum_3.avif", label: "Back View", category: "angle" },
      //     // { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1796999140/onsa-back.avif", label: "Living Room", category: "interior" },
      //   ],
      //   showcaseImages: [
      //     { url: "/images/sofa/emerald-interior-1.jpg", caption: "Deep Emerald studio showcase" },
      //   ],
      // },
    ],

    // Fallback arrays (used if a color variant doesn't have its own images)
    gallery: [],
    showcaseImages: [],
  },
  // "modulo": {
  //   id: "modulo",
  //   category: "Sofas",
  //   name: "Modulo",
  //   type: "Curved 3-Seat Sofa",
  //   designer: "Sacha Lakic",
  //   images: [
  //     "/Secondary/100.jpg",
  //     "/Secondary/101.jpg",
  //     "/Secondary/102.jpg",
  //     "/Secondary/103.jpg"
  //   ],
  //   swatches: [
  //     { name: "Techno 2D - Yellow", hex: "#dcb935" },
  //     { name: "Techno 3D - Cobalt", hex: "#2b4a78" },
  //     { name: "Techno 4D - Graphite", hex: "#525252" }
  //   ],
  //   dimensions: {
  //     metric: "W. 238 x H. 80 x D. 113 cm",
  //     imperial: "93.7\"w x 31.5\"h x 44.5\"d",
  //     list: [
  //       "Width: 238 cm (93.7\")",
  //       "Height: 80 cm (31.5\")",
  //       "Depth: 113 cm (44.5\")"
  //     ]
  //   },
  //   details: "Upholstered in TECHNO 2D, 3D or 4D fabric. Completely hand-made, entirely constructed with bi-density HR polyurethane foam on a solid wood frame. Exceptional comfort and bold design."
  // },
  "matre": {
    id: "matre",
    category: "Sofas",
    name: "Matre",
    type: "Curved 3-Seat Sofa",
    designer: "Sacha Lakic",
    // baseImage: "/Catalogue Images/Sofa Sets/ci6.jpg",

    upholstery: [
      {
        name: "Velvet - Glacier Blue",
        hex: "#d4d2ce",
        image: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797663664/matre-og_1.avif",
        // Thumbnail strip images for Glacier Blue
        gallery: [
          { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797663665/matre-og_2.avif", label: "Side Profile", category: "angle" },
          // { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797663148/cobalt-og_4.avif", label: "Side View", category: "angle" },
          { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797663663/matre-int.avif", label: "Living Room", category: "interior" },
          // { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797663198/avant-int_1.avif", label: "Living Room", category:"interior" },
        ],
        // Editorial grid images below for Glacier Blue
        showcaseImages: [
          { url: "/gallery/g9.jpg", caption: "Glacier Blue in open living space" },
          { url: "/gallery/g10.jpg", caption: "Glacier Blue velvet grain" },
        ],
      }, 
      {
        name: "Boucle - Pearl",
        hex: "#718187",
        image: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797663655/matre-blue_1.avif",
        // Thumbnail strip images for Pearl
        gallery: [
          { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797663656/matre-blue_2.avif", label: "Side Profile", category: "angle" },
          // { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797432631/trops-green_3.avif", label: "Back View", category: "angle" },
          // { url: "/images/sofa/pearl-room.jpg", label: "Living Room", category: "interior" },
        ],
        // Editorial grid images below for Pearl
        showcaseImages: [
          { url: "/images/sofa/pearl-interior-1.jpg", caption: "Pearl Boucle in sunlit lounge" },
          { url: "/images/sofa/pearl-detail-1.jpg", caption: "Pearl Boucle weave close-up" },
        ],
      },
      {
        name: "Velvet - Deep Emerald",
        hex: "#646557",
        image: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797663658/matre-dg_1.avif",
        gallery: [
          { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797663660/matre-dg_2.avif", label: "Side Profile", category: "angle" },
          // { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797432628/trops-blue_3.avif", label: "Back View", category: "angle" },
          // { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1796999140/onsa-back.avif", label: "Living Room", category: "interior" },
        ],
        showcaseImages: [
          { url: "/images/sofa/emerald-interior-1.jpg", caption: "Deep Emerald studio showcase" },
        ],
      },
      {
        name: "Velvet - Glacier Blue",
        hex: "#b68e85",
        image: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797663670/matre-rose_1.avif",
        // Thumbnail strip images for Glacier Blue
        gallery: [
          { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797663671/matre-rose_2.avif", label: "Side Profile", category: "angle" },
          // { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797432634/trops-pink_3.avif", label: "Back View", category: "angle" },
          // { url: "/images/sofa/blue-room.jpg", label: "Living Room", category: "interior" },
        ],
        // Editorial grid images below for Glacier Blue
        showcaseImages: [
          { url: "/gallery/g9.jpg", caption: "Glacier Blue in open living space" },
          { url: "/gallery/g10.jpg", caption: "Glacier Blue velvet grain" },
        ],
      },
      {
        name: "Boucle - Pearl",
        hex: "#774f50",
        image: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797663667/matre-plum_1.avif",
        // Thumbnail strip images for Pearl
        gallery: [
          { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797663668/matre-plum_2.avif", label: "Side Profile", category: "angle" },
          // { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797432637/trops-plum_3.avif", label: "Back View", category: "angle" },
          // { url: "/images/sofa/pearl-room.jpg", label: "Living Room", category: "interior" },
        ],
        // Editorial grid images below for Pearl
        showcaseImages: [
          { url: "/images/sofa/pearl-interior-1.jpg", caption: "Pearl Boucle in sunlit lounge" },
          { url: "/images/sofa/pearl-detail-1.jpg", caption: "Pearl Boucle weave close-up" },
        ],
      },
      // {
      //   name: "Velvet - Deep Emerald",
      //   hex: "#d2c9b7",
      //   image: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797432062/encore-plum_1.avif",
      //   gallery: [
      //     { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797432064/encore-plum_2.avif", label: "Side Profile", category: "angle" },
      //     { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797432064/encore-plum_3.avif", label: "Back View", category: "angle" },
      //     // { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1796999140/onsa-back.avif", label: "Living Room", category: "interior" },
      //   ],
      //   showcaseImages: [
      //     { url: "/images/sofa/emerald-interior-1.jpg", caption: "Deep Emerald studio showcase" },
      //   ],
      // },
    ],

    // Fallback arrays (used if a color variant doesn't have its own images)
    gallery: [],
    showcaseImages: [],
  },
  "finn": {
    id: "finn",
    category: "Sofas",
    name: "Finn",
    type: "Curved 3-Seat Sofa",
    designer: "Sacha Lakic",
    // baseImage: "/Catalogue Images/Sofa Sets/ci6.jpg",

    upholstery: [
      {
        name: "Velvet - Glacier Blue",
        hex: "#b39393",
        image: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797663879/finn-og_1.avif",
        // Thumbnail strip images for Glacier Blue
        gallery: [
          { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797663881/finn-og_2.avif", label: "Side Profile", category: "angle" },
          // { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797663148/cobalt-og_4.avif", label: "Side View", category: "angle" },
          { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797663878/finn-int.avif", label: "Living Room", category: "interior" },
          // { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797663198/avant-int_1.avif", label: "Living Room", category:"interior" },
        ],
        // Editorial grid images below for Glacier Blue
        showcaseImages: [
          { url: "/gallery/g9.jpg", caption: "Glacier Blue in open living space" },
          { url: "/gallery/g10.jpg", caption: "Glacier Blue velvet grain" },
        ],
      }, 
      {
        name: "Boucle - Pearl",
        hex: "#442022",
        image: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797663886/finn-plum_1.avif",
        // Thumbnail strip images for Pearl
        gallery: [
          { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797663888/finn-plum_2.avif", label: "Side Profile", category: "angle" },
          // { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797432631/trops-green_3.avif", label: "Back View", category: "angle" },
          // { url: "/images/sofa/pearl-room.jpg", label: "Living Room", category: "interior" },
        ],
        // Editorial grid images below for Pearl
        showcaseImages: [
          { url: "/images/sofa/pearl-interior-1.jpg", caption: "Pearl Boucle in sunlit lounge" },
          { url: "/images/sofa/pearl-detail-1.jpg", caption: "Pearl Boucle weave close-up" },
        ],
      },
      {
        name: "Velvet - Deep Emerald",
        hex: "#844e35",
        image: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797663884/finn-orange_1.avif",
        gallery: [
          { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797663886/finn-orange_2.avif", label: "Side Profile", category: "angle" },
          // { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797432628/trops-blue_3.avif", label: "Back View", category: "angle" },
          // { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1796999140/onsa-back.avif", label: "Living Room", category: "interior" },
        ],
        showcaseImages: [
          { url: "/images/sofa/emerald-interior-1.jpg", caption: "Deep Emerald studio showcase" },
        ],
      },
      {
        name: "Velvet - Glacier Blue",
        hex: "#525c64",
        image: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797663676/finn-blue_1.avif",
        // Thumbnail strip images for Glacier Blue
        gallery: [
          { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797663678/finn-blue_2.avif", label: "Side Profile", category: "angle" },
          // { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797432634/trops-pink_3.avif", label: "Back View", category: "angle" },
          // { url: "/images/sofa/blue-room.jpg", label: "Living Room", category: "interior" },
        ],
        // Editorial grid images below for Glacier Blue
        showcaseImages: [
          { url: "/gallery/g9.jpg", caption: "Glacier Blue in open living space" },
          { url: "/gallery/g10.jpg", caption: "Glacier Blue velvet grain" },
        ],
      },
      {
        name: "Boucle - Pearl",
        hex: "#3e3c28",
        image: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797663722/finn-green_1.avif",
        // Thumbnail strip images for Pearl
        gallery: [
          { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797663875/finn-green_2.avif", label: "Side Profile", category: "angle" },
          // { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797432637/trops-plum_3.avif", label: "Back View", category: "angle" },
          // { url: "/images/sofa/pearl-room.jpg", label: "Living Room", category: "interior" },
        ],
        // Editorial grid images below for Pearl
        showcaseImages: [
          { url: "/images/sofa/pearl-interior-1.jpg", caption: "Pearl Boucle in sunlit lounge" },
          { url: "/images/sofa/pearl-detail-1.jpg", caption: "Pearl Boucle weave close-up" },
        ],
      },
      // {
      //   name: "Velvet - Deep Emerald",
      //   hex: "#d2c9b7",
      //   image: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797432062/encore-plum_1.avif",
      //   gallery: [
      //     { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797432064/encore-plum_2.avif", label: "Side Profile", category: "angle" },
      //     { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797432064/encore-plum_3.avif", label: "Back View", category: "angle" },
      //     // { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1796999140/onsa-back.avif", label: "Living Room", category: "interior" },
      //   ],
      //   showcaseImages: [
      //     { url: "/images/sofa/emerald-interior-1.jpg", caption: "Deep Emerald studio showcase" },
      //   ],
      // },
    ],

    // Fallback arrays (used if a color variant doesn't have its own images)
    gallery: [],
    showcaseImages: [],
  },



  alpha: {
  id: "alpha",
  category: "Beds",
  name: "Alpha",
  type: "Soft Bed",
  designer: "Sacha Lakic",
  stageAspect: "aspect-[4/3]", // Match your exported frame aspect ratio so hotspots never drift

  // 1. Upholstery (1 grayscale mask per fabric type -> unlimited colors)
  upholsteryMaterials: [
    {
      id: "velvet",
      label: "Velvet",
      finishType: "velvet",
      textureMask: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1798441765/rex.png",
      tintOpacity: 0.85,
      colors: [
        { id: "glacier", name: "Glacier Blue", hex: "#e6b065" },
        { id: "emerald", name: "Deep Emerald", hex: "#a88780" },
        { id: "ochre", name: "Ochre Yellow", hex: "#8f6058" },
        { id: "sage", name: "Sage Green", hex: "#75796a" },
      ],
    },
    {
      id: "boucle",
      label: "Bouclé",
      finishType: "boucle",
      textureMask: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1798440772/pew.png",
      tintOpacity: 0.95,
      colors: [
        { id: "pearl", name: "Pearl", hex: "#e5e3de" },
        { id: "sand", name: "Warm Sand", hex: "#cbbba0" },
        { id: "charcoal", name: "Charcoal", hex: "#3d3d3d" },
      ],
    },
    {
      id: "leather",
      label: "Full-Grain Leather",
      finishType: "leather",
      textureMask: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1798439600/kin.png",
      tintOpacity: 0.82,
      colors: [
        { id: "cognac", name: "Cognac", hex: "#8b4a2b" },
        { id: "espresso", name: "Espresso", hex: "#3b261d" },
      ],
    },
  ],

  // 2. Base / Wood Veneer / Travertine Stone (Direct PNG cutouts look most realistic)
  baseMaterials: [
    {
      id: "veneer",
      label: "Wood Veneer",
      finishType: "veneer",
      colors: [
        { id: "default", name: "default", hex: "#4a3728", image: "/images/vip/base-walnut.png" },
        { id: "walnut", name: "Crown-Cut Walnut", hex: "#a98359", image: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1798206326/crown-front.png" },
        { id: "rosewood", name: "Santos Rosewood & Palisander", hex: "#a98359", image: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1798445248/ven.png" },
        { id: "oak", name: "Smoked Vintage Oak", hex: "#a98359", image: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1798447236/ttt.png" },
        { id: "hardwood", name: "Ultra-Thin Stain-Ready Hardwood", hex: "#a98359", image: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1798448083/woo.png" },
        
      ],
    },
    {
      id: "travertine",
      label: "Travertine Stone",
      finishType: "travertine",
      colors: [
        { id: "ivory-trav", name: "Ivory Travertine", hex: "#d6cab6", image: "/images/vip/base-travertine.png" },
      ],
    },
  ],

  // 3. Metallic Rims / Trim
  rimMaterials: [
    {
      id: "metal",
      label: "Metal Trim",
      finishType: "metal",
      colors: [
        { id: "brass", name: "Brushed Brass", hex: "#b8964e", image: "/images/vip/rim-brass.png" },
        { id: "gunmetal", name: "Black Chrome", hex: "#2d3033", image: "/images/vip/rim-gunmetal.png" },
      ],
    },
  ],

  // 4. Pillows (Toggleable Visible/Hidden)
  pillowMaterials: [
    {
      id: "pillow-velvet",
      label: "Velvet",
      finishType: "velvet",
      textureMask: "/images/vip/studio-pillows-velvet-gray.png",
      colors: [
        { id: "rust", name: "Terracotta Rust", hex: "#9b4731" },
        { id: "sage", name: "Sage", hex: "#7a8a76" },
      ],
    },
  ],

  // 5. Pillow Belts (Toggleable; auto-disables when Pillows are Hidden)
  pillowBeltMaterials: [
    {
      id: "belt-leather",
      label: "Leather Strap",
      finishType: "leather",
      colors: [
        { id: "tan", name: "Saddle Tan", hex: "#8b5a2b", image: "/images/vip/belt-tan.png" },
        { id: "onyx", name: "Onyx Black", hex: "#1c1c1c", image: "/images/vip/belt-black.png" },
      ],
    },
  ],

  // Multi-angle views (front cutouts never bleed onto side/interior shots)
  views: [
    {
      id: "front",
      label: "Front Elevation",
      category: "elevation",
      baseImage: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1798442030/rwa.jpg",
      isDefault: true,
      hotspots: [
        { partId: "upholstery", number: 1, label: "Upholstery", x: 50, y: 50 },
        { partId: "base", number: 2, label: "Veneer Base", x: 50, y: 78 },
      ],
    },
    {
    id: "side",
    label: "Side Profile",
    category: "side",
    baseImage: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1798462300/remove_pillows_from_this_sofa_637aec03.png",
    partOverrides: {
      upholstery: {
        masksByMaterial: {
          velvet: "/cld/<cloud>/image/upload/f_auto/q_auto:best/w_1600,c_limit/furnwalk/vip/side-seat-velvet-gray.png",
          boucle: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1798461457/suu.png",
          leather: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1798460810/peo.png",
        },
        textureMask: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1798460810/peo.png",
      },
      base: {
        optionImages: {
          walnut: "/cld/<cloud>/image/upload/f_auto/q_auto:best/w_1600,c_limit/furnwalk/vip/side-base-walnut.png",
          oak: "/cld/<cloud>/image/upload/f_auto/q_auto:best/w_1600,c_limit/furnwalk/vip/side-base-oak.png",
          rosewood: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1798464664/sas.png",
          default: "/cld/<cloud>/image/upload/f_auto/q_auto:best/w_1600,c_limit/furnwalk/vip/side-base-travertine.png",
          hardwood: "/cld/<cloud>/image/upload/f_auto/q_auto:best/w_1600,c_limit/furnwalk/vip/side-base-travertine.png",
        },
      },
      rims: {
        optionImages: {
          brass: "/cld/<cloud>/image/upload/f_auto/q_auto:best/w_1600,c_limit/furnwalk/vip/side-rim-brass.png",
          gunmetal: "/cld/<cloud>/image/upload/f_auto/q_auto:best/w_1600,c_limit/furnwalk/vip/side-rim-gunmetal.png",
        },
      },
    },
  },
  {
    id: "back",
    label: "Back Profile",
    category: "back",
    baseImage: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1798464922/don_t_change_anything_cb442355.png",
    partOverrides: {
      upholstery: {
        masksByMaterial: {
          velvet: "/cld/<cloud>/image/upload/f_auto/q_auto:best/w_1600,c_limit/furnwalk/vip/side-seat-velvet-gray.png",
          boucle: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1798467030/kng.png",
          leather: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1798466131/dj.png",
        },
        // textureMask: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1798460810/peo.png",
      },
      base: {
        optionImages: {
          walnut: "/cld/<cloud>/image/upload/f_auto/q_auto:best/w_1600,c_limit/furnwalk/vip/side-base-walnut.png",
          oak: "/cld/<cloud>/image/upload/f_auto/q_auto:best/w_1600,c_limit/furnwalk/vip/side-base-oak.png",
          rosewood: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1798465372/ddd.png",
          default: "/cld/<cloud>/image/upload/f_auto/q_auto:best/w_1600,c_limit/furnwalk/vip/side-base-travertine.png",
          hardwood: "/cld/<cloud>/image/upload/f_auto/q_auto:best/w_1600,c_limit/furnwalk/vip/side-base-travertine.png",
        },
      },
      rims: {
        optionImages: {
          brass: "/cld/<cloud>/image/upload/f_auto/q_auto:best/w_1600,c_limit/furnwalk/vip/side-rim-brass.png",
          gunmetal: "/cld/<cloud>/image/upload/f_auto/q_auto:best/w_1600,c_limit/furnwalk/vip/side-rim-gunmetal.png",
        },
      },
    },
  },
    {
      id: "interior",
      label: "Interior Context",
      category: "interior",
      baseImage: "/cld/<cloud>/image/upload/f_auto/q_auto:best/w_1600,c_limit/furnwalk/vip/interior-base.jpg",
      partOverrides: {
        upholstery: {
          textureMask: "/cld/<cloud>/image/upload/f_auto/q_auto:best/w_1600,c_limit/furnwalk/vip/interior-seat-gray.png",
        },
        base: {
          optionImages: {
            walnut: "/cld/<cloud>/image/upload/f_auto/q_auto:best/w_1600,c_limit/furnwalk/vip/interior-base-walnut.png",
            oak: "/cld/<cloud>/image/upload/f_auto/q_auto:best/w_1600,c_limit/furnwalk/vip/interior-base-oak.png",
          },
        },
      },
    },
  ],

  // 1-Click Curated Presets
  presets: [
    {
      id: "milano-warm",
      name: "Milano Warm",
      description: "Pearl Bouclé + Smoked Walnut",
      selections: {
        upholstery: { materialId: "boucle", optionKey: "pearl" },
        base: { materialId: "veneer", optionKey: "walnut" },
        rims: { materialId: "metal", optionKey: "brass" },
        pillows: { materialId: "pillow-velvet", optionKey: "rust" },
      },
      showPillows: true,
      showPillowBelts: true,
    },
    {
      id: "emerald-lounge",
      name: "Emerald Lounge",
      description: "Emerald Velvet + Travertine",
      selections: {
        upholstery: { materialId: "velvet", optionKey: "emerald" },
        base: { materialId: "travertine", optionKey: "ivory-trav" },
        rims: { materialId: "metal", optionKey: "gunmetal" },
      },
      showPillows: false,
    },
  ],

  dimensions: {
    metric: "W. 238 x H. 80 x D. 113 cm",
    imperial: '93.7"w x 31.5"h x 44.5"d',
    list: ["Width: 238 cm (93.7\")", "Height: 80 cm (31.5\")", "Depth: 113 cm (44.5\")"],
  },
  details:
    "Upholstered in TECHNO 2D, 3D or 4D fabric. Completely hand-made, entirely constructed with bi-density HR polyurethane foam on a solid wood frame. Exceptional comfort and bold design.",
},
  "luxe": {
    id: "luxe",
    category: "Beds",
    name: "Luxe",
    type: "Soft Bed",
    designer: "Sacha Lakic",

    upholstery: [
      {
        name: "Velvet - Glacier Blue",
        hex: "#ffffff", 
        image: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797841365/luxe-og_1.avif",
        // Thumbnail strip images for Glacier Blue
        gallery: [
          { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797841366/luxe-og_2.avif", label: "Side Profile", category: "angle" },
          // { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797663148/cobalt-og_4.avif", label: "Side View", category: "angle" },
          { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797843892/Styling_bed_in_interior_setup_8d77a616_2K.avif", label: "Living Room", category: "interior" },
          // { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797663198/avant-int_1.avif", label: "Living Room", category:"interior" },
        ],
        // Editorial grid images below for Glacier Blue
        showcaseImages: [
          { url: "/gallery/g9.jpg", caption: "Glacier Blue in open living space" },
          { url: "/gallery/g10.jpg", caption: "Glacier Blue velvet grain" },
        ],
      }, 
      {
        name: "Boucle - Pearl",
        hex: "#9d6649",
        image: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797841364/luxe-green_1.avif",
        // Thumbnail strip images for Pearl
        gallery: [
          { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797841364/luxe-green_2.avif", label: "Side Profile", category: "angle" },
          // { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797432631/trops-green_3.avif", label: "Back View", category: "angle" },
          // { url: "/images/sofa/pearl-room.jpg", label: "Living Room", category: "interior" },
        ],
        // Editorial grid images below for Pearl
        showcaseImages: [
          { url: "/images/sofa/pearl-interior-1.jpg", caption: "Pearl Boucle in sunlit lounge" },
          { url: "/images/sofa/pearl-detail-1.jpg", caption: "Pearl Boucle weave close-up" },
        ],
      },
      {
        name: "Velvet - Deep Emerald",
        hex: "#645141",
        image: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797841363/luxe_1.avif",
        gallery: [
          { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797841364/luxe_2.avif", label: "Side Profile", category: "angle" },
          // { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797432628/trops-blue_3.avif", label: "Back View", category: "angle" },
          // { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1796999140/onsa-back.avif", label: "Living Room", category: "interior" },
        ],
        showcaseImages: [
          { url: "/images/sofa/emerald-interior-1.jpg", caption: "Deep Emerald studio showcase" },
        ],
      },
      {
        name: "Velvet - Glacier Blue",
        hex: "#af8a7d",
        image: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797841369/luxe-rose_1.avif",
        // Thumbnail strip images for Glacier Blue
        gallery: [
          { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797841370/luxe-rose_2.avif", label: "Side Profile", category: "angle" },
          // { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797432634/trops-pink_3.avif", label: "Back View", category: "angle" },
          // { url: "/images/sofa/blue-room.jpg", label: "Living Room", category: "interior" },
        ],
        // Editorial grid images below for Glacier Blue
        showcaseImages: [
          { url: "/gallery/g9.jpg", caption: "Glacier Blue in open living space" },
          { url: "/gallery/g10.jpg", caption: "Glacier Blue velvet grain" },
        ],
      },
      {
        name: "Boucle - Pearl",
        hex: "#6b4244",
        image: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797841367/luxe-plum_1.avif",
        // Thumbnail strip images for Pearl
        gallery: [
          { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797841367/luxe-plum_2.avif", label: "Side Profile", category: "angle" },
          // { url: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1797432637/trops-plum_3.avif", label: "Back View", category: "angle" },
          // { url: "/images/sofa/pearl-room.jpg", label: "Living Room", category: "interior" },
        ],
        // Editorial grid images below for Pearl
        showcaseImages: [
          { url: "/images/sofa/pearl-interior-1.jpg", caption: "Pearl Boucle in sunlit lounge" },
          { url: "/images/sofa/pearl-detail-1.jpg", caption: "Pearl Boucle weave close-up" },
        ],
      },
    ],

    // Fallback arrays (used if a color variant doesn't have its own images)
    gallery: [],
    showcaseImages: [],
  },
  nod: {
  id: "nod",
  category: "Beds",
  name: "nod",
  type: "Soft Bed",
  designer: "Sacha Lakic",
  stageAspect: "aspect-[4/3]", // Match your exported frame aspect ratio so hotspots never drift

  // 1. Upholstery (1 grayscale mask per fabric type -> unlimited colors)
  upholsteryMaterials: [
    {
      id: "velvet",
      label: "Velvet",
      finishType: "velvet",
      textureMask: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1798441765/rex.png",
      tintOpacity: 0.85,
      colors: [
        { id: "glacier", name: "Glacier Blue", hex: "#e6b065" },
        { id: "emerald", name: "Deep Emerald", hex: "#a88780" },
        { id: "ochre", name: "Ochre Yellow", hex: "#8f6058" },
        { id: "sage", name: "Sage Green", hex: "#75796a" },
      ],
    },
    {
      id: "boucle",
      label: "Bouclé",
      finishType: "boucle",
      textureMask: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1798554095/nod-b.png",
      tintOpacity: 0.75,
      colors: [
        { id: "pearl", name: "Pearl", hex: "#e5e3de" },
        { id: "sand", name: "Warm Sand", hex: "#cbbba0" },
        { id: "charcoal", name: "Charcoal", hex: "#3d3d3d" },
      ],
    },
    {
      id: "leather",
      label: "Full-Grain Leather",
      finishType: "leather",
      textureMask: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1798556504/nod-llll.png",
      tintOpacity: 0.82,
      colors: [
        { id: "cognac", name: "Cognac", hex: "#8b4a2b" },
        { id: "espresso", name: "Espresso", hex: "#3b261d" },
        { id: "ty", name: "Espresso", hex: "#570000" },
        { id: "hr", name: "Espresso", hex: "#00270d" },
      ],
    },
  ],

  // 2. Base / Wood Veneer / Travertine Stone (Direct PNG cutouts look most realistic)
  baseMaterials: [
    {
      id: "veneer",
      label: "Wood Veneer",
      finishType: "veneer",
      colors: [
        // { id: "default", name: "default", hex: "#4a3728", image: "/images/vip/base-walnut.png" },
        // { id: "walnut", name: "Crown-Cut Walnut", hex: "#a98359", image: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1798206326/crown-front.png" },
        // { id: "rosewood", name: "Santos Rosewood & Palisander", hex: "#a98359", image: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1798445248/ven.png" },
        // { id: "oak", name: "Smoked Vintage Oak", hex: "#a98359", image: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1798447236/ttt.png" },
        // { id: "hardwood", name: "Ultra-Thin Stain-Ready Hardwood", hex: "#a98359", image: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1798448083/woo.png" },
        
      ],
    },
    {
      id: "travertine",
      label: "Travertine Stone",
      finishType: "travertine",
      colors: [
        { id: "ivory-trav", name: "Ivory Travertine", hex: "#d6cab6", image: "/images/vip/base-travertine.png" },
      ],
    },
  ],

  // 3. Metallic Rims / Trim
  rimMaterials: [
    {
      id: "metal",
      label: "Metal Trim",
      finishType: "metal",
      colors: [
        { id: "brass", name: "Brushed Brass", hex: "#b8964e", image: "/images/vip/rim-brass.png" },
        { id: "gunmetal", name: "Black Chrome", hex: "#2d3033", image: "/images/vip/rim-gunmetal.png" },
      ],
    },
  ],

  // 4. Pillows (Toggleable Visible/Hidden)
  pillowMaterials: [
    {
      id: "pillow-velvet",
      label: "Velvet",
      finishType: "velvet",
      textureMask: "/images/vip/studio-pillows-velvet-gray.png",
      colors: [
        { id: "rust", name: "Terracotta Rust", hex: "#9b4731" },
        { id: "sage", name: "Sage", hex: "#7a8a76" },
      ],
    },
  ],

  // 5. Pillow Belts (Toggleable; auto-disables when Pillows are Hidden)
  pillowBeltMaterials: [
    {
      id: "belt-leather",
      label: "Leather Strap",
      finishType: "leather",
      colors: [
        { id: "tan", name: "Saddle Tan", hex: "#8b5a2b", image: "/images/vip/belt-tan.png" },
        { id: "onyx", name: "Onyx Black", hex: "#1c1c1c", image: "/images/vip/belt-black.png" },
      ],
    },
  ],

  // Multi-angle views (front cutouts never bleed onto side/interior shots)
  views: [
    {
      id: "front",
      label: "Front Elevation",
      category: "elevation",
      baseImage: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1798555905/nod-ll.png",
      isDefault: true,
      hotspots: [
        { partId: "upholstery", number: 1, label: "Upholstery", x: 50, y: 50 },
        { partId: "base", number: 2, label: "Veneer Base", x: 50, y: 78 },
      ],
    },
    {
    id: "side",
    label: "Side Profile",
    category: "side",
    baseImage: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1798555388/Change_the_background_to_white_ea55e601.png",
    partOverrides: {
      upholstery: {
        masksByMaterial: {
          velvet: "/cld/<cloud>/image/upload/f_auto/q_auto:best/w_1600,c_limit/furnwalk/vip/side-seat-velvet-gray.png",
          boucle: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1798555096/nods-bo.png",
          leather: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1798553457/nods-lt.png",
        },
        textureMask: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1798460810/peo.png",
      },
      base: {
        optionImages: {
          walnut: "/cld/<cloud>/image/upload/f_auto/q_auto:best/w_1600,c_limit/furnwalk/vip/side-base-walnut.png",
          oak: "/cld/<cloud>/image/upload/f_auto/q_auto:best/w_1600,c_limit/furnwalk/vip/side-base-oak.png",
          rosewood: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1798464664/sas.png",
          default: "/cld/<cloud>/image/upload/f_auto/q_auto:best/w_1600,c_limit/furnwalk/vip/side-base-travertine.png",
          hardwood: "/cld/<cloud>/image/upload/f_auto/q_auto:best/w_1600,c_limit/furnwalk/vip/side-base-travertine.png",
        },
      },
      rims: {
        optionImages: {
          brass: "/cld/<cloud>/image/upload/f_auto/q_auto:best/w_1600,c_limit/furnwalk/vip/side-rim-brass.png",
          gunmetal: "/cld/<cloud>/image/upload/f_auto/q_auto:best/w_1600,c_limit/furnwalk/vip/side-rim-gunmetal.png",
        },
      },
    },
  },
  {
    id: "back",
    label: "Back Profile",
    category: "back",
    baseImage: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1798464922/don_t_change_anything_cb442355.png",
    partOverrides: {
      upholstery: {
        masksByMaterial: {
          velvet: "/cld/<cloud>/image/upload/f_auto/q_auto:best/w_1600,c_limit/furnwalk/vip/side-seat-velvet-gray.png",
          boucle: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1798467030/kng.png",
          leather: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1798466131/dj.png",
        },
        // textureMask: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1798460810/peo.png",
      },
      base: {
        optionImages: {
          walnut: "/cld/<cloud>/image/upload/f_auto/q_auto:best/w_1600,c_limit/furnwalk/vip/side-base-walnut.png",
          oak: "/cld/<cloud>/image/upload/f_auto/q_auto:best/w_1600,c_limit/furnwalk/vip/side-base-oak.png",
          rosewood: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1798465372/ddd.png",
          default: "/cld/<cloud>/image/upload/f_auto/q_auto:best/w_1600,c_limit/furnwalk/vip/side-base-travertine.png",
          hardwood: "/cld/<cloud>/image/upload/f_auto/q_auto:best/w_1600,c_limit/furnwalk/vip/side-base-travertine.png",
        },
      },
      rims: {
        optionImages: {
          brass: "/cld/<cloud>/image/upload/f_auto/q_auto:best/w_1600,c_limit/furnwalk/vip/side-rim-brass.png",
          gunmetal: "/cld/<cloud>/image/upload/f_auto/q_auto:best/w_1600,c_limit/furnwalk/vip/side-rim-gunmetal.png",
        },
      },
    },
  },
    {
      id: "interior",
      label: "Interior Context",
      category: "interior",
      baseImage: "/cld/<cloud>/image/upload/f_auto/q_auto:best/w_1600,c_limit/furnwalk/vip/interior-base.jpg",
      partOverrides: {
        upholstery: {
          textureMask: "/cld/<cloud>/image/upload/f_auto/q_auto:best/w_1600,c_limit/furnwalk/vip/interior-seat-gray.png",
        },
        base: {
          optionImages: {
            walnut: "/cld/<cloud>/image/upload/f_auto/q_auto:best/w_1600,c_limit/furnwalk/vip/interior-base-walnut.png",
            oak: "/cld/<cloud>/image/upload/f_auto/q_auto:best/w_1600,c_limit/furnwalk/vip/interior-base-oak.png",
          },
        },
      },
    },
  ],

  // 1-Click Curated Presets
  presets: [
    {
      id: "milano-warm",
      name: "Milano Warm",
      description: "Pearl Bouclé + Smoked Walnut",
      selections: {
        upholstery: { materialId: "boucle", optionKey: "pearl" },
        base: { materialId: "veneer", optionKey: "walnut" },
        rims: { materialId: "metal", optionKey: "brass" },
        pillows: { materialId: "pillow-velvet", optionKey: "rust" },
      },
      showPillows: true,
      showPillowBelts: true,
    },
    {
      id: "emerald-lounge",
      name: "Emerald Lounge",
      description: "Emerald Velvet + Travertine",
      selections: {
        upholstery: { materialId: "velvet", optionKey: "emerald" },
        base: { materialId: "travertine", optionKey: "ivory-trav" },
        rims: { materialId: "metal", optionKey: "gunmetal" },
      },
      showPillows: false,
    },
  ],

  dimensions: {
    metric: "W. 238 x H. 80 x D. 113 cm",
    imperial: '93.7"w x 31.5"h x 44.5"d',
    list: ["Width: 238 cm (93.7\")", "Height: 80 cm (31.5\")", "Depth: 113 cm (44.5\")"],
  },
  details:
    "Upholstered in TECHNO 2D, 3D or 4D fabric. Completely hand-made, entirely constructed with bi-density HR polyurethane foam on a solid wood frame. Exceptional comfort and bold design.",
},
 grizz: {
  id: "grizz",
  category: "Beds",
  name: "Grizz",
  type: "Soft Bed",
  designer: "Sacha Lakic",
  stageAspect: "aspect-[4/3]", // Match your exported frame aspect ratio so hotspots never drift

  // 1. Upholstery (1 grayscale mask per fabric type -> unlimited colors)
  upholsteryMaterials: [
    {
      id: "velvet",
      label: "Velvet",
      finishType: "velvet",
      textureMask: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1798558223/grizz-lt.png",
      tintOpacity: 0.85,
      colors: [
        { id: "glacier", name: "Glacier Blue", hex: "#e6b065" },
        { id: "emerald", name: "Deep Emerald", hex: "#a88780" },
        { id: "ochre", name: "Ochre Yellow", hex: "#8f6058" },
        { id: "sage", name: "Sage Green", hex: "#75796a" },
      ],
    },
    {
      id: "boucle",
      label: "Bouclé",
      finishType: "boucle",
      textureMask: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1798617467/grizz-bo.png",
      tintOpacity: 0.95,
      colors: [
        { id: "pearl", name: "Pearl", hex: "#e5e3de" },
        { id: "sand", name: "Warm Sand", hex: "#cbbba0" },
        { id: "charcoal", name: "Charcoal", hex: "#3d3d3d" },
        { id: "dia", name: "dia", hex: "#51666b" },
      ],
    },
    {
      id: "leather",
      label: "Full-Grain Leather",
      finishType: "leather",
      textureMask: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1798558223/grizz-lt.png",
      tintOpacity: 0.82,
      colors: [
        { id: "cognac", name: "Cognac", hex: "#8b4a2b" },
        { id: "espresso", name: "Espresso", hex: "#dba086" },
        { id: "ty", name: "Espresso", hex: "#d47171" },
        { id: "hr", name: "Espresso", hex: "#203025" },
        { id: "ew", name: "shite", hex: "#f0fff5" },
      ],
    },
  ],

  // 2. Base / Wood Veneer / Travertine Stone (Direct PNG cutouts look most realistic)
  baseMaterials: [
    {
      id: "veneer",
      label: "Wood Veneer",
      finishType: "veneer",
      colors: [
        { id: "default", name: "default", hex: "#4a3728", image: "/images/vip/base-walnut.png" },
        { id: "walnut", name: "Crown-Cut Walnut", hex: "#a98359", image: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1798206326/crown-front.png" },
        { id: "rosewood", name: "Santos Rosewood & Palisander", hex: "#a98359", image: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1798445248/ven.png" },
        { id: "oak", name: "Smoked Vintage Oak", hex: "#a98359", image: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1798447236/ttt.png" },
        { id: "hardwood", name: "Ultra-Thin Stain-Ready Hardwood", hex: "#a98359", image: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1798448083/woo.png" },
        
      ],
    },
    {
      id: "travertine",
      label: "Travertine Stone",
      finishType: "travertine",
      colors: [
        { id: "ivory-trav", name: "Ivory Travertine", hex: "#d6cab6", image: "/images/vip/base-travertine.png" },
      ],
    },
  ],

  // 3. Metallic Rims / Trim
  rimMaterials: [
    {
      id: "metal",
      label: "Metal Trim",
      finishType: "metal",
      colors: [
        { id: "brass", name: "Brushed Brass", hex: "#b8964e", image: "/images/vip/rim-brass.png" },
        { id: "gunmetal", name: "Black Chrome", hex: "#2d3033", image: "/images/vip/rim-gunmetal.png" },
      ],
    },
  ],

  // 4. Pillows (Toggleable Visible/Hidden)
  pillowMaterials: [
    {
      id: "pillow-velvet",
      label: "Velvet",
      finishType: "velvet",
      textureMask: "/images/vip/studio-pillows-velvet-gray.png",
      colors: [
        { id: "rust", name: "Terracotta Rust", hex: "#9b4731" },
        { id: "sage", name: "Sage", hex: "#7a8a76" },
      ],
    },
  ],

  // 5. Pillow Belts (Toggleable; auto-disables when Pillows are Hidden)
  pillowBeltMaterials: [
    {
      id: "belt-leather",
      label: "Leather Strap",
      finishType: "leather",
      colors: [
        { id: "tan", name: "Saddle Tan", hex: "#8b5a2b", image: "/images/vip/belt-tan.png" },
        { id: "onyx", name: "Onyx Black", hex: "#1c1c1c", image: "/images/vip/belt-black.png" },
      ],
    },
  ],

  // Multi-angle views (front cutouts never bleed onto side/interior shots)
  views: [
    {
      id: "front",
      label: "Front Elevation",
      category: "elevation",
      baseImage: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1798558243/Create_png_of_bed_ae8916ee.png",
      isDefault: true,
      hotspots: [
        { partId: "upholstery", number: 1, label: "Upholstery", x: 50, y: 50 },
        { partId: "base", number: 2, label: "Veneer Base", x: 50, y: 78 },
      ],
    },
    {
    id: "side",
    label: "Side Profile",
    category: "side",
    baseImage: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1798613718/Bed_side_angle_view_45511dab.png",
    partOverrides: {
      upholstery: {
        masksByMaterial: {
          velvet: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1798622393/grizzs-vv.png",
          boucle: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1798619588/grizzs-bo.png",
          leather: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1798613595/grizzss-lt.png",
        },
        // textureMask: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1798460810/peo.png",
      },
      base: {
        optionImages: {
          walnut: "/cld/<cloud>/image/upload/f_auto/q_auto:best/w_1600,c_limit/furnwalk/vip/side-base-walnut.png",
          oak: "/cld/<cloud>/image/upload/f_auto/q_auto:best/w_1600,c_limit/furnwalk/vip/side-base-oak.png",
          rosewood: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1798464664/sas.png",
          default: "/cld/<cloud>/image/upload/f_auto/q_auto:best/w_1600,c_limit/furnwalk/vip/side-base-travertine.png",
          hardwood: "/cld/<cloud>/image/upload/f_auto/q_auto:best/w_1600,c_limit/furnwalk/vip/side-base-travertine.png",
        },
      },
      rims: {
        optionImages: {
          brass: "/cld/<cloud>/image/upload/f_auto/q_auto:best/w_1600,c_limit/furnwalk/vip/side-rim-brass.png",
          gunmetal: "/cld/<cloud>/image/upload/f_auto/q_auto:best/w_1600,c_limit/furnwalk/vip/side-rim-gunmetal.png",
        },
      },
    },
  },
  // {
  //   id: "site",
  //   label: "Side Profile",
  //   category: "side",
  //   baseImage: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1798613718/Bed_side_angle_view_45511dab.png",
  //   partOverrides: {
  //     upholstery: {
  //       masksByMaterial: {
  //         velvet: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1798613595/grizzss-lt.png",
  //         boucle: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1798467030/kng.png",
  //         leather: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1798613595/grizzss-lt.png",
  //       },
  //       // textureMask: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1798460810/peo.png",
  //     },
  //     base: {
  //       optionImages: {
  //         walnut: "/cld/<cloud>/image/upload/f_auto/q_auto:best/w_1600,c_limit/furnwalk/vip/side-base-walnut.png",
  //         oak: "/cld/<cloud>/image/upload/f_auto/q_auto:best/w_1600,c_limit/furnwalk/vip/side-base-oak.png",
  //         rosewood: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1798465372/ddd.png",
  //         default: "/cld/<cloud>/image/upload/f_auto/q_auto:best/w_1600,c_limit/furnwalk/vip/side-base-travertine.png",
  //         hardwood: "/cld/<cloud>/image/upload/f_auto/q_auto:best/w_1600,c_limit/furnwalk/vip/side-base-travertine.png",
  //       },
  //     },
  //     rims: {
  //       optionImages: {
  //         brass: "/cld/<cloud>/image/upload/f_auto/q_auto:best/w_1600,c_limit/furnwalk/vip/side-rim-brass.png",
  //         gunmetal: "/cld/<cloud>/image/upload/f_auto/q_auto:best/w_1600,c_limit/furnwalk/vip/side-rim-gunmetal.png",
  //       },
  //     },
  //   },
  // },
    {
      id: "interior",
      label: "Interior Context",
      category: "interior",
      baseImage: "/cld/<cloud>/image/upload/f_auto/q_auto:best/w_1600,c_limit/furnwalk/vip/interior-base.jpg",
      partOverrides: {
        upholstery: {
          textureMask: "/cld/<cloud>/image/upload/f_auto/q_auto:best/w_1600,c_limit/furnwalk/vip/interior-seat-gray.png",
        },
        base: {
          optionImages: {
            walnut: "/cld/<cloud>/image/upload/f_auto/q_auto:best/w_1600,c_limit/furnwalk/vip/interior-base-walnut.png",
            oak: "/cld/<cloud>/image/upload/f_auto/q_auto:best/w_1600,c_limit/furnwalk/vip/interior-base-oak.png",
          },
        },
      },
    },
  ],

  // 1-Click Curated Presets
  presets: [
    {
      id: "milano-warm",
      name: "Milano Warm",
      description: "Pearl Bouclé + Smoked Walnut",
      selections: {
        upholstery: { materialId: "boucle", optionKey: "pearl" },
        base: { materialId: "veneer", optionKey: "walnut" },
        rims: { materialId: "metal", optionKey: "brass" },
        pillows: { materialId: "pillow-velvet", optionKey: "rust" },
      },
      showPillows: true,
      showPillowBelts: true,
    },
    {
      id: "emerald-lounge",
      name: "Emerald Lounge",
      description: "Emerald Velvet + Travertine",
      selections: {
        upholstery: { materialId: "velvet", optionKey: "emerald" },
        base: { materialId: "travertine", optionKey: "ivory-trav" },
        rims: { materialId: "metal", optionKey: "gunmetal" },
      },
      showPillows: false,
    },
  ],

  dimensions: {
    metric: "W. 238 x H. 80 x D. 113 cm",
    imperial: '93.7"w x 31.5"h x 44.5"d',
    list: ["Width: 238 cm (93.7\")", "Height: 80 cm (31.5\")", "Depth: 113 cm (44.5\")"],
  },
  details:
    "Upholstered in TECHNO 2D, 3D or 4D fabric. Completely hand-made, entirely constructed with bi-density HR polyurethane foam on a solid wood frame. Exceptional comfort and bold design.",
},
  mod: {
  id: "mod",
  category: "Beds",
  name: "Mod",
  type: "Soft Bed",
  designer: "Sacha Lakic",
  stageAspect: "aspect-[4/3]", // Match your exported frame aspect ratio so hotspots never drift

  // 1. Upholstery (1 grayscale mask per fabric type -> unlimited colors)
  upholsteryMaterials: [
    {
      id: "velvet",
      label: "Velvet",
      finishType: "velvet",
      textureMask: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1798645093/modvs.png",
      tintOpacity: 0.85,
      colors: [
        { id: "glacier", name: "Glacier Blue", hex: "#e6b065" },
        { id: "emerald", name: "Deep Emerald", hex: "#a88780" },
        { id: "ochre", name: "Ochre Yellow", hex: "#8f6058" },
        { id: "sage", name: "Sage Green", hex: "#75796a" },
      ],
    },
    {
      id: "boucle",
      label: "Bouclé",
      finishType: "boucle",
      textureMask: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1798645093/modb.png",
      tintOpacity: 0.75,
      colors: [
        { id: "pearl", name: "Pearl", hex: "#e5e3de" },
        { id: "sand", name: "Warm Sand", hex: "#cbbba0" },
        { id: "charcoal", name: "Charcoal", hex: "#3d3d3d" },
      ],
    },
    {
      id: "leather",
      label: "Full-Grain Leather",
      finishType: "leather",
      textureMask: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1798645093/modl.png",
      tintOpacity: 0.82,
      colors: [
        { id: "cognac", name: "Cognac", hex: "#8b4a2b" },
        { id: "espresso", name: "Espresso", hex: "#3b261d" },
        { id: "ty", name: "Espresso", hex: "#570000" },
        { id: "hr", name: "Espresso", hex: "#00270d" },
      ],
    },
  ],

  // 2. Base / Wood Veneer / Travertine Stone (Direct PNG cutouts look most realistic)
  baseMaterials: [
    {
      id: "veneer",
      label: "Wood Veneer",
      finishType: "veneer",
      colors: [
        // { id: "default", name: "default", hex: "#4a3728", image: "/images/vip/base-walnut.png" },
        // { id: "walnut", name: "Crown-Cut Walnut", hex: "#a98359", image: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1798206326/crown-front.png" },
        // { id: "rosewood", name: "Santos Rosewood & Palisander", hex: "#a98359", image: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1798445248/ven.png" },
        // { id: "oak", name: "Smoked Vintage Oak", hex: "#a98359", image: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1798447236/ttt.png" },
        // { id: "hardwood", name: "Ultra-Thin Stain-Ready Hardwood", hex: "#a98359", image: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1798448083/woo.png" },
        
      ],
    },
    {
      id: "travertine",
      label: "Travertine Stone",
      finishType: "travertine",
      colors: [
        { id: "ivory-trav", name: "Ivory Travertine", hex: "#d6cab6", image: "/images/vip/base-travertine.png" },
      ],
    },
  ],

  // 3. Metallic Rims / Trim
  rimMaterials: [
    {
      id: "metal",
      label: "Metal Trim",
      finishType: "metal",
      colors: [
        { id: "brass", name: "Brushed Brass", hex: "#b8964e", image: "/images/vip/rim-brass.png" },
        { id: "gunmetal", name: "Black Chrome", hex: "#2d3033", image: "/images/vip/rim-gunmetal.png" },
      ],
    },
  ],

  // 4. Pillows (Toggleable Visible/Hidden)
  pillowMaterials: [
    {
      id: "pillow-velvet",
      label: "Velvet",
      finishType: "velvet",
      textureMask: "/images/vip/studio-pillows-velvet-gray.png",
      colors: [
        { id: "rust", name: "Terracotta Rust", hex: "#9b4731" },
        { id: "sage", name: "Sage", hex: "#7a8a76" },
      ],
    },
  ],

  // 5. Pillow Belts (Toggleable; auto-disables when Pillows are Hidden)
  pillowBeltMaterials: [
    {
      id: "belt-leather",
      label: "Leather Strap",
      finishType: "leather",
      colors: [
        { id: "tan", name: "Saddle Tan", hex: "#8b5a2b", image: "/images/vip/belt-tan.png" },
        { id: "onyx", name: "Onyx Black", hex: "#1c1c1c", image: "/images/vip/belt-black.png" },
      ],
    },
  ],

  // Multi-angle views (front cutouts never bleed onto side/interior shots)
  views: [
    {
      id: "front",
      label: "Front Elevation",
      category: "elevation",
      baseImage: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1798645436/Create_bed_png_image_dfee83c2.png",
      isDefault: true,
      hotspots: [
        { partId: "upholstery", number: 1, label: "Upholstery", x: 50, y: 50 },
        { partId: "base", number: 2, label: "Veneer Base", x: 50, y: 78 },
      ],
    },
    {
    id: "side",
    label: "Side Profile",
    category: "side",
    baseImage: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1798645438/Create_bed_png_side_angle_111b3d76.png",
    partOverrides: {
      upholstery: {
        masksByMaterial: {
          velvet: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1798645093/modv.png",
          boucle: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1798645093/modbs.png",
          leather: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1798645094/modls.png",
        },
        // textureMask: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1798460810/peo.png",
      },
      base: {
        optionImages: {
          walnut: "/cld/<cloud>/image/upload/f_auto/q_auto:best/w_1600,c_limit/furnwalk/vip/side-base-walnut.png",
          oak: "/cld/<cloud>/image/upload/f_auto/q_auto:best/w_1600,c_limit/furnwalk/vip/side-base-oak.png",
          rosewood: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1798464664/sas.png",
          default: "/cld/<cloud>/image/upload/f_auto/q_auto:best/w_1600,c_limit/furnwalk/vip/side-base-travertine.png",
          hardwood: "/cld/<cloud>/image/upload/f_auto/q_auto:best/w_1600,c_limit/furnwalk/vip/side-base-travertine.png",
        },
      },
      rims: {
        optionImages: {
          brass: "/cld/<cloud>/image/upload/f_auto/q_auto:best/w_1600,c_limit/furnwalk/vip/side-rim-brass.png",
          gunmetal: "/cld/<cloud>/image/upload/f_auto/q_auto:best/w_1600,c_limit/furnwalk/vip/side-rim-gunmetal.png",
        },
      },
    },
  },
  {
    id: "back",
    label: "Back Profile",
    category: "back",
    baseImage: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1798464922/don_t_change_anything_cb442355.png",
    partOverrides: {
      upholstery: {
        masksByMaterial: {
          velvet: "/cld/<cloud>/image/upload/f_auto/q_auto:best/w_1600,c_limit/furnwalk/vip/side-seat-velvet-gray.png",
          boucle: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1798467030/kng.png",
          leather: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1798466131/dj.png",
        },
        // textureMask: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1798460810/peo.png",
      },
      base: {
        optionImages: {
          walnut: "/cld/<cloud>/image/upload/f_auto/q_auto:best/w_1600,c_limit/furnwalk/vip/side-base-walnut.png",
          oak: "/cld/<cloud>/image/upload/f_auto/q_auto:best/w_1600,c_limit/furnwalk/vip/side-base-oak.png",
          rosewood: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1798465372/ddd.png",
          default: "/cld/<cloud>/image/upload/f_auto/q_auto:best/w_1600,c_limit/furnwalk/vip/side-base-travertine.png",
          hardwood: "/cld/<cloud>/image/upload/f_auto/q_auto:best/w_1600,c_limit/furnwalk/vip/side-base-travertine.png",
        },
      },
      rims: {
        optionImages: {
          brass: "/cld/<cloud>/image/upload/f_auto/q_auto:best/w_1600,c_limit/furnwalk/vip/side-rim-brass.png",
          gunmetal: "/cld/<cloud>/image/upload/f_auto/q_auto:best/w_1600,c_limit/furnwalk/vip/side-rim-gunmetal.png",
        },
      },
    },
  },
    {
      id: "interior",
      label: "Interior Context",
      category: "interior",
      baseImage: "/cld/<cloud>/image/upload/f_auto/q_auto:best/w_1600,c_limit/furnwalk/vip/interior-base.jpg",
      partOverrides: {
        upholstery: {
          textureMask: "/cld/<cloud>/image/upload/f_auto/q_auto:best/w_1600,c_limit/furnwalk/vip/interior-seat-gray.png",
        },
        base: {
          optionImages: {
            walnut: "/cld/<cloud>/image/upload/f_auto/q_auto:best/w_1600,c_limit/furnwalk/vip/interior-base-walnut.png",
            oak: "/cld/<cloud>/image/upload/f_auto/q_auto:best/w_1600,c_limit/furnwalk/vip/interior-base-oak.png",
          },
        },
      },
    },
  ],

  // 1-Click Curated Presets
  presets: [
    {
      id: "milano-warm",
      name: "Milano Warm",
      description: "Pearl Bouclé + Smoked Walnut",
      selections: {
        upholstery: { materialId: "boucle", optionKey: "pearl" },
        base: { materialId: "veneer", optionKey: "walnut" },
        rims: { materialId: "metal", optionKey: "brass" },
        pillows: { materialId: "pillow-velvet", optionKey: "rust" },
      },
      showPillows: true,
      showPillowBelts: true,
    },
    {
      id: "emerald-lounge",
      name: "Emerald Lounge",
      description: "Emerald Velvet + Travertine",
      selections: {
        upholstery: { materialId: "velvet", optionKey: "emerald" },
        base: { materialId: "travertine", optionKey: "ivory-trav" },
        rims: { materialId: "metal", optionKey: "gunmetal" },
      },
      showPillows: false,
    },
  ],

  dimensions: {
    metric: "W. 238 x H. 80 x D. 113 cm",
    imperial: '93.7"w x 31.5"h x 44.5"d',
    list: ["Width: 238 cm (93.7\")", "Height: 80 cm (31.5\")", "Depth: 113 cm (44.5\")"],
  },
  details:
    "Upholstered in TECHNO 2D, 3D or 4D fabric. Completely hand-made, entirely constructed with bi-density HR polyurethane foam on a solid wood frame. Exceptional comfort and bold design.",
},
  arctic: {
  id: "arctic",
  category: "Beds",
  name: "Arctic",
  type: "Soft Bed",
  designer: "Sacha Lakic",
  stageAspect: "aspect-[4/3]", // Match your exported frame aspect ratio so hotspots never drift

  // 1. Upholstery (1 grayscale mask per fabric type -> unlimited colors)
  upholsteryMaterials: [
    {
      id: "velvet",
      label: "Velvet",
      finishType: "velvet",
      textureMask: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1798645748/arcticv.png",
      tintOpacity: 0.85,
      colors: [
        { id: "glacier", name: "Glacier Blue", hex: "#e6b065" },
        { id: "emerald", name: "Deep Emerald", hex: "#a88780" },
        { id: "ochre", name: "Ochre Yellow", hex: "#8f6058" },
        { id: "sage", name: "Sage Green", hex: "#75796a" },
      ],
    },
    {
      id: "boucle",
      label: "Bouclé",
      finishType: "boucle",
      textureMask: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1798645751/arcticb.png",
      tintOpacity: 0.75,
      colors: [
        { id: "pearl", name: "Pearl", hex: "#e5e3de" },
        { id: "sand", name: "Warm Sand", hex: "#cbbba0" },
        { id: "charcoal", name: "Charcoal", hex: "#3d3d3d" },
      ],
    },
    {
      id: "leather",
      label: "Full-Grain Leather",
      finishType: "leather",
      textureMask: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1798645747/arcticl.png",
      tintOpacity: 0.82,
      colors: [
        { id: "cognac", name: "Cognac", hex: "#8b4a2b" },
        { id: "espresso", name: "Espresso", hex: "#3b261d" },
        { id: "ty", name: "Espresso", hex: "#570000" },
        { id: "hr", name: "Espresso", hex: "#00270d" },
      ],
    },
  ],

  // 2. Base / Wood Veneer / Travertine Stone (Direct PNG cutouts look most realistic)
  baseMaterials: [
    {
      id: "veneer",
      label: "Wood Veneer",
      finishType: "veneer",
      colors: [
        // { id: "default", name: "default", hex: "#4a3728", image: "/images/vip/base-walnut.png" },
        // { id: "walnut", name: "Crown-Cut Walnut", hex: "#a98359", image: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1798206326/crown-front.png" },
        // { id: "rosewood", name: "Santos Rosewood & Palisander", hex: "#a98359", image: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1798445248/ven.png" },
        // { id: "oak", name: "Smoked Vintage Oak", hex: "#a98359", image: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1798447236/ttt.png" },
        // { id: "hardwood", name: "Ultra-Thin Stain-Ready Hardwood", hex: "#a98359", image: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1798448083/woo.png" },
        
      ],
    },
    {
      id: "travertine",
      label: "Travertine Stone",
      finishType: "travertine",
      colors: [
        { id: "ivory-trav", name: "Ivory Travertine", hex: "#d6cab6", image: "/images/vip/base-travertine.png" },
      ],
    },
  ],

  // 3. Metallic Rims / Trim
  rimMaterials: [
    {
      id: "metal",
      label: "Metal Trim",
      finishType: "metal",
      colors: [
        { id: "brass", name: "Brushed Brass", hex: "#b8964e", image: "/images/vip/rim-brass.png" },
        { id: "gunmetal", name: "Black Chrome", hex: "#2d3033", image: "/images/vip/rim-gunmetal.png" },
      ],
    },
  ],

  // 4. Pillows (Toggleable Visible/Hidden)
  pillowMaterials: [
    {
      id: "pillow-velvet",
      label: "Velvet",
      finishType: "velvet",
      textureMask: "/images/vip/studio-pillows-velvet-gray.png",
      colors: [
        { id: "rust", name: "Terracotta Rust", hex: "#9b4731" },
        { id: "sage", name: "Sage", hex: "#7a8a76" },
      ],
    },
  ],

  // 5. Pillow Belts (Toggleable; auto-disables when Pillows are Hidden)
  pillowBeltMaterials: [
    {
      id: "belt-leather",
      label: "Leather Strap",
      finishType: "leather",
      colors: [
        { id: "tan", name: "Saddle Tan", hex: "#8b5a2b", image: "/images/vip/belt-tan.png" },
        { id: "onyx", name: "Onyx Black", hex: "#1c1c1c", image: "/images/vip/belt-black.png" },
      ],
    },
  ],

  // Multi-angle views (front cutouts never bleed onto side/interior shots)
  views: [
    {
      id: "front",
      label: "Front Elevation",
      category: "elevation",
      baseImage: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1798645800/Bed_front_view_PNG_51e243e4.png",
      isDefault: true,
      hotspots: [
        { partId: "upholstery", number: 1, label: "Upholstery", x: 50, y: 50 },
        { partId: "base", number: 2, label: "Veneer Base", x: 50, y: 78 },
      ],
    },
    {
    id: "side",
    label: "Side Profile",
    category: "side",
    baseImage: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1798645805/Create_bed_PNG_for_website_4f12d628.png",
    partOverrides: {
      upholstery: {
        masksByMaterial: {
          velvet: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1798645748/arcticsv.png",
          boucle: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1798645747/arcticsb.png",
          leather: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1798645747/arcticsl.png",
        },
        // textureMask: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1798460810/peo.png",
      },
      base: {
        optionImages: {
          walnut: "/cld/<cloud>/image/upload/f_auto/q_auto:best/w_1600,c_limit/furnwalk/vip/side-base-walnut.png",
          oak: "/cld/<cloud>/image/upload/f_auto/q_auto:best/w_1600,c_limit/furnwalk/vip/side-base-oak.png",
          rosewood: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1798464664/sas.png",
          default: "/cld/<cloud>/image/upload/f_auto/q_auto:best/w_1600,c_limit/furnwalk/vip/side-base-travertine.png",
          hardwood: "/cld/<cloud>/image/upload/f_auto/q_auto:best/w_1600,c_limit/furnwalk/vip/side-base-travertine.png",
        },
      },
      rims: {
        optionImages: {
          brass: "/cld/<cloud>/image/upload/f_auto/q_auto:best/w_1600,c_limit/furnwalk/vip/side-rim-brass.png",
          gunmetal: "/cld/<cloud>/image/upload/f_auto/q_auto:best/w_1600,c_limit/furnwalk/vip/side-rim-gunmetal.png",
        },
      },
    },
  },
  {
    id: "back",
    label: "Back Profile",
    category: "back",
    baseImage: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1798464922/don_t_change_anything_cb442355.png",
    partOverrides: {
      upholstery: {
        masksByMaterial: {
          velvet: "/cld/<cloud>/image/upload/f_auto/q_auto:best/w_1600,c_limit/furnwalk/vip/side-seat-velvet-gray.png",
          boucle: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1798467030/kng.png",
          leather: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1798466131/dj.png",
        },
        // textureMask: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1798460810/peo.png",
      },
      base: {
        optionImages: {
          walnut: "/cld/<cloud>/image/upload/f_auto/q_auto:best/w_1600,c_limit/furnwalk/vip/side-base-walnut.png",
          oak: "/cld/<cloud>/image/upload/f_auto/q_auto:best/w_1600,c_limit/furnwalk/vip/side-base-oak.png",
          rosewood: "https://res.cloudinary.com/ltzf6tj4/image/upload/v1798465372/ddd.png",
          default: "/cld/<cloud>/image/upload/f_auto/q_auto:best/w_1600,c_limit/furnwalk/vip/side-base-travertine.png",
          hardwood: "/cld/<cloud>/image/upload/f_auto/q_auto:best/w_1600,c_limit/furnwalk/vip/side-base-travertine.png",
        },
      },
      rims: {
        optionImages: {
          brass: "/cld/<cloud>/image/upload/f_auto/q_auto:best/w_1600,c_limit/furnwalk/vip/side-rim-brass.png",
          gunmetal: "/cld/<cloud>/image/upload/f_auto/q_auto:best/w_1600,c_limit/furnwalk/vip/side-rim-gunmetal.png",
        },
      },
    },
  },
    {
      id: "interior",
      label: "Interior Context",
      category: "interior",
      baseImage: "/cld/<cloud>/image/upload/f_auto/q_auto:best/w_1600,c_limit/furnwalk/vip/interior-base.jpg",
      partOverrides: {
        upholstery: {
          textureMask: "/cld/<cloud>/image/upload/f_auto/q_auto:best/w_1600,c_limit/furnwalk/vip/interior-seat-gray.png",
        },
        base: {
          optionImages: {
            walnut: "/cld/<cloud>/image/upload/f_auto/q_auto:best/w_1600,c_limit/furnwalk/vip/interior-base-walnut.png",
            oak: "/cld/<cloud>/image/upload/f_auto/q_auto:best/w_1600,c_limit/furnwalk/vip/interior-base-oak.png",
          },
        },
      },
    },
  ],

  // 1-Click Curated Presets
  presets: [
    {
      id: "milano-warm",
      name: "Milano Warm",
      description: "Pearl Bouclé + Smoked Walnut",
      selections: {
        upholstery: { materialId: "boucle", optionKey: "pearl" },
        base: { materialId: "veneer", optionKey: "walnut" },
        rims: { materialId: "metal", optionKey: "brass" },
        pillows: { materialId: "pillow-velvet", optionKey: "rust" },
      },
      showPillows: true,
      showPillowBelts: true,
    },
    {
      id: "emerald-lounge",
      name: "Emerald Lounge",
      description: "Emerald Velvet + Travertine",
      selections: {
        upholstery: { materialId: "velvet", optionKey: "emerald" },
        base: { materialId: "travertine", optionKey: "ivory-trav" },
        rims: { materialId: "metal", optionKey: "gunmetal" },
      },
      showPillows: false,
    },
  ],

  dimensions: {
    metric: "W. 238 x H. 80 x D. 113 cm",
    imperial: '93.7"w x 31.5"h x 44.5"d',
    list: ["Width: 238 cm (93.7\")", "Height: 80 cm (31.5\")", "Depth: 113 cm (44.5\")"],
  },
  details:
    "Upholstered in TECHNO 2D, 3D or 4D fabric. Completely hand-made, entirely constructed with bi-density HR polyurethane foam on a solid wood frame. Exceptional comfort and bold design.",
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


  "alp": {
    id: "alp",
    category: "Dining Tables",
    name: "Alp",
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