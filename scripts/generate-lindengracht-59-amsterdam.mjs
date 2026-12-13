// Lindengracht 59 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012176370",
  origin: [120882.37,488160.88],
  groundHeight: 43.37,
  groundSamplePoints: [[-1.896,7.606],[-3.277,7.241],[-0.515,7.97],[-2.164,8.621]],
  groundNapM: 0.38,
  parts: [
  {
    vertices: [
      [-4.314,5.581,-0.55],
      [1.21,7.041,-0.55],
      [4.326,-5.604,-0.55],
      [-1.219,-6.97,-0.55],
      [3.67,-2.941,-0.55],
      [-1.999,-3.803,-0.55],
      [1.21,7.041,15.353],
      [-4.314,5.581,15.384],
      [-1.999,-3.803,5.006],
      [-1.999,-3.803,15.409],
      [-1.219,-6.97,5.021],
      [4.326,-5.604,4.957],
      [3.67,-2.941,4.944],
      [3.67,-2.941,15.379],
    ],
    faces: [
      [5,1,4],
      [4,2,3],
      [1,5,0],
      [4,3,5],
      [0,7,6],
      [6,1,0],
      [8,0,5],
      [8,9,7],
      [0,8,7],
      [8,5,3],
      [3,10,8],
      [11,3,2],
      [3,11,10],
      [4,12,2],
      [11,2,12],
      [13,8,12],
      [8,13,9],
      [1,6,12],
      [12,4,1],
      [13,12,6],
      [10,11,12],
      [12,8,10],
      [7,9,6],
      [13,6,9],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[1.21,7.03],[-4.313,5.571]],
    margin: 0.44,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,2.9,0.611],[4.09,5.98,0.611],[6.99,8.88,0.611],[9.89,11.78,0.611],[12.79,14.68,0.611]],
    depth: 0.41,
    arch: 0,
    crown: 15.32,
    sill: false,
    ledge: 3.42,
  },
];

await canalBuilding(survey, facades, {
  slug: "lindengracht-59-amsterdam",
  name: "Lindengracht 59 (Amsterdam)",
  description: "Lindengracht 59 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 2 raamassen.",
  references: ["https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004184?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
