// Tussen de Bogen 62 in Amsterdam. RD-assen, lokale meters.
// AHN via PDOK, DSM 0,5 m. Hoogten bewerkt en gecombineerd met BAG-pandgrens. CC BY 4.0, https://creativecommons.org/licenses/by/4.0/.
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012173126",
  origin: [120809.74,488719.73],
  groundHeight: 44.504,
  groundSamplePoints: [[7.076,8.921],[4.611,10.945],[9.541,6.898],[7.742,9.733]],
  groundNapM: 1.514,
  source: "AHN",
  sourceUrl: "https://service.pdok.nl/rws/ahn/wcs/v1_0?SERVICE=WCS&VERSION=1.0.0&REQUEST=GetCapabilities",
  attribution: "AHN via PDOK, DSM 0,5 m. Hoogten bewerkt en gecombineerd met BAG-pandgrens. CC BY 4.0, https://creativecommons.org/licenses/by/4.0/.",
  sourceNote: "Bebouwde ruimte onder het spoorviaduct. Actuele BAG-contour op het PDOK-maaiveld, bovenzijde op de lokale helling van het spoor uit AHN. Het spoor en de bovenleiding zijn buiten het pandmodel gehouden.",
  deck: "rail",
  heightCheck: {"samples":812,"delta":[0.05,0.09,0.17],"roofFraction":1.0,"measured":6.5,"model":6.52},
  courts: 0,
  parts: [
  {
    vertices: [
      [-11.114,-3.772,5.0021],
      [-1.337,-11.972,4.9986],
      [4.949,-4.017,5.009],
      [4.949,-4.017,-0.55],
      [-1.337,-11.972,-0.55],
      [-11.114,-3.772,-0.55],
      [1.289,11.925,5.0227],
      [1.289,11.925,-0.55],
      [9.644,5.072,5.0198],
      [9.644,5.072,-0.55],
      [11.15,3.831,5.0193],
      [11.15,3.831,-0.55],
    ],
    faces: [
      [0,1,2],
      [1,3,2],
      [3,11,2],
      [2,11,10],
      [11,9,10],
      [10,9,8],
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
      [9,11,3],
      [6,0,2],
      [8,6,2],
      [2,10,8],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[11.15,3.831],[1.289,11.925]],
    margin: 0.24,
    bays: 7,
    entrance: 3,
    storeys: [[0.53,4.34,0.72]],
    depth: 0.36,
    arch: 0,
    crown: 4.98,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "tussen-de-bogen-62-amsterdam",
  name: "Tussen de Bogen 62",
  description: "De gevel aan de waterzijde is circa 12,76 m breed met een uitstekende daklijst. Het model heeft 7 vensterassen en 1 bouwlaag aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_04-36-25_01851/equirectangular/panorama_4000.jpg"],
});
