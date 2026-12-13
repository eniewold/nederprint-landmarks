// Elandsgracht 39 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012170193",
  origin: [120533.31,486972.7],
  groundHeight: 43.384,
  groundSamplePoints: [[-3.637,7.161],[-4.474,6.735],[-2.8,7.588],[-4.113,8.097]],
  groundNapM: 0.394,
  parts: [
  {
    vertices: [
      [1.359,-6.837,-0.55],
      [-4.682,5.064,-0.55],
      [-1.298,6.698,-0.55],
      [4.685,-5.087,-0.55],
      [3.966,-3.672,-0.55],
      [0.35,-4.849,-0.55],
      [4.685,-5.087,6.731],
      [3.966,-3.672,6.716],
      [1.359,-6.837,6.854],
      [0.35,-4.849,6.832],
      [-4.682,5.064,11.502],
      [0.35,-4.849,11.525],
      [3.966,-3.672,11.535],
      [-1.298,6.698,11.511],
    ],
    faces: [
      [4,3,0],
      [5,1,2],
      [5,4,0],
      [4,5,2],
      [4,7,3],
      [6,3,7],
      [6,0,3],
      [0,6,8],
      [9,5,0],
      [0,8,9],
      [9,1,5],
      [9,11,10],
      [1,9,10],
      [12,9,7],
      [9,12,11],
      [2,13,7],
      [7,4,2],
      [12,7,13],
      [1,10,2],
      [13,2,10],
      [8,6,7],
      [7,9,8],
      [11,12,13],
      [13,10,11],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-1.35,6.811],[-4.698,5.106]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,2.68,0.72],[3.87,5.52,0.65],[6.53,8.17,0.65],[9.18,10.83,0.65]],
    depth: 0.41,
    arch: 0,
    crown: 11.47,
    sill: false,
    ledge: 3.2,
  },
  {
    line: [[1.359,-6.825],[4.684,-5.075]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,3.08,0.72],[4.27,6.08,0.65]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "elandsgracht-39-amsterdam",
  name: "Elandsgracht 39 (Amsterdam)",
  description: "Elandsgracht 39 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 1 raamas.",
  references: ["https://t1.data.amsterdam.nl/panorama/2022/04/29/TMX7316010203-002550/pano_0000_000751/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000002818?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
