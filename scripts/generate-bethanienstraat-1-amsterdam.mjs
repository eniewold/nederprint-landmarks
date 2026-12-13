// Bethaniënstraat 1 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012178453",
  origin: [121668.16,487231.81],
  groundHeight: 43.556,
  groundSamplePoints: [[-1.968,-3.538],[-1.351,-3.899],[-2.585,-3.177],[-2.498,-4.445]],
  groundNapM: 0.566,
  parts: [
  {
    vertices: [
      [-0.052,-3.096,-0.55],
      [-2.52,-1.652,-0.55],
      [0.021,3.072,-0.55],
      [2.529,1.701,-0.55],
      [-2.25,-1.809,-0.55],
      [0.643,2.731,-0.55],
      [-0.052,-3.096,7.498],
      [2.529,1.701,7.499],
      [-2.52,-1.652,12.561],
      [-2.25,-1.809,7.545],
      [-2.25,-1.809,12.468],
      [-0.221,2.434,7.55],
      [-0.221,2.434,12.558],
      [0.021,3.072,12.588],
      [0.643,2.731,7.539],
      [0.261,2.297,12.413],
      [0.261,2.297,7.541],
      [0.643,2.731,12.376],
    ],
    faces: [
      [4,1,2],
      [5,3,0],
      [5,4,2],
      [4,5,0],
      [3,7,6],
      [6,0,3],
      [9,1,4],
      [9,10,8],
      [1,9,8],
      [11,12,10],
      [10,9,11],
      [8,2,1],
      [2,8,13],
      [5,14,7],
      [7,3,5],
      [6,4,0],
      [4,6,9],
      [14,17,16],
      [15,16,17],
      [2,13,14],
      [14,5,2],
      [17,14,13],
      [15,11,16],
      [11,15,12],
      [8,10,12],
      [15,17,13],
      [13,8,12],
      [12,15,13],
      [7,14,16],
      [9,6,16],
      [16,11,9],
      [7,16,6],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-2.521,-1.651],[-0.052,-3.095]],
    margin: 0.43,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,4.02,0.72],[5.1,6.83,0.58]],
    depth: 0.41,
    arch: 0.35,
    crown: 7.47,
    sill: true,
    ledge: 4.54,
  },
];

await canalBuilding(survey, facades, {
  slug: "bethanienstraat-1-amsterdam",
  name: "Bethaniënstraat 1 (Amsterdam)",
  description: "Bethaniënstraat 1 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://t1.data.amsterdam.nl/panorama/2020/04/21/TMX7316010203-001662/pano_0000_000185/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000002919?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
