// Tussen de Bogen 44 in Amsterdam. RD-assen, lokale meters.
// AHN via PDOK, DSM 0,5 m. Hoogten bewerkt en gecombineerd met BAG-pandgrens. CC BY 4.0, https://creativecommons.org/licenses/by/4.0/.
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012165107",
  origin: [120896.28,488648.18],
  groundHeight: 44.407,
  groundSamplePoints: [[3.049,3.378],[5.671,0.947],[0.427,5.808],[3.763,4.148]],
  groundNapM: 1.417,
  source: "AHN",
  sourceUrl: "https://service.pdok.nl/rws/ahn/wcs/v1_0?SERVICE=WCS&VERSION=1.0.0&REQUEST=GetCapabilities",
  attribution: "AHN via PDOK, DSM 0,5 m. Hoogten bewerkt en gecombineerd met BAG-pandgrens. CC BY 4.0, https://creativecommons.org/licenses/by/4.0/.",
  sourceNote: "Bebouwde ruimte onder het spoorviaduct. Actuele BAG-contour op het PDOK-maaiveld, bovenzijde op de lokale helling van het spoor uit AHN. Het spoor en de bovenleiding zijn buiten het pandmodel gehouden.",
  deck: "rail",
  heightCheck: {"samples":239,"delta":[0.02,0.04,0.06],"roofFraction":1.0,"measured":6.34,"model":6.34},
  courts: 0,
  parts: [
  {
    vertices: [
      [-7.379,2.476,4.9456],
      [3.11,-7.247,4.9],
      [7.375,-2.474,4.9087],
      [7.375,-2.474,-0.55],
      [3.11,-7.247,-0.55],
      [-7.379,2.476,-0.55],
      [-3.113,7.249,4.9542],
      [-3.113,7.249,-0.55],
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
    line: [[7.375,-2.474],[-3.113,7.249]],
    margin: 0.24,
    bays: 7,
    entrance: 3,
    storeys: [[0.53,4.24,0.72]],
    depth: 0.36,
    arch: 0,
    crown: 4.88,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "tussen-de-bogen-44-amsterdam",
  name: "Tussen de Bogen 44",
  description: "De gevel aan de waterzijde is circa 14,3 m breed met een uitstekende daklijst. Het model heeft 7 vensterassen en 1 bouwlaag aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2021/01/21/TMX7316010203-001973/pano_0000_000228/equirectangular/panorama_4000.jpg"],
});
