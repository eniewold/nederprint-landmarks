// Eerste Anjeliersdwarsstraat 25–37 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012174783",
  origin: [120712.24,487903.66],
  groundHeight: 43.494,
  groundSamplePoints: [[-5.467,-1.088],[-4.266,-4.579],[-6.668,2.403],[-6.46,-1.429]],
  groundNapM: 0.504,
  parts: [
  {
    vertices: [
      [-1.788,-7.618,-0.55],
      [-6.593,6.345,-0.55],
      [0.545,8.727,-0.55],
      [2.737,2.161,-0.55],
      [4.062,2.602,-0.55],
      [6.915,-5.536,-0.55],
      [-0.669,-8.148,-0.55],
      [-0.669,-8.148,11.232],
      [6.915,-5.536,11.208],
      [4.062,2.602,11.202],
      [2.737,2.161,11.206],
      [-1.788,-7.618,11.234],
      [0.545,8.727,11.202],
      [-6.593,6.345,11.224],
    ],
    faces: [
      [3,1,2],
      [3,4,5],
      [3,6,0],
      [1,3,0],
      [6,3,5],
      [8,6,5],
      [6,8,7],
      [4,9,5],
      [8,5,9],
      [3,10,9],
      [9,4,3],
      [7,0,6],
      [0,7,11],
      [2,12,3],
      [10,3,12],
      [1,13,12],
      [12,2,1],
      [13,1,0],
      [0,11,13],
      [10,12,13],
      [8,9,10],
      [11,7,10],
      [10,13,11],
      [8,10,7],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-6.593,6.333],[-1.788,-7.63]],
    margin: 0.44,
    bays: 5,
    entrance: 2,
    storeys: [[0.73,3.71,0.662],[4.42,6.84,0.65],[7.85,10.26,0.65]],
    depth: 0.41,
    arch: 0,
    crown: 11.18,
    sill: false,
    ledge: 4.03,
  },
  {
    line: [[-0.67,-8.159],[6.914,-5.548]],
    margin: 0.44,
    bays: 3,
    entrance: -1,
    storeys: [[0.53,2.61,0.605],[3.8,5.37,0.605],[6.38,7.95,0.605],[8.96,10.53,0.605]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "eerste-anjeliersdwarsstraat-2537-amsterdam",
  name: "Eerste Anjeliersdwarsstraat 25–37 (Amsterdam)",
  description: "Eerste Anjeliersdwarsstraat 25–37 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 5 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_07-31-54_00643/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000002529?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
