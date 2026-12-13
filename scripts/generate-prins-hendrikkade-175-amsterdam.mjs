// Prins Hendrikkade 175 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012181613",
  origin: [122497.79,487199.11],
  groundHeight: 45.037,
  groundSamplePoints: [[1.68,-2.603],[-0.461,-5.266],[3.82,0.06],[2.498,-3.261]],
  groundNapM: 2.047,
  parts: [
  {
    vertices: [
      [-3.654,-7.098,-0.55],
      [-5.05,-5.974,-0.55],
      [2.01,6.724,-0.55],
      [3.178,6.061,-0.55],
      [2.519,4.898,-0.55],
      [4.91,3.554,-0.55],
      [4.728,3.28,-0.55],
      [-5.05,-5.974,13.414],
      [-3.654,-7.098,11.224],
      [4.728,3.28,11.448],
      [2.01,6.724,16.692],
      [3.178,6.061,15.076],
      [2.519,4.898,14.788],
      [4.91,3.554,11.491],
    ],
    faces: [
      [4,1,2],
      [2,3,4],
      [4,5,6],
      [6,1,4],
      [1,6,0],
      [8,1,0],
      [1,8,7],
      [6,9,8],
      [8,0,6],
      [7,2,1],
      [2,7,10],
      [2,10,11],
      [11,3,2],
      [3,11,12],
      [12,4,3],
      [4,12,13],
      [13,5,4],
      [5,13,9],
      [9,6,5],
      [7,8,9],
      [11,10,12],
      [9,13,12],
      [7,12,10],
      [7,9,12],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[4.909,3.569],[2.519,4.913]],
    margin: 0.42,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,2.89,0.72],[4.08,5.93,0.65],[6.94,8.79,0.65],[9.8,11.65,0.65]],
    depth: 0.41,
    arch: 0,
    crown: 12.29,
    sill: false,
    ledge: 3.41,
  },
  {
    line: [[-3.654,-7.083],[4.909,3.569]],
    margin: 0.44,
    bays: 5,
    entrance: -1,
    storeys: [[0.53,2.79,0.632],[3.98,5.73,0.632],[6.74,8.49,0.632],[9.5,11.25,0.632]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "prins-hendrikkade-175-amsterdam",
  name: "Prins Hendrikkade 175 (Amsterdam)",
  description: "Prins Hendrikkade 175 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 1 raamas.",
  references: ["https://t1.data.amsterdam.nl/panorama/2024/kempkes/Job_20250108_1041_Track15_Sphere_00005/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004577?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
