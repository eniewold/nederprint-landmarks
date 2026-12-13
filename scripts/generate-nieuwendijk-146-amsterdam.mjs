// Nieuwendijk 146 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012180243",
  origin: [121481.65,487655.3],
  groundHeight: 44.867,
  groundSamplePoints: [[1.184,2.786],[-1.713,3.732],[4.081,1.84],[1.51,3.784]],
  groundNapM: 1.877,
  parts: [
  {
    vertices: [
      [-6.08,0.233,-0.55],
      [-5.029,3.38,-0.55],
      [2.424,0.86,-0.55],
      [2.441,0.938,-0.55],
      [6.559,-0.405,-0.55],
      [4.393,-3.282,-0.55],
      [4.351,-3.25,-0.55],
      [-5.029,3.38,12.123],
      [-6.08,0.233,12.143],
      [2.424,0.86,12.129],
      [4.351,-3.25,12.15],
      [4.393,-3.282,12.151],
      [6.559,-0.405,12.131],
      [2.441,0.938,12.128],
    ],
    faces: [
      [0,1,2],
      [2,3,4],
      [4,5,6],
      [6,0,2],
      [2,4,6],
      [7,1,0],
      [0,8,7],
      [1,7,2],
      [9,2,7],
      [8,0,6],
      [6,10,8],
      [10,6,5],
      [5,11,10],
      [4,12,5],
      [11,5,12],
      [13,3,2],
      [2,9,13],
      [3,13,4],
      [12,4,13],
      [10,11,12],
      [7,8,9],
      [12,13,9],
      [10,9,8],
      [10,12,9],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[4.392,-3.268],[6.559,-0.39]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,3.24,0.72],[4.32,6.1,0.58],[7.0,8.78,0.58],[9.68,11.45,0.58]],
    depth: 0.41,
    arch: 0,
    crown: 12.09,
    sill: true,
    ledge: 3.76,
  },
  {
    line: [[6.559,-0.39],[-5.029,3.395]],
    margin: 0.44,
    bays: 5,
    entrance: -1,
    storeys: [[0.53,3.24,0.584],[4.32,6.1,0.58],[7.0,8.77,0.58],[9.67,11.45,0.58]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "nieuwendijk-146-amsterdam",
  name: "Nieuwendijk 146 (Amsterdam)",
  description: "Nieuwendijk 146 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 1 raamas.",
  references: ["https://t1.data.amsterdam.nl/panorama/2024/kempkes/Job_20250120_0926_Track01_Sphere_00056/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000003873?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
