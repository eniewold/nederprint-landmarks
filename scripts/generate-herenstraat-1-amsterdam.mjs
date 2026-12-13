// Herenstraat 1 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012175704",
  origin: [121097.76,487790.43],
  groundHeight: 44.535,
  groundSamplePoints: [[2.823,5.128],[3.774,4.593],[1.872,5.662],[3.338,6.043]],
  groundNapM: 1.545,
  parts: [
  {
    vertices: [
      [-0.201,-5.008,-0.55],
      [-4.089,-2.904,-0.55],
      [0.261,5.004,-0.55],
      [4.064,2.867,-0.55],
      [-2.376,-3.83,-0.55],
      [2.06,3.994,-0.55],
      [2.06,3.994,13.08],
      [0.261,5.004,10.525],
      [4.064,2.867,10.271],
      [-4.089,-2.904,10.909],
      [-2.376,-3.83,13.319],
      [-0.201,-5.008,10.297],
    ],
    faces: [
      [4,1,2],
      [0,5,3],
      [5,0,4],
      [5,4,2],
      [2,7,5],
      [6,5,7],
      [5,6,8],
      [8,3,5],
      [7,2,1],
      [1,9,7],
      [9,1,4],
      [4,10,9],
      [3,8,0],
      [11,0,8],
      [11,4,0],
      [4,11,10],
      [9,6,7],
      [6,9,10],
      [11,8,10],
      [6,10,8],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[4.063,2.882],[0.26,5.02]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,4.07,0.72],[5.15,7.37,0.58],[8.27,10.49,0.58]],
    depth: 0.41,
    arch: 0.35,
    crown: 11.13,
    sill: true,
    ledge: 4.59,
  },
  {
    line: [[-4.09,-2.888],[-0.202,-4.994]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,4.16,0.72],[5.24,7.56,0.58],[8.46,10.77,0.58]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "herenstraat-1-amsterdam",
  name: "Herenstraat 1 (Amsterdam)",
  description: "Herenstraat 1 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 1 raamas.",
  references: ["https://t1.data.amsterdam.nl/panorama/2024/kempkes/Job_20250120_0926_Track09_Sphere_00010/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000003535?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
