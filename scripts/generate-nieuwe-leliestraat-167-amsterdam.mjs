// Nieuwe Leliestraat 167 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012174745",
  origin: [120339.77,487540.21],
  groundHeight: 43.455,
  groundSamplePoints: [[-1.64,4.532],[-2.467,4.233],[-0.812,4.831],[-1.997,5.519]],
  groundNapM: 0.465,
  parts: [
  {
    vertices: [
      [-2.833,2.655,-0.55],
      [0.479,3.851,-0.55],
      [2.835,-2.67,-0.55],
      [-0.476,-3.866,-0.55],
      [1.762,0.3,-0.55],
      [-1.487,-1.07,-0.55],
      [-2.071,0.547,-0.55],
      [1.284,1.622,-0.55],
      [0.479,3.851,9.081],
      [-2.833,2.655,9.183],
      [-2.071,0.547,12.612],
      [-1.487,-1.07,14.284],
      [-1.487,-1.07,11.769],
      [-0.476,-3.866,14.243],
      [2.835,-2.67,14.119],
      [1.762,0.3,14.163],
      [1.762,0.3,12.018],
      [1.284,1.622,12.709],
    ],
    faces: [
      [5,2,3],
      [7,6,1],
      [6,0,1],
      [2,5,4],
      [4,6,7],
      [6,4,5],
      [0,9,8],
      [8,1,0],
      [9,0,6],
      [6,10,9],
      [12,5,3],
      [12,13,11],
      [13,12,3],
      [14,3,2],
      [3,14,13],
      [12,11,16],
      [15,16,11],
      [16,15,14],
      [2,4,16],
      [16,14,2],
      [1,8,7],
      [17,7,8],
      [12,6,5],
      [6,12,10],
      [7,17,16],
      [16,4,7],
      [11,13,14],
      [14,15,11],
      [9,10,8],
      [17,8,10],
      [10,12,16],
      [16,17,10],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[0.475,3.861],[-2.836,2.664]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,3.07,0.72],[4.26,6.24,0.65],[7.25,9.22,0.65]],
    depth: 0.41,
    arch: 0,
    crown: 9.86,
    sill: false,
    ledge: 3.59,
  },
];

await canalBuilding(survey, facades, {
  slug: "nieuwe-leliestraat-167-amsterdam",
  name: "Nieuwe Leliestraat 167 (Amsterdam)",
  description: "Nieuwe Leliestraat 167 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_08-35-58_00115/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000003912?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
