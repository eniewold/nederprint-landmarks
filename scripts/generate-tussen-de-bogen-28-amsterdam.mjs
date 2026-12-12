// Tussen de Bogen 28 in Amsterdam. RD-assen, lokale meters.
// AHN via PDOK, DSM 0,5 m. Hoogten bewerkt en gecombineerd met BAG-pandgrens. CC BY 4.0, https://creativecommons.org/licenses/by/4.0/.
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012176815",
  origin: [120978.85,488567.55],
  groundHeight: 44.135,
  groundSamplePoints: [[4.959,5.504],[2.414,7.87],[7.505,3.137],[5.674,6.273]],
  groundNapM: 1.145,
  source: "AHN",
  sourceUrl: "https://service.pdok.nl/rws/ahn/wcs/v1_0?SERVICE=WCS&VERSION=1.0.0&REQUEST=GetCapabilities",
  attribution: "AHN via PDOK, DSM 0,5 m. Hoogten bewerkt en gecombineerd met BAG-pandgrens. CC BY 4.0, https://creativecommons.org/licenses/by/4.0/.",
  sourceNote: "Bebouwde ruimte onder het spoorviaduct. Actuele BAG-contour op het PDOK-maaiveld, bovenzijde op de lokale helling van het spoor uit AHN. Het spoor en de bovenleiding zijn buiten het pandmodel gehouden.",
  deck: "rail",
  heightCheck: {"samples":511,"delta":[0.06,0.12,0.18],"roofFraction":1.0,"measured":5.92,"model":5.96},
  courts: 0,
  parts: [
  {
    vertices: [
      [-9.135,0.205,4.8533],
      [1.059,-9.249,4.8546],
      [9.131,-0.218,4.7749],
      [9.131,-0.218,-0.55],
      [1.059,-9.249,-0.55],
      [-9.135,0.205,-0.55],
      [-1.051,9.248,4.7734],
      [-1.051,9.248,-0.55],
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
    line: [[9.131,-0.218],[-1.051,9.248]],
    margin: 0.24,
    bays: 7,
    entrance: 3,
    storeys: [[0.53,4.1,0.72]],
    depth: 0.36,
    arch: 0,
    crown: 4.74,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "tussen-de-bogen-28-amsterdam",
  name: "Tussen de Bogen 28",
  description: "De gevel aan de waterzijde is circa 13,9 m breed met een uitstekende daklijst. Het model heeft 7 vensterassen en 1 bouwlaag aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2021/01/21/TMX7316010203-001973/pano_0000_000217/equirectangular/panorama_4000.jpg"],
});
