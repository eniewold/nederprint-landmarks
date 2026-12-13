// Warmoesstraat 79 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012172035",
  origin: [121659.85,487553.94],
  groundHeight: 45.04,
  groundSamplePoints: [[-6.528,4.208],[-7.253,3.398],[-5.802,5.018],[-7.31,4.908]],
  groundNapM: 2.05,
  parts: [
  {
    vertices: [
      [6.719,-1.68,-0.55],
      [4.649,-5.051,-0.55],
      [-6.972,1.69,-0.55],
      [-4.07,4.93,-0.55],
      [4.748,-0.472,-0.55],
      [2.792,-3.973,-0.55],
      [-5.62,3.209,-0.55],
      [2.792,-3.973,9.847],
      [2.792,-3.973,3.195],
      [4.133,-1.572,3.149],
      [4.133,-1.572,14.408],
      [-4.07,4.93,10.94],
      [-5.62,3.209,14.453],
      [-6.972,1.69,11.202],
      [4.649,-5.051,3.198],
      [6.719,-1.68,3.131],
      [4.748,-0.472,3.127],
      [4.748,-0.472,12.425],
    ],
    faces: [
      [5,4,0],
      [0,1,5],
      [5,2,6],
      [4,6,3],
      [4,5,6],
      [9,10,7],
      [7,8,9],
      [11,3,6],
      [6,12,11],
      [13,6,2],
      [6,13,12],
      [8,2,5],
      [8,7,13],
      [2,8,13],
      [0,15,1],
      [14,1,15],
      [16,17,9],
      [10,9,17],
      [3,11,16],
      [16,4,3],
      [17,16,11],
      [8,5,1],
      [1,14,8],
      [4,16,0],
      [15,0,16],
      [12,7,10],
      [7,12,13],
      [12,10,11],
      [17,11,10],
      [8,14,9],
      [16,9,15],
      [15,9,14],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-4.071,4.927],[-6.973,1.687]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,4.33,0.72],[5.41,7.89,0.58],[8.79,11.28,0.58]],
    depth: 0.41,
    arch: 0,
    crown: 11.92,
    sill: true,
    ledge: 4.85,
  },
];

await canalBuilding(survey, facades, {
  slug: "warmoesstraat-79-amsterdam",
  name: "Warmoesstraat 79 (Amsterdam)",
  description: "Warmoesstraat 79 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_03-29-47_02758/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004817?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
