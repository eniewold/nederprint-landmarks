// Fokke Simonszstraat 92 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012180056",
  origin: [121513.19,485909.49],
  groundHeight: 43.158,
  groundSamplePoints: [[0.699,4.731],[1.782,4.563],[-0.383,4.898],[0.859,5.768]],
  groundNapM: 0.168,
  parts: [
  {
    vertices: [
      [1.593,-3.748,-0.55],
      [-2.597,-3.101,-0.55],
      [-1.673,3.744,-0.55],
      [2.658,3.076,-0.55],
      [2.098,-0.512,-0.55],
      [-2.158,0.149,-0.55],
      [-2.158,0.149,15.078],
      [-2.597,-3.101,11.266],
      [-1.673,3.744,12.058],
      [2.098,-0.512,15.006],
      [2.658,3.076,11.982],
      [1.593,-3.748,11.198],
    ],
    faces: [
      [5,3,4],
      [4,0,1],
      [3,5,2],
      [4,1,5],
      [7,5,1],
      [5,7,6],
      [8,2,5],
      [5,6,8],
      [3,10,4],
      [9,4,10],
      [2,8,10],
      [10,3,2],
      [11,1,0],
      [1,11,7],
      [4,9,11],
      [11,0,4],
      [6,9,10],
      [10,8,6],
      [11,9,6],
      [6,7,11],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[2.658,3.062],[-1.672,3.731]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.81,4.77,0.72],[5.62,8.26,0.58],[8.84,11.49,0.58]],
    depth: 0.41,
    arch: 0,
    crown: 12.41,
    sill: true,
    ledge: 5.01,
  },
];

await canalBuilding(survey, facades, {
  slug: "fokke-simonszstraat-92-amsterdam",
  name: "Fokke Simonszstraat 92 (Amsterdam)",
  description: "Fokke Simonszstraat 92 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-14_05-25-22_00795/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000002892?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
