// Taarifa zisizobadilika kwa lugha (zinafanana SW na EN).
export const company = {
  name: "MORIVA GROUP LIMITED",
  postal: "P.O. Box 16161, Dar es Salaam",
  address: "Raha Street, Mivumoni, Wazo, Tegeta",
  phones: ["+255 752 384 166", "+255 759 159 850"],
  email: "morivagroup@gmail.com",
};

// Njia (paths) za kurasa. Zinafanana kwa lugha zote: /sw/about, /en/about, n.k.
export const routes = {
  home: "",
  about: "/about",
  sectors: "/sectors",
  tesfos: "/tesfos",
  investment: "/investment",
  governance: "/governance",
  contact: "/contact",
} as const;

// Picha ya hero ya Home: lori la usafirishaji (picha ya sekta ya Transport kutoka kwa MORIVA).
// Ukipata picha kubwa zaidi (angalau 1920px upana), iweke public/images/ na ubadilishe hapa.
export const heroImage = "/images/sector-transport.jpg";
