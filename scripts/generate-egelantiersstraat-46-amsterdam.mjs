// Egelantiersstraat 46 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012173637",
  origin: [120736.02,487827.04],
  groundHeight: 43.501,
  groundSamplePoints: [[-2.976,-1.058],[-3.299,-0.146],[-2.653,-1.97],[-3.965,-1.408]],
  groundNapM: 0.511,
  parts: [
  {
    vertices: [
      [-2.347,1.224,-0.55],
      [1.057,2.431,-0.55],
      [2.349,-1.217,-0.55],
      [-1.055,-2.423,-0.55],
      [-0.623,1.835,-0.55],
      [0.677,-1.81,-0.55],
      [-0.623,1.835,9.604],
      [-2.347,1.224,6.305],
      [1.057,2.431,6.582],
      [-1.055,-2.423,6.276],
      [0.677,-1.81,9.59],
      [2.349,-1.217,6.582],
    ],
    faces: [
      [3,0,4],
      [5,1,2],
      [4,5,3],
      [1,5,4],
      [0,7,4],
      [6,4,7],
      [4,6,8],
      [8,1,4],
      [9,3,5],
      [5,10,9],
      [1,8,11],
      [11,2,1],
      [9,0,3],
      [0,9,7],
      [11,5,2],
      [5,11,10],
      [7,9,10],
      [10,6,7],
      [8,6,11],
      [10,11,6],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-2.349,1.217],[-1.057,-2.431]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,3.32,0.72],[4.51,6.55,0.65]],
    depth: 0.41,
    arch: 0,
    crown: 7.19,
    sill: false,
    ledge: 3.84,
  },
  {
    line: [[2.347,-1.225],[1.055,2.423]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,3.45,0.72],[4.64,6.81,0.65]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "egelantiersstraat-46-amsterdam",
  name: "Egelantiersstraat 46 (Amsterdam)",
  description: "Egelantiersstraat 46 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 1 raamas.",
  references: ["https://t1.data.amsterdam.nl/panorama/2024/kempkes/Job_20241216_0911_Track32_Sphere_00084/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000002804?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
