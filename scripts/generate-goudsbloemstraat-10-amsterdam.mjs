// Goudsbloemstraat 10 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012165071",
  origin: [120897.79,488255.8],
  groundHeight: 43.965,
  groundSamplePoints: [[-1.194,6.726],[-2.392,6.753],[0.004,6.699],[-1.17,7.775]],
  groundNapM: 0.975,
  parts: [
  {
    vertices: [
      [-3.62,5.442,-0.55],
      [1.171,5.333,-0.55],
      [3.559,-4.815,-0.55],
      [2.594,-5.049,-0.55],
      [2.519,-4.753,-0.55],
      [1.406,-5.11,-0.55],
      [1.459,-5.324,-0.55],
      [-0.951,-5.907,-0.55],
      [-1.157,5.386,-0.55],
      [1.171,5.333,11.876],
      [-1.157,5.386,15.469],
      [3.559,-4.815,11.974],
      [-3.62,5.442,11.736],
      [-0.951,-5.907,11.534],
      [1.459,-5.324,15.424],
      [1.406,-5.11,15.425],
      [2.519,-4.753,13.563],
      [2.594,-5.049,13.559],
    ],
    faces: [
      [4,1,2],
      [2,3,4],
      [5,6,7],
      [7,0,8],
      [5,1,4],
      [5,7,8],
      [1,5,8],
      [8,10,9],
      [9,1,8],
      [1,9,2],
      [11,2,9],
      [13,0,7],
      [0,13,12],
      [5,15,14],
      [14,6,5],
      [16,5,4],
      [5,16,15],
      [17,4,3],
      [4,17,16],
      [0,12,8],
      [10,8,12],
      [13,7,6],
      [6,14,13],
      [11,3,2],
      [3,11,17],
      [13,14,15],
      [15,10,12],
      [12,13,15],
      [10,15,16],
      [11,9,16],
      [16,17,11],
      [10,16,9],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-0.95,-5.919],[3.559,-4.827]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,3.45,0.72],[4.53,6.46,0.58],[7.36,9.29,0.58],[10.19,12.12,0.58]],
    depth: 0.26,
    arch: 0.35,
    crown: 12.76,
    sill: false,
    ledge: null,
  },
  {
    line: [[1.171,5.322],[-3.62,5.43]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,3.48,0.519],[4.56,6.51,0.519],[7.41,9.36,0.519],[10.26,12.21,0.519]],
    depth: 0.26,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "goudsbloemstraat-10-amsterdam",
  name: "Goudsbloemstraat 10 (Amsterdam)",
  description: "Goudsbloemstraat 10 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 1 raamas.",
  references: ["https://t1.data.amsterdam.nl/panorama/2024/kempkes/Job_20241216_0911_Track39_Sphere_00076/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000003730?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
