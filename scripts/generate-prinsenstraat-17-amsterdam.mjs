// Prinsenstraat 17 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012176613",
  origin: [120925.07,487886.47],
  groundHeight: 44.304,
  groundSamplePoints: [[3.587,6.003],[4.738,5.377],[2.435,6.629],[4.088,6.926]],
  groundNapM: 1.314,
  parts: [
  {
    vertices: [
      [0.639,6.077,-0.55],
      [5.245,3.573,-0.55],
      [0.43,-4.723,-0.55],
      [-1.669,-3.452,-0.55],
      [-3.32,-6.232,-0.55],
      [-5.52,-4.922,-0.55],
      [-0.983,-3.868,-0.55],
      [-3.476,-1.272,-0.55],
      [5.245,3.573,13.231],
      [0.639,6.077,13.164],
      [-3.476,-1.272,13.073],
      [-5.52,-4.922,9.635],
      [-3.32,-6.232,9.675],
      [-1.669,-3.452,12.473],
      [0.43,-4.723,13.125],
      [-0.983,-3.868,13.105],
      [-0.983,-3.868,12.481],
      [-3.476,-1.272,13.253],
      [-2.919,-1.852,13.08],
    ],
    faces: [
      [6,1,2],
      [1,3,7],
      [3,4,5],
      [1,7,0],
      [3,5,7],
      [3,1,6],
      [0,9,1],
      [8,1,9],
      [10,0,7],
      [0,10,9],
      [11,5,4],
      [4,12,11],
      [3,13,12],
      [12,4,3],
      [1,8,14],
      [14,2,1],
      [16,6,2],
      [16,14,15],
      [14,16,2],
      [11,7,5],
      [10,11,17],
      [7,11,10],
      [13,3,6],
      [6,16,13],
      [16,15,18],
      [17,18,10],
      [11,12,13],
      [18,17,11],
      [13,16,18],
      [18,11,13],
      [8,9,18],
      [15,14,8],
      [10,18,9],
      [18,15,8],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[5.245,3.565],[0.639,6.069]],
    margin: 0.44,
    bays: 2,
    entrance: 0,
    storeys: [[0.53,3.57,0.569],[4.65,6.67,0.569],[7.57,9.58,0.569],[10.48,12.49,0.569]],
    depth: 0.41,
    arch: 0.35,
    crown: 13.13,
    sill: true,
    ledge: 4.09,
  },
  {
    line: [[-3.32,-6.24],[-1.67,-3.46]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,3.72,0.72],[4.8,6.79,0.58],[7.69,9.67,0.58]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "prinsenstraat-17-amsterdam",
  name: "Prinsenstraat 17 (Amsterdam)",
  description: "Prinsenstraat 17 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2024/kempkes/Job_20241216_0911_Track37_Sphere_00015/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004582?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
