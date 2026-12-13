// Montelbaanstraat 1 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012182155",
  origin: [122104.04,487311.29],
  groundHeight: 44.756,
  groundSamplePoints: [[-3.814,3.318],[-5.144,1.803],[-2.484,4.834],[-4.603,4.011]],
  groundNapM: 1.766,
  parts: [
  {
    vertices: [
      [-0.139,5.445,-0.55],
      [5.479,0.628,-0.55],
      [0.105,-5.498,-0.55],
      [-5.458,-0.618,-0.55],
      [2.463,3.214,-0.55],
      [-2.877,-2.882,-0.55],
      [-2.877,-2.882,17.744],
      [0.105,-5.498,14.708],
      [-0.139,5.445,12.944],
      [-5.458,-0.618,12.963],
      [5.479,0.628,14.676],
      [2.463,3.214,17.717],
    ],
    faces: [
      [2,4,1],
      [4,2,5],
      [5,3,0],
      [4,5,0],
      [7,5,2],
      [5,7,6],
      [8,0,3],
      [3,9,8],
      [9,3,5],
      [5,6,9],
      [1,10,2],
      [7,2,10],
      [4,11,10],
      [10,1,4],
      [0,8,4],
      [11,4,8],
      [6,7,11],
      [10,11,7],
      [11,8,9],
      [9,6,11],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-0.14,5.459],[-5.459,-0.603]],
    margin: 0.44,
    bays: 3,
    entrance: 0,
    storeys: [[0.53,3.23,0.608],[4.42,6.6,0.608],[7.61,9.8,0.608],[10.81,12.99,0.608]],
    depth: 0.41,
    arch: 0,
    crown: 13.63,
    sill: false,
    ledge: 3.75,
  },
  {
    line: [[0.104,-5.483],[5.478,0.643]],
    margin: 0.44,
    bays: 3,
    entrance: -1,
    storeys: [[0.53,2.85,0.612],[4.04,5.87,0.612],[6.88,8.72,0.612],[9.73,11.57,0.612],[12.58,14.42,0.612]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "montelbaanstraat-1-amsterdam",
  name: "Montelbaanstraat 1 (Amsterdam)",
  description: "Montelbaanstraat 1 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 3 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-30_05-16-46_02009/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000003810?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
