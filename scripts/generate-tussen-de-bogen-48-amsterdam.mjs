// Tussen de Bogen 48 in Amsterdam. RD-assen, lokale meters.
// AHN via PDOK, DSM 0,5 m. Hoogten bewerkt en gecombineerd met BAG-pandgrens. CC BY 4.0, https://creativecommons.org/licenses/by/4.0/.
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012177049",
  origin: [120875.3,488667.63],
  groundHeight: 44.428,
  groundSamplePoints: [[3.052,3.373],[5.674,0.943],[0.43,5.804],[3.766,4.144]],
  groundNapM: 1.438,
  source: "AHN",
  sourceUrl: "https://service.pdok.nl/rws/ahn/wcs/v1_0?SERVICE=WCS&VERSION=1.0.0&REQUEST=GetCapabilities",
  attribution: "AHN via PDOK, DSM 0,5 m. Hoogten bewerkt en gecombineerd met BAG-pandgrens. CC BY 4.0, https://creativecommons.org/licenses/by/4.0/.",
  sourceNote: "Bebouwde ruimte onder het spoorviaduct. Actuele BAG-contour op het PDOK-maaiveld, bovenzijde op de lokale helling van het spoor uit AHN. Het spoor en de bovenleiding zijn buiten het pandmodel gehouden.",
  deck: "rail",
  heightCheck: {"samples":238,"delta":[0.03,0.05,0.35],"roofFraction":1.0,"measured":6.42,"model":6.42},
  courts: 0,
  parts: [
  {
    vertices: [
      [-7.376,2.473,4.9833],
      [3.112,-7.25,4.9782],
      [7.378,-2.478,4.9873],
      [7.378,-2.478,-0.55],
      [3.112,-7.25,-0.55],
      [-7.376,2.473,-0.55],
      [-3.11,7.245,4.9924],
      [-3.11,7.245,-0.55],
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
    line: [[7.378,-2.478],[-3.11,7.245]],
    margin: 0.24,
    bays: 7,
    entrance: 3,
    storeys: [[0.53,4.31,0.72]],
    depth: 0.36,
    arch: 0,
    crown: 4.95,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "tussen-de-bogen-48-amsterdam",
  name: "Tussen de Bogen 48",
  description: "De gevel aan de waterzijde is circa 14,3 m breed met een uitstekende daklijst. Het model heeft 7 vensterassen en 1 bouwlaag aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2021/01/21/TMX7316010203-001973/pano_0000_000231/equirectangular/panorama_4000.jpg"],
});
