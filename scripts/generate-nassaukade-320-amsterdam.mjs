// Nassaukade 320 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012161762",
  origin: [120141.38,486885.06],
  groundHeight: 43.631,
  groundSamplePoints: [[7.748,4.314],[6.973,5.497],[8.523,3.132],[8.626,4.89]],
  groundNapM: 0.641,
  parts: [
  {
    vertices: [
      [7.816,1.472,-0.55],
      [8.031,1.106,-0.55],
      [2.371,-2.884,-0.55],
      [-5.303,-6.006,-0.55],
      [-7.822,0.09,-0.55],
      [5.07,5.936,-0.55],
      [7.926,1.579,-0.55],
      [7.275,0.573,-0.55],
      [6.968,3.04,-0.55],
      [-7.822,0.09,18.248],
      [-5.303,-6.006,18.186],
      [2.371,-2.884,18.407],
      [5.07,5.936,18.63],
      [7.816,1.472,16.816],
      [7.926,1.579,16.539],
      [6.111,2.834,17.986],
      [6.111,2.834,18.593],
      [6.487,1.716,18.58],
      [6.968,3.04,16.471],
      [6.968,3.04,18.615],
      [7.275,0.573,18.575],
      [8.031,1.106,16.871],
    ],
    faces: [
      [0,1,7],
      [4,2,3],
      [2,5,8],
      [8,6,0],
      [8,7,2],
      [5,2,4],
      [7,8,0],
      [10,4,3],
      [4,10,9],
      [10,3,2],
      [2,11,10],
      [4,9,5],
      [12,5,9],
      [14,0,6],
      [0,14,13],
      [16,17,15],
      [19,15,18],
      [15,19,16],
      [5,12,18],
      [18,8,5],
      [19,18,12],
      [8,18,6],
      [14,6,18],
      [11,2,7],
      [7,20,11],
      [0,13,1],
      [21,1,13],
      [21,7,1],
      [7,21,20],
      [10,11,9],
      [16,12,11],
      [16,19,12],
      [20,17,11],
      [17,16,11],
      [9,11,12],
      [15,17,13],
      [14,18,13],
      [20,21,17],
      [15,13,18],
      [13,17,21],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[8.169,1.209],[5.069,5.939]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.25,2.86,0.72],[3.94,5.74,0.58],[6.64,8.44,0.58],[9.54,11.34,0.58],[12.61,14.41,0.58],[15.16,16.96,0.58]],
    depth: 0.36,
    arch: 0,
    crown: 17.47,
    sill: true,
    ledge: 3.66,
  },
];

await canalBuilding(survey, facades, {
  slug: "nassaukade-320-amsterdam",
  name: "Nassaukade 320",
  description: "De gevel aan de waterzijde is circa 5,66 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 6 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2024/kempkes/Job_20241121_0951_Track22_Sphere_00554/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
