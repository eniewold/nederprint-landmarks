// Elandsstraat 5 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012173899",
  origin: [120592.04,487103.44],
  groundHeight: 43.58,
  groundSamplePoints: [[-3.712,8.875],[-4.744,8.388],[-2.679,9.363],[-4.16,9.825]],
  groundNapM: 0.59,
  parts: [
  {
    vertices: [
      [-5.2,6.667,-0.55],
      [-1.07,8.617,-0.55],
      [5.237,-6.816,-0.55],
      [1.016,-8.54,-0.55],
      [3.158,-1.729,-0.55],
      [-1.24,-3.019,-0.55],
      [3.158,-1.729,12.839],
      [3.158,-1.729,3.184],
      [-1.07,8.617,12.544],
      [-0.12,-3.364,12.903],
      [-0.12,-3.364,3.186],
      [5.237,-6.816,3.05],
      [-5.2,6.667,12.621],
      [-1.24,-3.019,3.206],
      [-1.24,-3.019,12.897],
      [-0.563,-2.522,3.209],
      [-0.563,-2.522,12.879],
      [1.016,-8.54,3.061],
    ],
    faces: [
      [4,2,3],
      [5,0,1],
      [5,4,3],
      [4,5,1],
      [1,8,7],
      [7,4,1],
      [6,7,8],
      [6,10,7],
      [10,6,9],
      [4,7,11],
      [11,2,4],
      [13,0,5],
      [13,14,12],
      [0,13,12],
      [16,13,15],
      [13,16,14],
      [0,12,8],
      [8,1,0],
      [11,3,2],
      [3,11,17],
      [17,5,3],
      [5,17,13],
      [16,15,10],
      [10,9,16],
      [12,14,16],
      [6,8,16],
      [16,9,6],
      [12,16,8],
      [11,7,10],
      [13,17,10],
      [10,15,13],
      [11,10,17],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-1.071,8.629],[-5.2,6.68]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,3.38,0.72],[4.46,6.34,0.58],[7.24,9.12,0.58],[10.02,11.89,0.58]],
    depth: 0.41,
    arch: 0.35,
    crown: 12.53,
    sill: true,
    ledge: 3.9,
  },
  {
    line: [[1.015,-8.527],[5.237,-6.803]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,2.39,0.72]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "elandsstraat-5-amsterdam",
  name: "Elandsstraat 5 (Amsterdam)",
  description: "Elandsstraat 5 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 1 raamas.",
  references: ["https://t1.data.amsterdam.nl/panorama/2024/kempkes/Job_20241216_0911_Track21_Sphere_00121/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000002819?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
