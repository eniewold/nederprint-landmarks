// Tussen de Bogen 30 in Amsterdam. RD-assen, lokale meters.
// AHN via PDOK, DSM 0,5 m. Hoogten bewerkt en gecombineerd met BAG-pandgrens. CC BY 4.0, https://creativecommons.org/licenses/by/4.0/.
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012176816",
  origin: [120970.31,488575.48],
  groundHeight: 44.175,
  groundSamplePoints: [[4.965,5.508],[6.687,3.907],[3.244,7.108],[5.68,6.277]],
  groundNapM: 1.185,
  source: "AHN",
  sourceUrl: "https://service.pdok.nl/rws/ahn/wcs/v1_0?SERVICE=WCS&VERSION=1.0.0&REQUEST=GetCapabilities",
  attribution: "AHN via PDOK, DSM 0,5 m. Hoogten bewerkt en gecombineerd met BAG-pandgrens. CC BY 4.0, https://creativecommons.org/licenses/by/4.0/.",
  sourceNote: "Bebouwde ruimte onder het spoorviaduct. Actuele BAG-contour op het PDOK-maaiveld, bovenzijde op de lokale helling van het spoor uit AHN. Het spoor en de bovenleiding zijn buiten het pandmodel gehouden.",
  deck: "rail",
  heightCheck: {"samples":323,"delta":[0.05,0.11,0.17],"roofFraction":1.0,"measured":5.94,"model":5.97},
  courts: 0,
  parts: [
  {
    vertices: [
      [0.603,7.72,4.7587],
      [-7.49,-1.333,4.839],
      [7.489,1.318,4.74],
      [7.489,1.318,-0.55],
      [-7.49,-1.333,-0.55],
      [0.603,7.72,-0.55],
      [-0.595,-7.725,4.8202],
      [-0.595,-7.725,-0.55],
    ],
    faces: [
      [0,1,2],
      [6,2,1],
      [6,3,2],
      [3,5,2],
      [2,5,0],
      [5,4,0],
      [0,4,1],
      [4,7,1],
      [1,7,6],
      [7,3,6],
      [4,3,7],
      [3,4,5],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[7.489,1.318],[0.603,7.72]],
    margin: 0.24,
    bays: 7,
    entrance: 3,
    storeys: [[0.53,4.07,0.72]],
    depth: 0.36,
    arch: 0,
    crown: 4.71,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "tussen-de-bogen-30-amsterdam",
  name: "Tussen de Bogen 30",
  description: "De gevel aan de waterzijde is circa 9,4 m breed met een uitstekende daklijst. Het model heeft 7 vensterassen en 1 bouwlaag aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2021/01/21/TMX7316010203-001973/pano_0000_000218/equirectangular/panorama_4000.jpg"],
});
