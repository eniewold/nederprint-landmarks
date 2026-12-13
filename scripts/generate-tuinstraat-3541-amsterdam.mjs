// Tuinstraat 35–41 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012169449",
  origin: [120757.05,487844.69],
  groundHeight: 43.71,
  groundSamplePoints: [[2.143,-5.587],[0.295,-6.218],[3.991,-4.956],[2.482,-6.581]],
  groundNapM: 0.72,
  parts: [
  {
    vertices: [
      [5.404,-3.041,-0.55],
      [-1.987,-5.565,-0.55],
      [-5.35,3.117,-0.55],
      [1.92,5.586,-0.55],
      [4.721,-1.349,-0.55],
      [-2.476,-4.302,-0.55],
      [-2.476,-4.302,12.035],
      [-2.476,-4.302,2.995],
      [4.721,-1.349,3.022],
      [4.721,-1.349,12.021],
      [1.92,5.586,12.127],
      [-5.35,3.117,12.148],
      [-1.987,-5.565,2.95],
      [5.404,-3.041,2.962],
    ],
    faces: [
      [4,0,1],
      [5,2,3],
      [5,4,1],
      [4,5,3],
      [6,7,8],
      [8,9,6],
      [3,10,8],
      [8,4,3],
      [9,8,10],
      [7,2,5],
      [7,6,11],
      [2,7,11],
      [2,11,10],
      [10,3,2],
      [12,5,1],
      [5,12,7],
      [12,1,0],
      [0,13,12],
      [4,8,13],
      [13,0,4],
      [6,9,10],
      [10,11,6],
      [7,12,8],
      [13,8,12],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[1.919,5.58],[-5.351,3.109]],
    margin: 0.44,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,2.84,0.585],[4.03,5.83,0.585],[6.84,8.64,0.585],[9.65,11.45,0.585]],
    depth: 0.41,
    arch: 0,
    crown: 12.09,
    sill: false,
    ledge: 3.36,
  },
  {
    line: [[-1.989,-5.571],[5.403,-3.048]],
    margin: 0.44,
    bays: 3,
    entrance: -1,
    storeys: [[0.53,2.29,0.593]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "tuinstraat-3541-amsterdam",
  name: "Tuinstraat 35–41 (Amsterdam)",
  description: "Tuinstraat 35–41 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 3 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2024/kempkes/Job_20241216_0911_Track38_Sphere_00022/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000005159?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
