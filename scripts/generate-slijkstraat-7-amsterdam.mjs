// Slijkstraat 7 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012177867",
  origin: [121559.14,487011.07],
  groundHeight: 43.651,
  groundSamplePoints: [[-1.506,-4.857],[0.178,-5.334],[-3.19,-4.381],[-1.792,-5.868]],
  groundNapM: 0.661,
  parts: [
  {
    vertices: [
      [-2.169,4.614,-0.55],
      [4.528,2.446,-0.55],
      [2.226,-4.521,-0.55],
      [-4.51,-2.617,-0.55],
      [-2.169,4.614,9.407],
      [-3.097,1.745,-0.55],
      [-3.192,-2.989,-0.55],
      [-3.097,1.745,9.357],
      [-1.01,0.986,8.967],
      [-1.01,0.986,9.336],
      [-1.3,1.092,9.339],
      [-3.097,1.745,11.654],
      [4.528,2.446,9.345],
      [2.226,-4.521,9.224],
      [-4.51,-2.617,11.796],
      [-3.192,-2.989,10.136],
      [-3.192,-2.989,9.27],
      [-1.664,-0.204,9.317],
    ],
    faces: [
      [5,0,1],
      [5,2,6],
      [6,3,5],
      [2,5,1],
      [7,0,5],
      [0,7,4],
      [8,9,10],
      [11,10,7],
      [0,4,12],
      [12,1,0],
      [1,12,13],
      [13,2,1],
      [7,5,3],
      [7,14,11],
      [14,7,3],
      [16,17,15],
      [9,8,17],
      [13,6,2],
      [6,13,16],
      [16,3,6],
      [16,15,14],
      [3,16,14],
      [9,17,13],
      [4,7,10],
      [13,12,9],
      [16,13,17],
      [4,10,9],
      [4,9,12],
      [10,11,17],
      [17,8,10],
      [14,15,17],
      [14,17,11],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-4.506,-2.606],[2.229,-4.511]],
    margin: 0.44,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,2.85,0.539],[4.04,5.8,0.539],[6.81,8.56,0.539]],
    depth: 0.41,
    arch: 0,
    crown: 9.2,
    sill: false,
    ledge: 3.37,
  },
];

await canalBuilding(survey, facades, {
  slug: "slijkstraat-7-amsterdam",
  name: "Slijkstraat 7 (Amsterdam)",
  description: "Slijkstraat 7 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 3 raamassen.",
  references: ["https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004535?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
