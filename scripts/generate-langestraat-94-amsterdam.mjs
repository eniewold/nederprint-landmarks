// Langestraat 94 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012179056",
  origin: [121186.86,487785.99],
  groundHeight: 43.664,
  groundSamplePoints: [[4.12,-2.795],[5.146,-1.326],[3.093,-4.265],[4.981,-3.396]],
  groundNapM: 0.674,
  parts: [
  {
    vertices: [
      [-0.981,4.944,-0.55],
      [5.067,0.902,-0.55],
      [0.962,-4.976,-0.55],
      [-5.045,-0.961,-0.55],
      [0.034,-4.356,-0.55],
      [4.132,1.528,-0.55],
      [4.132,1.528,12.836],
      [-0.981,4.944,12.981],
      [5.067,0.902,10.095],
      [-5.045,-0.961,12.889],
      [0.034,-4.356,12.745],
      [0.962,-4.976,10.027],
    ],
    faces: [
      [4,3,0],
      [2,5,1],
      [5,2,4],
      [5,4,0],
      [0,7,6],
      [6,5,0],
      [5,6,8],
      [8,1,5],
      [9,0,3],
      [0,9,7],
      [10,3,4],
      [3,10,9],
      [1,8,11],
      [11,2,1],
      [11,4,2],
      [4,11,10],
      [7,9,10],
      [10,6,7],
      [11,8,10],
      [6,10,8],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[0.96,-4.961],[5.066,0.917]],
    margin: 0.44,
    bays: 3,
    entrance: 2,
    storeys: [[0.53,4.13,0.552],[5.21,7.49,0.552],[8.39,10.67,0.552]],
    depth: 0.41,
    arch: 0,
    crown: 11.31,
    sill: true,
    ledge: 4.65,
  },
];

await canalBuilding(survey, facades, {
  slug: "langestraat-94-amsterdam",
  name: "Langestraat 94 (Amsterdam)",
  description: "Langestraat 94 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 3 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-16_03-46-32_00971/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004126?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
