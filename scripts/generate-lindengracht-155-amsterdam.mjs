// Lindengracht 155 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012173650",
  origin: [120689.29,488086.16],
  groundHeight: 43.585,
  groundSamplePoints: [[3.929,0.958],[3.699,1.906],[4.16,0.011],[4.95,1.206]],
  groundNapM: 0.595,
  parts: [
  {
    vertices: [
      [3.078,-1.243,-0.55],
      [-2.148,-2.514,-0.55],
      [-3.07,1.277,-0.55],
      [2.158,2.546,-0.55],
      [-0.369,1.932,-0.55],
      [0.613,-1.841,-0.55],
      [2.158,2.546,6.233],
      [-0.369,1.932,10.629],
      [-2.148,-2.514,5.977],
      [0.613,-1.841,10.66],
      [3.078,-1.243,6.371],
      [-3.07,1.277,6.049],
    ],
    faces: [
      [5,3,0],
      [4,1,2],
      [3,5,4],
      [1,4,5],
      [4,7,6],
      [6,3,4],
      [8,1,5],
      [5,9,8],
      [3,6,0],
      [10,0,6],
      [8,2,1],
      [2,8,11],
      [10,5,0],
      [5,10,9],
      [2,11,4],
      [7,4,11],
      [6,7,10],
      [9,10,7],
      [9,11,8],
      [11,9,7],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[3.078,-1.255],[2.157,2.534]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,3.81,0.72],[4.89,6.49,0.58]],
    depth: 0.41,
    arch: 0,
    crown: 7.13,
    sill: true,
    ledge: 4.33,
  },
];

await canalBuilding(survey, facades, {
  slug: "lindengracht-155-amsterdam",
  name: "Lindengracht 155 (Amsterdam)",
  description: "Lindengracht 155 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004184?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
