// Plantage Muidergracht 101–103 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012170827",
  origin: [122846.88,486359.71],
  groundHeight: 43.631,
  groundSamplePoints: [[-2.925,-4.972],[-1.965,-5.514],[-3.885,-4.43],[-3.441,-5.887]],
  groundNapM: 0.641,
  parts: [
  {
    vertices: [
      [0.386,4.914,-0.55],
      [4.166,2.65,-0.55],
      [-0.345,-4.88,-0.55],
      [-4.183,-2.713,-0.55],
      [4.166,2.65,9.766],
      [0.386,4.914,9.765],
      [-0.345,-4.88,9.514],
      [-4.183,-2.713,9.509],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [0,5,1],
      [4,1,5],
      [1,4,6],
      [6,2,1],
      [7,0,3],
      [0,7,5],
      [7,3,2],
      [2,6,7],
      [4,5,6],
      [7,6,5],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-4.181,-2.713],[-0.342,-4.88]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.68,3.1,0.72],[4.14,5.98,0.65],[7.28,9.13,0.65]],
    depth: 0.41,
    arch: 0,
    crown: 9.49,
    sill: false,
    ledge: 3.47,
  },
];

await canalBuilding(survey, facades, {
  slug: "plantage-muidergracht-101103-amsterdam",
  name: "Plantage Muidergracht 101–103 (Amsterdam)",
  description: "Plantage Muidergracht 101–103 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-19_04-38-42_01665/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004540?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
