// Tussen de Bogen 52 in Amsterdam. RD-assen, lokale meters.
// AHN via PDOK, DSM 0,5 m. Hoogten bewerkt en gecombineerd met BAG-pandgrens. CC BY 4.0, https://creativecommons.org/licenses/by/4.0/.
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012171446",
  origin: [120854.34,488687.04],
  groundHeight: 44.431,
  groundSamplePoints: [[2.936,3.335],[0.273,5.72],[5.599,0.95],[3.636,4.117]],
  groundNapM: 1.441,
  source: "AHN",
  sourceUrl: "https://service.pdok.nl/rws/ahn/wcs/v1_0?SERVICE=WCS&VERSION=1.0.0&REQUEST=GetCapabilities",
  attribution: "AHN via PDOK, DSM 0,5 m. Hoogten bewerkt en gecombineerd met BAG-pandgrens. CC BY 4.0, https://creativecommons.org/licenses/by/4.0/.",
  sourceNote: "Bebouwde ruimte onder het spoorviaduct. Actuele BAG-contour op het PDOK-maaiveld, bovenzijde op de lokale helling van het spoor uit AHN. Het spoor en de bovenleiding zijn buiten het pandmodel gehouden.",
  deck: "rail",
  heightCheck: {"samples":236,"delta":[0.03,0.04,0.06],"roofFraction":1.0,"measured":6.46,"model":6.47},
  courts: 0,
  parts: [
  {
    vertices: [
      [3.094,-7.213,4.9856],
      [7.361,-2.441,5.0556],
      [0.172,4.222,5.0631],
      [0.172,4.222,-0.55],
      [7.361,-2.441,-0.55],
      [3.094,-7.213,-0.55],
      [-7.394,2.51,4.9966],
      [-7.394,2.51,-0.55],
      [-3.291,7.099,5.0639],
      [-3.291,7.099,-0.55],
    ],
    faces: [
      [0,1,2],
      [1,3,2],
      [3,9,2],
      [2,9,8],
      [9,7,8],
      [8,7,6],
      [7,5,6],
      [6,5,0],
      [5,4,0],
      [0,4,1],
      [4,3,1],
      [3,4,5],
      [3,5,7],
      [3,7,9],
      [6,0,2],
      [8,6,2],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[7.361,-2.441],[-3.291,7.099]],
    margin: 0.24,
    bays: 7,
    entrance: 3,
    storeys: [[0.53,4.37,0.72]],
    depth: 0.36,
    arch: 0,
    crown: 5.01,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "tussen-de-bogen-52-amsterdam",
  name: "Tussen de Bogen 52",
  description: "De gevel aan de waterzijde is circa 14,3 m breed met een uitstekende daklijst. Het model heeft 7 vensterassen en 1 bouwlaag aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2021/01/21/TMX7316010203-001973/pano_0000_000234/equirectangular/panorama_4000.jpg"],
});
