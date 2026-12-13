// Elandsgracht 73 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012170054",
  origin: [120459.1,486933.18],
  groundHeight: 43.424,
  groundSamplePoints: [[-3.822,7.352],[-4.823,6.849],[-2.821,7.856],[-4.293,8.29]],
  groundNapM: 0.434,
  parts: [
  {
    vertices: [
      [5.223,-5.152,-0.55],
      [1.252,-7.231,-0.55],
      [-5.216,5.127,-0.55],
      [-1.242,7.197,-0.55],
      [2.07,0.87,-0.55],
      [-1.901,-1.209,-0.55],
      [2.07,0.87,18.041],
      [-1.242,7.197,16.745],
      [-5.216,5.127,16.758],
      [-1.901,-1.209,18.056],
      [1.252,-7.231,16.568],
      [5.223,-5.152,16.553],
    ],
    faces: [
      [4,0,1],
      [3,5,2],
      [5,3,4],
      [5,4,1],
      [3,7,4],
      [6,4,7],
      [8,2,5],
      [5,9,8],
      [2,8,7],
      [7,3,2],
      [10,5,1],
      [5,10,9],
      [11,1,0],
      [1,11,10],
      [4,6,11],
      [11,0,4],
      [9,6,7],
      [7,8,9],
      [9,10,6],
      [11,6,10],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-1.213,7.153],[-5.217,5.139]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.54,3.02,0.72],[3.8,5.5,0.58],[6.4,8.1,0.58],[9.0,10.7,0.58],[11.65,13.35,0.58],[14.19,15.89,0.58]],
    depth: 0.41,
    arch: 0,
    crown: 16.81,
    sill: true,
    ledge: 3.52,
  },
  {
    line: [[1.251,-7.219],[5.222,-5.141]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,3.65,0.72],[4.73,6.87,0.58],[7.77,9.91,0.58],[10.81,12.95,0.58],[13.85,15.99,0.58]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "elandsgracht-73-amsterdam",
  name: "Elandsgracht 73 (Amsterdam)",
  description: "Elandsgracht 73 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 1 raamas.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-30_05-16-46_00584/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000002818?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
