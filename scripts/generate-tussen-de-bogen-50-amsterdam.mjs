// Tussen de Bogen 50 in Amsterdam. RD-assen, lokale meters.
// AHN via PDOK, DSM 0,5 m. Hoogten bewerkt en gecombineerd met BAG-pandgrens. CC BY 4.0, https://creativecommons.org/licenses/by/4.0/.
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012177048",
  origin: [120864.81,488677.35],
  groundHeight: 44.439,
  groundSamplePoints: [[3.053,3.377],[0.431,5.808],[5.676,0.946],[3.767,4.147]],
  groundNapM: 1.449,
  source: "AHN",
  sourceUrl: "https://service.pdok.nl/rws/ahn/wcs/v1_0?SERVICE=WCS&VERSION=1.0.0&REQUEST=GetCapabilities",
  attribution: "AHN via PDOK, DSM 0,5 m. Hoogten bewerkt en gecombineerd met BAG-pandgrens. CC BY 4.0, https://creativecommons.org/licenses/by/4.0/.",
  sourceNote: "Bebouwde ruimte onder het spoorviaduct. Actuele BAG-contour op het PDOK-maaiveld, bovenzijde op de lokale helling van het spoor uit AHN. Het spoor en de bovenleiding zijn buiten het pandmodel gehouden.",
  deck: "rail",
  heightCheck: {"samples":236,"delta":[0.03,0.04,0.06],"roofFraction":1.0,"measured":6.44,"model":6.45},
  courts: 0,
  parts: [
  {
    vertices: [
      [-7.376,2.477,5.001],
      [3.114,-7.247,4.9673],
      [7.38,-2.475,4.9987],
      [7.38,-2.475,-0.55],
      [3.114,-7.247,-0.55],
      [-7.376,2.477,-0.55],
      [-3.109,7.249,5.0324],
      [-3.109,7.249,-0.55],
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
    line: [[7.38,-2.475],[-3.109,7.249]],
    margin: 0.24,
    bays: 7,
    entrance: 3,
    storeys: [[0.53,4.32,0.72]],
    depth: 0.36,
    arch: 0,
    crown: 4.96,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "tussen-de-bogen-50-amsterdam",
  name: "Tussen de Bogen 50",
  description: "De gevel aan de waterzijde is circa 14,3 m breed met een uitstekende daklijst. Het model heeft 7 vensterassen en 1 bouwlaag aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2021/01/21/TMX7316010203-001973/pano_0000_000232/equirectangular/panorama_4000.jpg"],
});
