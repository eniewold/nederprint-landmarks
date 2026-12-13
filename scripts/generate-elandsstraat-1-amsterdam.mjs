// Elandsstraat 1 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012173894",
  origin: [120608.87,487117.24],
  groundHeight: 43.522,
  groundSamplePoints: [[-1.82,4.196],[-3.777,3.296],[0.138,5.096],[-2.258,5.15]],
  groundNapM: 0.532,
  parts: [
  {
    vertices: [
      [-5.17,1.187,-0.55],
      [2.66,4.785,-0.55],
      [5.173,-1.361,-0.55],
      [-2.797,-4.619,-0.55],
      [3.945,1.644,-0.55],
      [4.426,0.468,-0.55],
      [-3.436,-3.054,-0.55],
      [-3.914,-1.886,-0.55],
      [3.945,1.644,13.163],
      [2.66,4.785,9.106],
      [4.426,0.468,11.709],
      [-5.17,1.187,9.217],
      [-3.914,-1.886,13.184],
      [-3.436,-3.054,11.741],
      [-2.797,-4.619,11.611],
      [5.173,-1.361,11.557],
    ],
    faces: [
      [0,1,4],
      [6,5,2],
      [2,3,6],
      [4,7,0],
      [7,4,5],
      [5,6,7],
      [1,9,4],
      [8,4,9],
      [4,8,10],
      [10,5,4],
      [11,0,7],
      [7,12,11],
      [14,6,3],
      [6,14,13],
      [13,7,6],
      [7,13,12],
      [0,11,9],
      [9,1,0],
      [15,3,2],
      [3,15,14],
      [5,10,15],
      [15,2,5],
      [12,8,9],
      [9,11,12],
      [13,10,8],
      [8,12,13],
      [13,14,15],
      [15,10,13],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[2.659,4.769],[-5.171,1.17]],
    margin: 0.44,
    bays: 4,
    entrance: 0,
    storeys: [[0.53,3.48,0.514],[4.56,6.38,0.514],[7.28,9.1,0.514]],
    depth: 0.41,
    arch: 0.35,
    crown: 9.74,
    sill: true,
    ledge: 4.0,
  },
];

await canalBuilding(survey, facades, {
  slug: "elandsstraat-1-amsterdam",
  name: "Elandsstraat 1 (Amsterdam)",
  description: "Elandsstraat 1 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 4 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2024/kempkes/Job_20241216_0911_Track21_Sphere_00116/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000002819?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
