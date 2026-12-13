// Egelantiersstraat 246–252 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012174620",
  origin: [120379.36,487690.13],
  groundHeight: 43.394,
  groundSamplePoints: [[2.161,-6.505],[4.584,-5.69],[-0.262,-7.32],[2.496,-7.5]],
  groundNapM: 0.404,
  parts: [
  {
    vertices: [
      [-3.113,-6.866,-0.55],
      [-6.57,3.583,-0.55],
      [3.118,6.858,-0.55],
      [6.395,-3.044,-0.55],
      [6.254,-3.087,-0.55],
      [6.432,-3.656,-0.55],
      [3.727,5.018,-0.55],
      [-6.048,2.005,-0.55],
      [3.118,6.858,6.56],
      [-6.57,3.583,6.403],
      [-6.048,2.005,6.331],
      [3.727,5.018,11.068],
      [3.727,5.018,6.476],
      [-6.048,2.005,11.063],
      [-3.113,-6.866,11.128],
      [6.432,-3.656,11.131],
      [6.254,-3.087,11.127],
      [6.395,-3.044,11.127],
    ],
    faces: [
      [7,2,6],
      [6,3,4],
      [4,5,0],
      [2,7,1],
      [7,6,4],
      [7,4,0],
      [1,9,2],
      [8,2,9],
      [10,1,7],
      [1,10,9],
      [10,13,12],
      [11,12,13],
      [2,8,12],
      [12,6,2],
      [10,7,0],
      [10,14,13],
      [14,10,0],
      [14,0,5],
      [5,15,14],
      [4,16,5],
      [15,5,16],
      [16,4,3],
      [3,17,16],
      [12,11,17],
      [3,6,12],
      [12,17,3],
      [9,10,8],
      [12,8,10],
      [14,15,16],
      [11,13,16],
      [16,17,11],
      [14,16,13],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-3.116,-6.856],[6.577,-3.595]],
    margin: 0.44,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,2.59,0.698],[3.78,5.33,0.65],[6.34,7.89,0.65],[8.9,10.45,0.65]],
    depth: 0.41,
    arch: 0,
    crown: 11.09,
    sill: false,
    ledge: 3.11,
  },
  {
    line: [[3.115,6.869],[-6.574,3.594]],
    margin: 0.44,
    bays: 3,
    entrance: -1,
    storeys: [[0.53,2.92,0.698],[4.11,5.74,0.65]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "egelantiersstraat-246252-amsterdam",
  name: "Egelantiersstraat 246–252 (Amsterdam)",
  description: "Egelantiersstraat 246–252 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 3 raamassen.",
  references: ["https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000002804?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
