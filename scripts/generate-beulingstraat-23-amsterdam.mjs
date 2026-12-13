// Beulingstraat 23 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012171678",
  origin: [120949.2,486777.35],
  groundHeight: 43.672,
  groundSamplePoints: [[-2.849,3.132],[-1.531,3.892],[-4.167,2.372],[-3.374,4.042]],
  groundNapM: 0.682,
  parts: [
  {
    vertices: [
      [-3.221,1.344,-0.55],
      [-1.468,2.106,-0.55],
      [-1.335,2.431,-0.55],
      [0.46,3.466,-0.55],
      [4.021,0.529,-0.55],
      [1.003,-3.967,-0.55],
      [-4.811,0.427,-0.55],
      [0.46,3.466,11.028],
      [-1.335,2.431,11.007],
      [-1.468,2.106,11.003],
      [1.003,-3.967,10.959],
      [4.021,0.529,11.022],
      [-3.221,1.344,10.984],
      [-4.811,0.427,10.965],
    ],
    faces: [
      [1,2,3],
      [1,4,5],
      [5,6,0],
      [4,1,3],
      [5,0,1],
      [2,8,3],
      [7,3,8],
      [9,2,1],
      [2,9,8],
      [4,11,10],
      [10,5,4],
      [6,13,0],
      [12,0,13],
      [3,7,11],
      [11,4,3],
      [10,6,5],
      [6,10,13],
      [0,12,1],
      [9,1,12],
      [7,8,9],
      [10,11,9],
      [12,13,10],
      [7,9,11],
      [9,12,10],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[0.461,3.482],[-4.811,0.443]],
    margin: 0.44,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,3.43,0.639],[4.62,6.95,0.639],[7.96,10.3,0.639]],
    depth: 0.41,
    arch: 0,
    crown: 10.94,
    sill: false,
    ledge: 3.95,
  },
];

await canalBuilding(survey, facades, {
  slug: "beulingstraat-23-amsterdam",
  name: "Beulingstraat 23 (Amsterdam)",
  description: "Beulingstraat 23 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2021/09/15/TMX7316010203-002310/pano_0000_001139/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000002923?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
