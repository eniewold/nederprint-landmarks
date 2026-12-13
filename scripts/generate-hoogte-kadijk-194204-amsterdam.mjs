// Hoogte Kadijk 194–204 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012180502",
  origin: [123040.73,486808.2],
  groundHeight: 44.309,
  groundSamplePoints: [[5.963,-3.468],[7.531,-0.763],[4.396,-6.173],[6.872,-3.994]],
  groundNapM: 1.319,
  parts: [
  {
    vertices: [
      [1.657,-8.203,-0.55],
      [-7.956,-2.608,-0.55],
      [-1.636,8.208,-0.55],
      [7.928,2.618,-0.55],
      [-7.956,-2.608,11.557],
      [1.657,-8.203,11.575],
      [7.928,2.618,11.577],
      [-1.636,8.208,11.559],
    ],
    faces: [
      [3,1,2],
      [1,3,0],
      [4,1,0],
      [0,5,4],
      [3,6,5],
      [5,0,3],
      [4,2,1],
      [2,4,7],
      [2,7,3],
      [6,3,7],
      [4,5,6],
      [6,7,4],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[7.93,2.619],[-1.633,8.209]],
    margin: 0.44,
    bays: 4,
    entrance: 2,
    storeys: [[0.53,2.7,0.631],[3.89,5.55,0.631],[6.56,8.21,0.631],[9.22,10.88,0.631]],
    depth: 0.41,
    arch: 0,
    crown: 11.52,
    sill: false,
    ledge: 3.22,
  },
  {
    line: [[1.66,-8.201],[7.93,2.619]],
    margin: 0.44,
    bays: 4,
    entrance: -1,
    storeys: [[0.53,2.7,0.677],[3.89,5.55,0.65],[6.56,8.22,0.65],[9.23,10.89,0.65]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[-7.954,-2.606],[1.66,-8.201]],
    margin: 0.44,
    bays: 4,
    entrance: -1,
    storeys: [[0.53,2.7,0.633],[3.89,5.55,0.633],[6.56,8.21,0.633],[9.22,10.88,0.633]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "hoogte-kadijk-194204-amsterdam",
  name: "Hoogte Kadijk 194–204 (Amsterdam)",
  description: "Hoogte Kadijk 194–204 in Amsterdam. 3 uitgewerkte gevels. De eerste gevel heeft 4 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2024/kempkes/Job_20241210_1246_Track06_Sphere_00052/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000003592?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
