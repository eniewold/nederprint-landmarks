// Wethouder De Vriesplantsoen 50 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012125031",
  origin: [128122.55,478546.11],
  groundHeight: 42.109,
  groundSamplePoints: [[-1.375,8.361],[-0.867,8.362],[-1.882,8.361],[-1.375,9.411]],
  groundNapM: -0.881,
  parts: [
  {
    vertices: [
      [-2.383,-5.497,-0.55],
      [-2.388,6.999,-0.55],
      [-0.358,7.001,-0.55],
      [-0.357,4.811,-0.55],
      [0.354,4.102,-0.55],
      [2.713,4.103,-0.55],
      [2.717,-5.497,-0.55],
      [-0.094,4.549,-0.55],
      [-2.387,4.588,-0.55],
      [-2.384,-2.074,-0.55],
      [2.716,-2.054,-0.55],
      [2.713,4.103,2.86],
      [0.354,4.102,2.873],
      [-0.357,4.811,2.431],
      [-0.358,7.001,2.437],
      [-2.388,6.999,2.413],
      [-2.387,4.588,2.406],
      [-0.094,4.549,2.433],
      [-2.384,-2.074,8.998],
      [-2.383,-5.497,5.489],
      [2.717,-5.497,5.423],
      [2.716,-2.054,8.953],
    ],
    faces: [
      [3,8,1],
      [1,2,3],
      [9,4,10],
      [4,5,10],
      [9,6,0],
      [7,8,3],
      [8,4,9],
      [6,9,10],
      [4,8,7],
      [4,12,11],
      [11,5,4],
      [2,14,13],
      [13,3,2],
      [1,15,2],
      [14,2,15],
      [16,1,8],
      [1,16,15],
      [3,13,7],
      [17,7,13],
      [7,17,4],
      [12,4,17],
      [19,9,0],
      [9,19,18],
      [20,0,6],
      [0,20,19],
      [16,8,9],
      [9,18,16],
      [10,21,20],
      [20,6,10],
      [5,11,10],
      [21,10,11],
      [14,15,13],
      [16,17,13],
      [16,13,15],
      [19,21,18],
      [21,19,20],
      [16,18,12],
      [12,17,16],
      [21,11,12],
      [21,12,18],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-0.359,7.012],[-2.389,7.011]],
    margin: 0.16,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,1.74,0.72]],
    depth: 0.36,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "wethouder-de-vriesplantsoen-50-amsterdam",
  name: "Wethouder De Vriesplantsoen 50",
  description: "De gevel aan de waterzijde is circa 2,03 m breed. Het model heeft 1 vensteras en 1 bouwlaag aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2019/06/03/TMX7316010203-001210/pano_0001_003628/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
