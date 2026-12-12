// Tussen de Bogen 42 in Amsterdam. RD-assen, lokale meters.
// AHN via PDOK, DSM 0,5 m. Hoogten bewerkt en gecombineerd met BAG-pandgrens. CC BY 4.0, https://creativecommons.org/licenses/by/4.0/.
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012177034",
  origin: [120906.77,488638.46],
  groundHeight: 44.385,
  groundSamplePoints: [[3.046,3.372],[5.667,0.94],[0.424,5.804],[3.76,4.141]],
  groundNapM: 1.395,
  source: "AHN",
  sourceUrl: "https://service.pdok.nl/rws/ahn/wcs/v1_0?SERVICE=WCS&VERSION=1.0.0&REQUEST=GetCapabilities",
  attribution: "AHN via PDOK, DSM 0,5 m. Hoogten bewerkt en gecombineerd met BAG-pandgrens. CC BY 4.0, https://creativecommons.org/licenses/by/4.0/.",
  sourceNote: "Bebouwde ruimte onder het spoorviaduct. Actuele BAG-contour op het PDOK-maaiveld, bovenzijde op de lokale helling van het spoor uit AHN. Het spoor en de bovenleiding zijn buiten het pandmodel gehouden.",
  deck: "rail",
  heightCheck: {"samples":237,"delta":[0.02,0.04,0.05],"roofFraction":1.0,"measured":6.28,"model":6.28},
  courts: 0,
  parts: [
  {
    vertices: [
      [3.108,-7.25,4.8513],
      [7.37,-2.482,4.8353],
      [4.395,0.284,4.8577],
      [4.395,0.284,-0.55],
      [7.37,-2.482,-0.55],
      [3.108,-7.25,-0.55],
      [-7.38,2.473,4.9303],
      [-7.38,2.473,-0.55],
      [-3.115,7.246,4.9143],
      [-3.115,7.246,-0.55],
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
    line: [[7.37,-2.482],[-3.115,7.246]],
    margin: 0.24,
    bays: 7,
    entrance: 3,
    storeys: [[0.53,4.17,0.72]],
    depth: 0.36,
    arch: 0,
    crown: 4.81,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "tussen-de-bogen-42-amsterdam",
  name: "Tussen de Bogen 42",
  description: "De gevel aan de waterzijde is circa 14,3 m breed met een uitstekende daklijst. Het model heeft 7 vensterassen en 1 bouwlaag aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2021/01/21/TMX7316010203-001973/pano_0000_000226/equirectangular/panorama_4000.jpg"],
});
