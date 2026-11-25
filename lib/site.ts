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

// Picha ya hero ya Home: Mlima Kilimanjaro kupitia shamba la mahindi (Moshi, Tanzania).
// Picha na Nichika Sakurai, Unsplash (Unsplash License: bure, hata kibiashara).
// https://unsplash.com/photos/WMDSjqVV71c
// Ukiipakua na kuiweka public/images/hero-kilimanjaro.jpg, badilisha hapa kuwa "/images/hero-kilimanjaro.jpg".
export const heroImage =
  "https://images.unsplash.com/photo-1677519910517-5bfee903a814?auto=format&fit=crop&w=2400&q=80";
