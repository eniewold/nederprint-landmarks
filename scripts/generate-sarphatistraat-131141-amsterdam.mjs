// Sarphatistraat 131–141 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012170471",
  origin: [122634.02,486144.88],
  groundHeight: 44.263,
  groundSamplePoints: [[2.933,-9.283],[15.912,-4.973],[-10.046,-13.594],[3.264,-10.28]],
  groundNapM: 1.273,
  parts: [
  {
    vertices: [
      [-23.453,-16.624,-0.55],
      [-28.448,-0.607,-0.55],
      [23.432,16.624,-0.55],
      [28.463,0.619,-0.55],
      [24.252,14.016,-0.55],
      [-27.212,-4.571,-0.55],
      [28.463,0.619,17.862],
      [24.252,14.016,17.954],
      [-27.212,-4.571,18.468],
      [-27.212,-4.571,17.97],
      [24.252,14.016,18.299],
      [-28.448,-0.607,18.037],
      [-23.453,-16.624,17.887],
      [23.432,16.624,18.016],
    ],
    faces: [
      [5,3,0],
      [4,5,1],
      [1,2,4],
      [3,5,4],
      [4,7,6],
      [6,3,4],
      [10,9,7],
      [9,10,8],
      [9,1,5],
      [9,8,11],
      [1,9,11],
      [6,0,3],
      [0,6,12],
      [1,11,13],
      [13,2,1],
      [12,5,0],
      [5,12,9],
      [2,13,7],
      [7,4,2],
      [10,7,13],
      [6,7,9],
      [9,12,6],
      [11,8,10],
      [10,13,11],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-23.45,-16.623],[28.466,0.619]],
    margin: 0.44,
    bays: 19,
    entrance: 9,
    storeys: [[0.53,2.82,0.668],[4.01,5.84,0.65],[6.85,8.68,0.65],[9.69,11.51,0.65],[12.52,14.35,0.65],[15.36,17.19,0.65]],
    depth: 0.41,
    arch: 0,
    crown: 17.83,
    sill: false,
    ledge: 3.34,
  },
];

await canalBuilding(survey, facades, {
  slug: "sarphatistraat-131141-amsterdam",
  name: "Sarphatistraat 131–141 (Amsterdam)",
  description: "Sarphatistraat 131–141 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 19 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-19_04-38-42_03645/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004461?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
