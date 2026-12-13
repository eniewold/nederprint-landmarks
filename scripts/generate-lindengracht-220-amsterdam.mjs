// Lindengracht 220 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012168661",
  origin: [120652.93,488147.08],
  groundHeight: 43.396,
  groundSamplePoints: [[1.468,-6.375],[2.856,-6.045],[0.079,-6.704],[1.71,-7.396]],
  groundNapM: 0.406,
  parts: [
  {
    vertices: [
      [3.934,-4.392,-0.55],
      [-1.621,-5.709,-0.55],
      [-3.962,4.155,-0.55],
      [-0.083,5.077,-0.55],
      [0.318,6.118,-0.55],
      [1.377,6.37,-0.55],
      [-3.603,2.645,-0.55],
      [1.954,3.943,-0.55],
      [-3.603,2.645,17.025],
      [-1.621,-5.709,16.589],
      [0.318,6.118,11.61],
      [-0.083,5.077,13.607],
      [1.377,6.37,11.592],
      [1.954,3.943,16.98],
      [-3.962,4.155,13.674],
      [3.934,-4.392,16.545],
    ],
    faces: [
      [6,2,3],
      [3,4,5],
      [1,7,0],
      [7,1,6],
      [7,3,5],
      [7,6,3],
      [9,6,1],
      [6,9,8],
      [10,4,3],
      [3,11,10],
      [4,10,12],
      [12,5,4],
      [5,12,7],
      [13,7,12],
      [2,14,11],
      [11,3,2],
      [14,2,6],
      [6,8,14],
      [15,1,0],
      [1,15,9],
      [7,13,15],
      [15,0,7],
      [12,10,11],
      [14,8,11],
      [13,12,11],
      [13,11,8],
      [8,9,13],
      [15,13,9],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-1.621,-5.72],[3.933,-4.402]],
    margin: 0.44,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,3.62,0.611],[4.7,6.83,0.58],[7.73,9.85,0.58],[10.75,12.88,0.58],[13.78,15.9,0.58]],
    depth: 0.41,
    arch: 0,
    crown: 16.54,
    sill: true,
    ledge: 4.14,
  },
  {
    line: [[-0.083,5.067],[-3.962,4.145]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,4.07,0.72],[5.15,7.54,0.58],[8.44,10.82,0.58],[11.72,14.11,0.58]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "lindengracht-220-amsterdam",
  name: "Lindengracht 220 (Amsterdam)",
  description: "Lindengracht 220 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2024/kempkes/Job_20241121_1354_Track01_Sphere_00673/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004184?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
