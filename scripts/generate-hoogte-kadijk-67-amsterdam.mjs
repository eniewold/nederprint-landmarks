// Hoogte Kadijk 67 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012181253",
  origin: [122919.57,486915.24],
  groundHeight: 45.51,
  groundSamplePoints: [[-3.696,-5.983],[-0.538,-7.854],[-6.853,-4.112],[-4.231,-6.887]],
  groundNapM: 2.52,
  parts: [
  {
    vertices: [
      [-3.301,7.993,-0.55],
      [-0.169,6.116,-0.55],
      [0.454,7.157,-0.55],
      [6.097,3.788,-0.55],
      [5.476,2.748,-0.55],
      [8.822,0.748,-0.55],
      [3.309,-8.554,-0.55],
      [-8.941,-1.295,-0.55],
      [-8.874,-1.189,-0.55],
      [-9.29,-0.985,-0.55],
      [-9.29,-0.985,15.238],
      [5.476,2.748,15.251],
      [6.097,3.788,15.255],
      [8.822,0.748,15.243],
      [0.454,7.157,15.269],
      [-0.169,6.116,15.265],
      [3.309,-8.554,15.206],
      [-3.301,7.993,15.272],
      [-8.874,-1.189,15.237],
      [-8.941,-1.295,15.236],
    ],
    faces: [
      [4,2,3],
      [4,5,6],
      [6,7,8],
      [8,9,0],
      [2,4,1],
      [4,6,8],
      [8,0,1],
      [1,4,8],
      [3,12,11],
      [11,4,3],
      [4,11,13],
      [13,5,4],
      [15,2,1],
      [2,15,14],
      [2,14,12],
      [12,3,2],
      [5,13,16],
      [16,6,5],
      [10,0,9],
      [0,10,17],
      [18,9,8],
      [9,18,10],
      [19,8,7],
      [8,19,18],
      [16,7,6],
      [7,16,19],
      [0,17,15],
      [15,1,0],
      [12,14,11],
      [16,13,11],
      [18,19,16],
      [17,10,18],
      [15,11,14],
      [18,16,11],
      [15,17,18],
      [18,11,15],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-9.323,-1.08],[3.308,-8.564]],
    margin: 0.44,
    bays: 5,
    entrance: 2,
    storeys: [[0.53,2.87,0.659],[4.06,5.92,0.65],[6.93,8.79,0.65],[9.8,11.66,0.65],[12.67,14.53,0.65]],
    depth: 0.41,
    arch: 0,
    crown: 15.17,
    sill: false,
    ledge: 3.39,
  },
];

await canalBuilding(survey, facades, {
  slug: "hoogte-kadijk-67-amsterdam",
  name: "Hoogte Kadijk 67 (Amsterdam)",
  description: "Hoogte Kadijk 67 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 5 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2024/kempkes/Job_20241210_1246_Track08_Sphere_00012/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000003592?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
