// Warmoesstraat 97 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012177725",
  origin: [121622.73,487515.49],
  groundHeight: 45.088,
  groundSamplePoints: [[-4.997,2.627],[-5.505,1.98],[-4.489,3.275],[-5.823,3.275]],
  groundNapM: 2.098,
  parts: [
  {
    vertices: [
      [4.692,-0.752,-0.55],
      [3.99,-3.079,-0.55],
      [-4.95,0.502,-0.55],
      [-2.918,3.092,-0.55],
      [-1.944,2.6,-0.55],
      [-2.892,-0.322,-0.55],
      [-1.944,2.6,9.406],
      [-2.918,3.092,9.852],
      [-2.892,-0.322,9.355],
      [3.99,-3.079,9.143],
      [-4.95,0.502,10.266],
      [4.692,-0.752,9.185],
    ],
    faces: [
      [5,0,1],
      [5,2,3],
      [0,5,4],
      [4,5,3],
      [3,7,6],
      [6,4,3],
      [9,5,1],
      [5,9,8],
      [8,2,5],
      [2,8,10],
      [7,3,2],
      [2,10,7],
      [0,11,9],
      [9,1,0],
      [4,6,11],
      [11,0,4],
      [8,6,7],
      [7,10,8],
      [8,9,11],
      [11,6,8],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-2.919,3.089],[-4.951,0.499]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.81,3.8,0.72],[4.47,6.31,0.58],[7.06,8.89,0.58]],
    depth: 0.41,
    arch: 0,
    crown: 9.81,
    sill: true,
    ledge: 4.04,
  },
];

await canalBuilding(survey, facades, {
  slug: "warmoesstraat-97-amsterdam",
  name: "Warmoesstraat 97 (Amsterdam)",
  description: "Warmoesstraat 97 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_03-29-47_02770/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004817?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
