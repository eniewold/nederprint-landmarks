// Jacob van Lennepkade 338 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012158580",
  origin: [119195.13,486233.15],
  groundHeight: 43.499,
  groundSamplePoints: [[2.485,-6.364],[3.786,-5.858],[1.185,-6.871],[2.866,-7.343]],
  groundNapM: 0.509,
  parts: [
  {
    vertices: [
      [-4.585,4.077,-0.55],
      [0.604,6.11,-0.55],
      [4.597,-4.105,-0.55],
      [-0.606,-6.132,-0.55],
      [4.076,-2.772,-0.55],
      [2.544,-4.904,-0.55],
      [-1.384,-4.134,-0.55],
      [0.604,6.11,15.374],
      [-4.585,4.077,15.342],
      [-1.384,-4.134,15.727],
      [2.704,-4.682,12.795],
      [2.704,-4.682,13.583],
      [2.704,-4.682,15.836],
      [0.083,-4.331,15.766],
      [-1.384,-4.134,17.43],
      [4.076,-2.772,13.832],
      [4.076,-2.772,15.791],
      [-0.606,-6.132,11.909],
      [2.544,-4.904,12.378],
      [2.544,-4.904,13.554],
      [4.597,-4.105,13.544],
    ],
    faces: [
      [6,1,4],
      [4,2,5],
      [5,3,6],
      [1,6,0],
      [4,5,6],
      [0,8,1],
      [7,1,8],
      [8,0,6],
      [6,9,8],
      [11,12,13],
      [13,10,11],
      [14,13,9],
      [15,16,12],
      [12,11,15],
      [1,7,15],
      [15,4,1],
      [16,15,7],
      [17,6,3],
      [9,17,14],
      [6,17,9],
      [17,3,5],
      [5,18,17],
      [18,5,2],
      [18,20,19],
      [20,18,2],
      [19,10,18],
      [10,19,11],
      [4,15,20],
      [20,2,4],
      [13,12,16],
      [8,9,7],
      [16,7,13],
      [13,7,9],
      [17,10,13],
      [13,14,17],
      [10,17,18],
      [11,19,20],
      [20,15,11],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-0.606,-6.12],[4.596,-4.093]],
    margin: 0.24,
    bays: 2,
    entrance: 0,
    storeys: [[0.81,3.45,0.72],[4.6,6.74,0.65],[7.43,9.57,0.65],[10.37,12.51,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 13.41,
    sill: false,
    ledge: 3.69,
    top: {"center":2.79,"width":4.5,"peak":16.27,"eave":13.26,"form":"tuit","depth":0.17},
  },
];

await canalBuilding(survey, facades, {
  slug: "jacob-van-lennepkade-338-amsterdam",
  name: "Jacob van Lennepkade 338",
  description: "De gevel aan de waterzijde is circa 5,58 m breed met tuitgevel. Het model heeft 2 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-31_08-29-06_00406/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
