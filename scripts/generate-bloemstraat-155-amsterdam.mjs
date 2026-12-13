// Bloemstraat 155 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012174653",
  origin: [120319.32,487390.64],
  groundHeight: 43.472,
  groundSamplePoints: [[-1.756,5.276],[-0.375,5.785],[-3.137,4.766],[-2.12,6.261]],
  groundNapM: 0.482,
  parts: [
  {
    vertices: [
      [-4.049,2.976,-0.55],
      [1.475,5.014,-0.55],
      [4.016,-1.871,-0.55],
      [1.089,-2.951,-0.55],
      [1.792,-4.856,-0.55],
      [-0.803,-5.812,-0.55],
      [1.475,5.014,12.585],
      [-4.049,2.976,12.632],
      [-0.803,-5.812,12.683],
      [1.792,-4.856,12.661],
      [1.089,-2.951,12.65],
      [4.016,-1.871,12.625],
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
      [3,10,4],
      [9,4,10],
      [11,3,2],
      [3,11,10],
      [1,6,2],
      [11,2,6],
      [7,0,5],
      [5,8,7],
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
    line: [[1.473,5.028],[-4.051,2.99]],
    margin: 0.44,
    bays: 2,
    entrance: 1,
    storeys: [[0.81,4.82,0.625],[5.34,8.04,0.58],[8.94,11.64,0.58]],
    depth: 0.41,
    arch: 0,
    crown: 12.56,
    sill: true,
    ledge: 5.06,
  },
  {
    line: [[1.087,-2.938],[4.015,-1.858]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,3.4,0.72],[4.48,6.37,0.58],[7.27,9.16,0.58],[10.06,11.95,0.58]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "bloemstraat-155-amsterdam",
  name: "Bloemstraat 155 (Amsterdam)",
  description: "Bloemstraat 155 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_08-35-58_00569/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000002959?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
