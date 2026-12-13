// Kerkstraat 383 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012178782",
  origin: [121737.05,486234.21],
  groundHeight: 44.643,
  groundSamplePoints: [[0.876,-2.742],[2.336,-2.301],[-0.584,-3.183],[1.179,-3.747]],
  groundNapM: 1.653,
  parts: [
  {
    vertices: [
      [3.407,-0.567,-0.55],
      [-2.434,-2.33,-0.55],
      [-3.377,0.67,-0.55],
      [2.521,2.258,-0.55],
      [-0.243,-1.669,-0.55],
      [-1.551,1.162,-0.55],
      [2.881,1.109,-0.55],
      [3.155,0.236,-0.55],
      [-1.551,1.162,15.848],
      [-1.551,1.162,13.407],
      [-3.377,0.67,15.84],
      [2.521,2.258,13.279],
      [-1.066,0.114,15.779],
      [-2.434,-2.33,15.646],
      [2.881,1.109,15.792],
      [3.155,0.236,15.735],
      [3.407,-0.567,13.762],
      [-0.243,-1.669,13.868],
      [-0.243,-1.669,15.66],
      [-0.575,-0.95,15.708],
    ],
    faces: [
      [5,4,1],
      [1,2,5],
      [5,3,6],
      [4,7,0],
      [6,4,5],
      [4,6,7],
      [2,10,9],
      [9,5,2],
      [8,9,10],
      [5,9,11],
      [11,3,5],
      [8,12,9],
      [13,2,1],
      [2,13,10],
      [3,11,6],
      [14,6,11],
      [6,14,15],
      [15,7,6],
      [7,15,16],
      [16,0,7],
      [17,1,4],
      [17,18,13],
      [1,17,13],
      [17,19,18],
      [16,4,0],
      [4,16,17],
      [9,12,11],
      [14,11,12],
      [10,13,12],
      [12,8,10],
      [15,14,19],
      [18,19,13],
      [12,19,14],
      [19,12,13],
      [17,16,15],
      [15,19,17],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-2.435,-2.331],[3.407,-0.568]],
    margin: 0.44,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,4.14,0.64],[5.22,7.66,0.58],[8.56,11.01,0.58],[11.91,14.35,0.58]],
    depth: 0.41,
    arch: 0,
    crown: 14.99,
    sill: true,
    ledge: 4.66,
  },
];

await canalBuilding(survey, facades, {
  slug: "kerkstraat-383-amsterdam",
  name: "Kerkstraat 383 (Amsterdam)",
  description: "Kerkstraat 383 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2024/kempkes/Job_20241203_1333_Track09_Sphere_00044/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000003990?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
