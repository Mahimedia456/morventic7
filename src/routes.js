// Preserve links from earlier product and service releases.
const suffixes = {
  "/products/cpus": "/products/cpu",
  "/products/prozessoren": "/products/cpu",
  "/products/business-notebooks": "/products/laptops",
  "/products/notebooks": "/products/laptops",
  "/services/collection": "/services/it-hardware-abholung",
  "/services/abholung": "/services/it-hardware-abholung",
  "/services/erasure": "/services/datenloeschung-loeschzertifikat",
  "/services/datenloeschung": "/services/datenloeschung-loeschzertifikat",
  "/services/datenloeschung-mit-loeschzertifikat": "/services/datenloeschung-loeschzertifikat",
  "/services/export": "/services/it-hardware-export",
  "/abholung": "/services/it-hardware-abholung",
  "/datenloeschung": "/services/datenloeschung-loeschzertifikat",
  "/export": "/services/it-hardware-export"
};
export const aliases = Object.fromEntries(["de","en","zh"].flatMap(lang=>Object.entries(suffixes).map(([from,to])=>["/"+lang+from,"/"+lang+to])));
export const normalizeRoute = path => {
 const clean=path.replace(/\/+$/, "") || "/";
 return clean === "/" ? "/de" : aliases[clean] || clean;
};
