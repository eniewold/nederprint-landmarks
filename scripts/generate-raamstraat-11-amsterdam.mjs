// Raamstraat 11 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012173788",
  origin: [120568.71,486608.71],
  groundHeight: 43.535,
  groundSamplePoints: [[3.662,-6.456],[5.043,-5.71],[2.28,-7.201],[4.16,-7.38]],
  groundNapM: 0.545,
  parts: [
  {
    vertices: [
      [5.784,-3.78,-0.55],
      [0.258,-6.762,-0.55],
      [-5.738,3.854,-0.55],
      [-0.359,6.772,-0.55],
      [4.735,-1.978,-0.55],
      [-0.73,-5.013,-0.55],
      [-1.29,6.267,-0.55],
      [3.343,-2.751,15.676],
      [3.343,-2.751,9.334],
      [4.735,-1.978,9.317],
      [4.735,-1.978,14.663],
      [-0.73,-5.013,9.384],
      [0.258,-6.762,9.332],
      [-5.738,3.854,15.202],
      [-0.73,-5.013,15.437],
      [-0.359,6.772,14.79],
      [-1.29,6.267,15.463],
      [5.784,-3.78,9.263],
    ],
    faces: [
      [4,0,1],
      [6,5,2],
      [4,6,3],
      [5,4,1],
      [6,4,5],
      [10,8,9],
      [8,10,7],
      [12,5,1],
      [5,12,11],
      [11,2,5],
      [11,14,13],
      [2,11,13],
      [6,16,15],
      [15,3,6],
      [3,15,9],
      [9,4,3],
      [10,9,15],
      [17,1,0],
      [1,17,12],
      [2,13,6],
      [16,6,13],
      [14,11,8],
      [8,7,14],
      [4,9,17],
      [17,0,4],
      [16,7,10],
      [10,15,16],
      [16,13,7],
      [14,7,13],
      [11,12,8],
      [9,8,17],
      [12,17,8],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-0.36,6.775],[-5.739,3.857]],
    margin: 0.44,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,4.19,0.641],[5.27,7.76,0.58],[8.66,11.16,0.58],[12.06,14.56,0.58]],
    depth: 0.41,
    arch: 0,
    crown: 15.2,
    sill: true,
    ledge: 4.71,
  },
  {
    line: [[0.257,-6.759],[5.784,-3.776]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,3.28,0.652],[4.36,6.03,0.58],[6.93,8.61,0.58]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "raamstraat-11-amsterdam",
  name: "Raamstraat 11 (Amsterdam)",
  description: "Raamstraat 11 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2024/kempkes/Job_20241216_0911_Track17_Sphere_00036/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004609?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
