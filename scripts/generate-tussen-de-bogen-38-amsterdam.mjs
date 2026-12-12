// Tussen de Bogen 38 in Amsterdam. RD-assen, lokale meters.
// AHN via PDOK, DSM 0,5 m. Hoogten bewerkt en gecombineerd met BAG-pandgrens. CC BY 4.0, https://creativecommons.org/licenses/by/4.0/.
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012177036",
  origin: [120927.73,488619.0],
  groundHeight: 44.339,
  groundSamplePoints: [[3.043,3.359],[0.424,5.793],[5.661,0.924],[3.758,4.128]],
  groundNapM: 1.349,
  source: "AHN",
  sourceUrl: "https://service.pdok.nl/rws/ahn/wcs/v1_0?SERVICE=WCS&VERSION=1.0.0&REQUEST=GetCapabilities",
  attribution: "AHN via PDOK, DSM 0,5 m. Hoogten bewerkt en gecombineerd met BAG-pandgrens. CC BY 4.0, https://creativecommons.org/licenses/by/4.0/.",
  sourceNote: "Bebouwde ruimte onder het spoorviaduct. Actuele BAG-contour op het PDOK-maaiveld, bovenzijde op de lokale helling van het spoor uit AHN. Het spoor en de bovenleiding zijn buiten het pandmodel gehouden.",
  deck: "rail",
  heightCheck: {"samples":236,"delta":[0.02,0.04,0.06],"roofFraction":1.0,"measured":6.15,"model":6.15},
  courts: 0,
  parts: [
  {
    vertices: [
      [-7.362,2.486,4.8421],
      [3.126,-7.237,4.7693],
      [7.361,-2.499,4.753],
      [7.361,-2.499,-0.55],
      [3.126,-7.237,-0.55],
      [-7.362,2.486,-0.55],
      [-3.114,7.239,4.8258],
      [-3.114,7.239,-0.55],
    ],
    faces: [
      [0,1,2],
      [1,3,2],
      [3,7,2],
      [2,7,6],
      [7,5,6],
      [6,5,0],
      [5,4,0],
      [0,4,1],
      [4,3,1],
      [3,4,5],
      [3,5,7],
      [6,0,2],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[7.361,-2.499],[-3.114,7.239]],
    margin: 0.24,
    bays: 7,
    entrance: 3,
    storeys: [[0.53,4.09,0.72]],
    depth: 0.36,
    arch: 0,
    crown: 4.73,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "tussen-de-bogen-38-amsterdam",
  name: "Tussen de Bogen 38",
  description: "De gevel aan de waterzijde is circa 14,3 m breed met een uitstekende daklijst. Het model heeft 7 vensterassen en 1 bouwlaag aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2021/01/21/TMX7316010203-001973/pano_0000_000224/equirectangular/panorama_4000.jpg"],
});
