// Kerkstraat 74 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012177147",
  origin: [120879.67,486436.97],
  groundHeight: 44.588,
  groundSamplePoints: [[4.842,4.421],[4.285,4.989],[5.399,3.853],[5.591,5.156]],
  groundNapM: 1.598,
  parts: [
  {
    vertices: [
      [2.763,4.596,-0.55],
      [4.992,2.326,-0.55],
      [-1.36,-3.501,-0.55],
      [-1.882,-2.962,-0.55],
      [-3.542,-4.482,-0.55],
      [-5.235,-2.74,-0.55],
      [4.992,2.326,9.374],
      [2.763,4.596,9.449],
      [-5.235,-2.74,9.32],
      [-3.542,-4.482,9.263],
      [-1.882,-2.962,9.289],
      [-1.36,-3.501,9.272],
    ],
    faces: [
      [3,1,2],
      [3,4,5],
      [1,3,0],
      [3,5,0],
      [0,7,6],
      [6,1,0],
      [9,5,4],
      [5,9,8],
      [9,4,3],
      [3,10,9],
      [11,3,2],
      [3,11,10],
      [11,2,1],
      [1,6,11],
      [5,8,0],
      [7,0,8],
      [11,6,10],
      [8,9,10],
      [7,10,6],
      [7,8,10],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[4.992,2.34],[2.764,4.611]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,2.9,0.72],[4.09,5.9,0.65],[6.91,8.71,0.65]],
    depth: 0.41,
    arch: 0,
    crown: 9.35,
    sill: false,
    ledge: 3.42,
  },
];

await canalBuilding(survey, facades, {
  slug: "kerkstraat-74-amsterdam",
  name: "Kerkstraat 74 (Amsterdam)",
  description: "Kerkstraat 74 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-16_06-42-40_00192/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000003990?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
