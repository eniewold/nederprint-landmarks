// Tussen de Bogen 54 in Amsterdam. RD-assen, lokale meters.
// AHN via PDOK, DSM 0,5 m. Hoogten bewerkt en gecombineerd met BAG-pandgrens. CC BY 4.0, https://creativecommons.org/licenses/by/4.0/.
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012171355",
  origin: [120845.66,488694.76],
  groundHeight: 44.431,
  groundSamplePoints: [[2.816,3.271],[1.098,4.698],[4.534,1.844],[3.487,4.079]],
  groundNapM: 1.441,
  source: "AHN",
  sourceUrl: "https://service.pdok.nl/rws/ahn/wcs/v1_0?SERVICE=WCS&VERSION=1.0.0&REQUEST=GetCapabilities",
  attribution: "AHN via PDOK, DSM 0,5 m. Hoogten bewerkt en gecombineerd met BAG-pandgrens. CC BY 4.0, https://creativecommons.org/licenses/by/4.0/.",
  sourceNote: "Bebouwde ruimte onder het spoorviaduct. Actuele BAG-contour op het PDOK-maaiveld, bovenzijde op de lokale helling van het spoor uit AHN. Het spoor en de bovenleiding zijn buiten het pandmodel gehouden.",
  deck: "rail",
  heightCheck: {"samples":123,"delta":[0.04,0.06,1.0],"roofFraction":1.0,"measured":6.49,"model":6.5},
  courts: 0,
  parts: [
  {
    vertices: [
      [-2.673,-1.54,5.0261],
      [1.286,-5.21,5.009],
      [5.389,-0.621,5.0768],
      [5.389,-0.621,-0.55],
      [1.286,-5.21,-0.55],
      [-2.673,-1.54,-0.55],
      [0.681,3.29,5.0925],
      [0.681,3.29,-0.55],
      [-1.482,5.086,5.0998],
      [-5.341,0.951,5.0379],
      [-5.341,0.951,-0.55],
      [-1.482,5.086,-0.55],
    ],
    faces: [
      [0,1,2],
      [1,3,2],
      [3,7,2],
      [2,7,6],
      [7,11,6],
      [6,11,8],
      [11,10,8],
      [8,10,9],
      [10,5,9],
      [9,5,0],
      [5,4,0],
      [0,4,1],
      [4,3,1],
      [3,4,5],
      [3,5,7],
      [10,7,5],
      [7,10,11],
      [0,6,9],
      [8,9,6],
      [6,0,2],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[5.389,-0.621],[-1.482,5.086]],
    margin: 0.24,
    bays: 7,
    entrance: 3,
    storeys: [[0.53,4.4,0.72]],
    depth: 0.36,
    arch: 0,
    crown: 5.04,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "tussen-de-bogen-54-amsterdam",
  name: "Tussen de Bogen 54",
  description: "De gevel aan de waterzijde is circa 8,93 m breed met een uitstekende daklijst. Het model heeft 7 vensterassen en 1 bouwlaag aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2021/01/21/TMX7316010203-001973/pano_0000_000235/equirectangular/panorama_4000.jpg"],
});
