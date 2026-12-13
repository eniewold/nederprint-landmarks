// Eerste Bloemdwarsstraat 18 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012174014",
  origin: [120565.68,487462.79],
  groundHeight: 43.374,
  groundSamplePoints: [[5.888,2.189],[6.253,1.221],[5.522,3.157],[6.87,2.559]],
  groundNapM: 0.384,
  parts: [
  {
    vertices: [
      [5.358,-0.233,-0.55],
      [-3.912,-3.667,-0.55],
      [-5.35,0.213,-0.55],
      [3.897,3.639,-0.55],
      [-2.223,-3.042,-0.55],
      [-3.742,0.808,-0.55],
      [2.603,3.159,-0.55],
      [4.14,-0.685,-0.55],
      [3.897,3.639,8.807],
      [2.603,3.159,12.101],
      [-3.912,-3.667,7.762],
      [-2.223,-3.042,12.236],
      [5.358,-0.233,8.97],
      [-5.35,0.213,8.009],
      [4.14,-0.685,12.069],
      [-3.742,0.808,12.267],
    ],
    faces: [
      [5,1,2],
      [7,3,0],
      [6,4,5],
      [1,5,4],
      [3,7,6],
      [4,6,7],
      [6,9,8],
      [8,3,6],
      [10,1,4],
      [4,11,10],
      [3,8,0],
      [12,0,8],
      [10,2,1],
      [2,10,13],
      [12,7,0],
      [7,12,14],
      [5,15,9],
      [9,6,5],
      [14,4,7],
      [4,14,11],
      [2,13,5],
      [15,5,13],
      [8,9,12],
      [14,12,9],
      [9,15,11],
      [11,14,9],
      [11,13,10],
      [13,11,15],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[5.355,-0.224],[3.894,3.648]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,3.14,0.72],[4.33,6.37,0.65],[7.38,9.43,0.65]],
    depth: 0.41,
    arch: 0,
    crown: 10.07,
    sill: false,
    ledge: 3.66,
  },
  {
    line: [[-5.354,0.222],[-3.916,-3.658]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,2.82,0.72],[4.01,5.72,0.65],[6.73,8.45,0.65]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "eerste-bloemdwarsstraat-18-amsterdam",
  name: "Eerste Bloemdwarsstraat 18 (Amsterdam)",
  description: "Eerste Bloemdwarsstraat 18 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 1 raamas.",
  references: ["https://t1.data.amsterdam.nl/panorama/2024/kempkes/Job_20241216_0911_Track09_Sphere_00085/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000002531?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
