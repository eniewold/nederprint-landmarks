// Seranggracht 9 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012066521",
  origin: [124074.92,487868.17],
  groundHeight: 43.579,
  groundSamplePoints: [[-6.69,1.942],[-7.003,0.866],[-6.376,3.019],[-7.698,2.236]],
  groundNapM: 0.589,
  parts: [
  {
    vertices: [
      [-4.767,3.719,-0.55],
      [6.024,0.583,-0.55],
      [4.773,-3.722,-0.55],
      [-6.019,-0.588,-0.55],
      [0.368,-2.443,-0.55],
      [1.905,1.78,-0.55],
      [1.905,1.78,15.708],
      [1.905,1.78,12.925],
      [-4.767,3.719,15.733],
      [6.024,0.583,12.878],
      [-6.019,-0.588,15.716],
      [0.368,-2.443,12.911],
      [0.368,-2.443,15.693],
      [4.773,-3.722,12.861],
    ],
    faces: [
      [0,4,3],
      [4,0,5],
      [5,1,2],
      [4,5,2],
      [0,8,7],
      [7,5,0],
      [6,7,8],
      [5,7,9],
      [9,1,5],
      [10,0,3],
      [0,10,8],
      [11,3,4],
      [11,12,10],
      [3,11,10],
      [1,9,13],
      [13,2,1],
      [13,4,2],
      [4,13,11],
      [7,6,12],
      [12,11,7],
      [8,10,12],
      [12,6,8],
      [13,9,7],
      [7,11,13],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-4.767,3.718],[-6.02,-0.588]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,2.97,0.72],[4.16,6.12,0.65],[7.13,9.1,0.65],[10.11,12.07,0.65],[13.08,15.04,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 15.68,
    sill: false,
    ledge: 3.49,
  },
];

await canalBuilding(survey, facades, {
  slug: "seranggracht-9-amsterdam",
  name: "Seranggracht 9",
  description: "De gevel aan de waterzijde is circa 4,48 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 5 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-16_08-26-12_02982/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
