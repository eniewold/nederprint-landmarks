// Korsjespoortsteeg 11 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012179590",
  origin: [121230.29,487821.95],
  groundHeight: 43.667,
  groundSamplePoints: [[4.028,5.772],[3.228,6.337],[4.828,5.207],[4.634,6.63]],
  groundNapM: 0.677,
  parts: [
  {
    vertices: [
      [1.65,5.785,-0.55],
      [4.851,3.523,-0.55],
      [-1.922,-5.989,-0.55],
      [-4.634,-4.114,-0.55],
      [-3.211,-2.115,-0.55],
      [-3.702,-1.735,-0.55],
      [-0.455,-3.927,-0.55],
      [-3.847,-3.008,-0.55],
      [4.851,3.523,10.09],
      [1.65,5.785,10.085],
      [-3.702,-1.735,9.963],
      [-3.211,-2.115,9.964],
      [-1.922,-5.989,2.433],
      [-0.455,-3.927,2.376],
      [-3.847,-3.008,9.949],
      [-3.847,-3.008,2.713],
      [-0.455,-3.927,9.97],
      [-4.634,-4.114,2.744],
    ],
    faces: [
      [4,1,6],
      [7,2,3],
      [4,5,0],
      [2,7,6],
      [1,4,0],
      [6,7,4],
      [0,9,1],
      [8,1,9],
      [10,0,5],
      [0,10,9],
      [10,5,4],
      [4,11,10],
      [6,13,2],
      [12,2,13],
      [16,15,13],
      [15,16,14],
      [15,4,7],
      [15,14,11],
      [4,15,11],
      [12,3,2],
      [3,12,17],
      [1,8,13],
      [13,6,1],
      [16,13,8],
      [15,7,3],
      [3,17,15],
      [11,14,16],
      [9,10,11],
      [16,8,11],
      [9,11,8],
      [12,13,15],
      [15,17,12],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[4.85,3.539],[1.649,5.799]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,3.61,0.72],[4.69,6.6,0.58],[7.5,9.4,0.58]],
    depth: 0.41,
    arch: 0,
    crown: 10.04,
    sill: true,
    ledge: 4.13,
  },
];

await canalBuilding(survey, facades, {
  slug: "korsjespoortsteeg-11-amsterdam",
  name: "Korsjespoortsteeg 11 (Amsterdam)",
  description: "Korsjespoortsteeg 11 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-16_03-46-32_00986/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004041?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
