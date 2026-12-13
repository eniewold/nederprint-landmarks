// Haarlemmerdijk 140 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012176636",
  origin: [120855.89,488538.19],
  groundHeight: 45.332,
  groundSamplePoints: [[-4.598,-4.966],[-5.418,-4.202],[-3.778,-5.73],[-5.314,-5.734]],
  groundNapM: 2.342,
  parts: [
  {
    vertices: [
      [-2.211,-5.343,-0.55],
      [-2.154,-5.281,-0.55],
      [-4.698,-1.779,-0.55],
      [2.048,5.494,-0.55],
      [5.338,2.512,-0.55],
      [-2.039,-5.503,-0.55],
      [-2.039,-5.503,12.712],
      [5.338,2.512,12.505],
      [2.048,5.494,12.659],
      [-4.698,-1.779,12.849],
      [-2.211,-5.343,12.72],
      [-2.154,-5.281,12.719],
    ],
    faces: [
      [4,2,3],
      [1,4,5],
      [5,0,1],
      [2,4,1],
      [4,7,5],
      [6,5,7],
      [3,8,7],
      [7,4,3],
      [8,3,2],
      [2,9,8],
      [6,0,5],
      [0,6,10],
      [11,2,1],
      [2,11,9],
      [11,1,0],
      [0,10,11],
      [8,9,7],
      [6,7,11],
      [11,10,6],
      [11,7,9],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-2.038,-5.507],[5.339,2.508]],
    margin: 0.44,
    bays: 4,
    entrance: 2,
    storeys: [[0.53,2.95,0.624],[4.14,6.05,0.624],[7.06,8.96,0.624],[9.97,11.88,0.624]],
    depth: 0.16,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "haarlemmerdijk-140-amsterdam",
  name: "Haarlemmerdijk 140 (Amsterdam)",
  description: "Haarlemmerdijk 140 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 4 raamassen.",
  references: ["https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000003780?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
