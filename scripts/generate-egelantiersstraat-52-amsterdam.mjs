// Egelantiersstraat 52 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012173701",
  origin: [120745.3,487813.01],
  groundHeight: 43.315,
  groundSamplePoints: [[-1.852,4.84],[-0.894,5.155],[-2.809,4.525],[-2.18,5.838]],
  groundNapM: 0.325,
  parts: [
  {
    vertices: [
      [-3.344,2.934,-0.55],
      [0.485,4.194,-0.55],
      [3.329,-2.884,-0.55],
      [1.471,-3.539,-0.55],
      [1.43,-3.432,-0.55],
      [-0.322,-4.076,-0.55],
      [-0.291,-4.159,-0.55],
      [-0.471,-4.221,-0.55],
      [-1.28,3.614,-0.55],
      [0.485,4.194,8.421],
      [-1.28,3.614,11.356],
      [-3.344,2.934,7.841],
      [-0.471,-4.221,7.976],
      [3.329,-2.884,8.194],
      [-0.322,-4.076,8.288],
      [1.43,-3.432,11.309],
      [-0.291,-4.159,8.287],
      [1.471,-3.539,11.308],
    ],
    faces: [
      [4,1,2],
      [2,3,4],
      [5,6,7],
      [5,0,8],
      [1,4,8],
      [0,5,7],
      [8,4,5],
      [8,10,9],
      [9,1,8],
      [11,0,7],
      [7,12,11],
      [1,9,13],
      [13,2,1],
      [14,5,4],
      [4,15,14],
      [5,14,16],
      [16,6,5],
      [0,11,8],
      [10,8,11],
      [17,4,3],
      [4,17,15],
      [12,7,6],
      [6,16,12],
      [13,3,2],
      [3,13,17],
      [12,16,14],
      [11,15,10],
      [14,11,12],
      [15,11,14],
      [10,15,13],
      [13,9,10],
      [17,13,15],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-0.472,-4.229],[3.329,-2.891]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,3.16,0.72],[4.24,5.83,0.58],[6.73,8.33,0.58]],
    depth: 0.41,
    arch: 0,
    crown: 8.97,
    sill: true,
    ledge: 3.68,
    top: {"center":2.01,"width":2.95,"peak":11.36,"eave":8.82,"form":"tuit","depth":0.17},
  },
  {
    line: [[0.485,4.188],[-3.345,2.928]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,3.26,0.72],[4.34,6.01,0.58],[6.91,8.57,0.58]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "egelantiersstraat-52-amsterdam",
  name: "Egelantiersstraat 52 (Amsterdam)",
  description: "Egelantiersstraat 52 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 1 raamas.",
  references: ["https://t1.data.amsterdam.nl/panorama/2024/kempkes/Job_20241216_0911_Track32_Sphere_00090/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000002804?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
