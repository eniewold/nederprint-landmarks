// Gasthuismolensteeg 3 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012177351",
  origin: [120996.13,487260.32],
  groundHeight: 44.59,
  groundSamplePoints: [[0.441,3.647],[-0.593,3.772],[1.475,3.523],[0.566,4.69]],
  groundNapM: 1.6,
  parts: [
  {
    vertices: [
      [1.806,-2.524,-0.55],
      [-2.334,-2.033,-0.55],
      [-1.789,2.57,-0.55],
      [1.108,2.221,-0.55],
      [1.097,2.125,-0.55],
      [2.041,2.01,-0.55],
      [2.052,2.109,-0.55],
      [2.349,2.073,-0.55],
      [0.396,2.307,-0.55],
      [-0.208,-2.285,-0.55],
      [2.041,2.01,16.205],
      [1.097,2.125,17.742],
      [2.052,2.109,16.208],
      [2.349,2.073,15.724],
      [0.396,2.307,18.902],
      [-1.789,2.57,15.407],
      [1.108,2.221,17.744],
      [1.806,-2.524,15.663],
      [-2.334,-2.033,15.537],
      [-0.208,-2.285,18.939],
    ],
    faces: [
      [8,3,4],
      [5,6,7],
      [4,0,9],
      [9,1,2],
      [9,8,4],
      [0,5,7],
      [8,9,2],
      [0,4,5],
      [4,11,10],
      [10,5,4],
      [10,6,5],
      [6,10,12],
      [6,12,13],
      [13,7,6],
      [2,15,8],
      [14,8,15],
      [3,16,11],
      [11,4,3],
      [7,13,17],
      [17,0,7],
      [18,1,9],
      [9,19,18],
      [15,2,1],
      [1,18,15],
      [17,9,0],
      [9,17,19],
      [8,14,16],
      [16,3,8],
      [14,18,19],
      [18,14,15],
      [13,12,10],
      [19,17,10],
      [16,14,11],
      [13,10,17],
      [19,11,14],
      [19,10,11],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[2.348,2.058],[-1.789,2.556]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.25,4.24,0.72],[5.32,8.14,0.58],[9.04,11.87,0.58],[12.77,15.6,0.58]],
    depth: 0.41,
    arch: 0,
    crown: 16.52,
    sill: true,
    ledge: 5.04,
  },
];

await canalBuilding(survey, facades, {
  slug: "gasthuismolensteeg-3-amsterdam",
  name: "Gasthuismolensteeg 3 (Amsterdam)",
  description: "Gasthuismolensteeg 3 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-16_04-42-37_01162/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000003680?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
