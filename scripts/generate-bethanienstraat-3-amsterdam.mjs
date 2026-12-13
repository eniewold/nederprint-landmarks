// Bethaniënstraat 3 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012178530",
  origin: [121671.97,487232.69],
  groundHeight: 43.546,
  groundSamplePoints: [[-3.169,-5.964],[-2.491,-6.309],[-3.846,-5.619],[-3.645,-6.9]],
  groundNapM: 0.556,
  parts: [
  {
    vertices: [
      [1.228,5.483,-0.55],
      [3.896,4.023,-0.55],
      [-1.201,-5.451,-0.55],
      [-3.911,-4.071,-0.55],
      [0.528,4.182,-0.55],
      [3.229,2.781,-0.55],
      [-2.409,-4.836,-0.55],
      [1.228,5.483,3.434],
      [0.528,4.182,3.533],
      [1.866,3.397,11.008],
      [1.866,3.397,3.523],
      [0.528,4.182,8.842],
      [1.979,3.331,10.807],
      [1.979,3.331,3.522],
      [3.896,4.023,3.408],
      [-3.911,-4.071,8.563],
      [-2.409,-4.836,10.918],
      [-1.201,-5.451,8.828],
      [3.229,2.781,3.502],
      [3.229,2.781,8.708],
    ],
    faces: [
      [5,4,0],
      [0,1,5],
      [5,2,6],
      [4,6,3],
      [4,5,6],
      [7,0,4],
      [4,8,7],
      [8,11,10],
      [9,10,11],
      [10,9,12],
      [12,13,10],
      [0,7,14],
      [14,1,0],
      [15,3,6],
      [6,16,15],
      [17,6,2],
      [6,17,16],
      [1,14,5],
      [18,5,14],
      [13,12,19],
      [19,18,13],
      [18,19,17],
      [2,5,18],
      [18,17,2],
      [8,4,3],
      [8,15,11],
      [15,8,3],
      [8,10,7],
      [14,7,10],
      [13,18,14],
      [13,14,10],
      [15,9,11],
      [9,15,16],
      [17,19,16],
      [9,16,12],
      [12,16,19],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-3.911,-4.071],[-1.201,-5.451]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,3.42,0.72],[4.5,6.28,0.58],[7.18,8.96,0.58]],
    depth: 0.41,
    arch: 0.35,
    crown: 9.6,
    sill: true,
    ledge: 3.94,
  },
];

await canalBuilding(survey, facades, {
  slug: "bethanienstraat-3-amsterdam",
  name: "Bethaniënstraat 3 (Amsterdam)",
  description: "Bethaniënstraat 3 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://t1.data.amsterdam.nl/panorama/2020/04/21/TMX7316010203-001662/pano_0000_000185/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000002919?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
