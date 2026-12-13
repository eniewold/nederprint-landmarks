// Rozenstraat 4 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012173986",
  origin: [120625.2,487380.44],
  groundHeight: 43.507,
  groundSamplePoints: [[-2.381,-3.567],[-3.317,-1.356],[-4.254,0.856],[-4.284,-1.765]],
  groundNapM: 0.517,
  parts: [
  {
    vertices: [
      [3.949,-3.598,-0.55],
      [-0.2,-5.236,-0.55],
      [-3.946,3.608,-0.55],
      [0.192,5.268,-0.55],
      [-0.366,5.043,-0.55],
      [3.164,-3.908,-0.55],
      [0.815,-4.836,-0.55],
      [-2.45,4.207,-0.55],
      [0.192,5.268,11.921],
      [-0.366,5.043,13.352],
      [-2.45,4.207,13.307],
      [-3.946,3.608,9.831],
      [3.949,-3.598,11.311],
      [-0.2,-5.236,10.916],
      [3.164,-3.908,13.32],
      [0.815,-4.836,13.27],
    ],
    faces: [
      [5,3,0],
      [2,6,1],
      [6,2,7],
      [3,5,4],
      [6,7,5],
      [4,5,7],
      [4,9,8],
      [8,3,4],
      [2,11,7],
      [10,7,11],
      [3,8,12],
      [12,0,3],
      [11,2,1],
      [1,13,11],
      [12,5,0],
      [5,12,14],
      [13,1,6],
      [6,15,13],
      [7,10,4],
      [9,4,10],
      [15,6,5],
      [5,14,15],
      [8,9,12],
      [14,12,9],
      [11,15,10],
      [15,11,13],
      [9,10,14],
      [15,14,10],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-0.201,-5.251],[3.948,-3.612]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,3.38,0.72],[4.46,6.33,0.58],[7.23,9.11,0.58],[10.01,11.88,0.58]],
    depth: 0.41,
    arch: 0.35,
    crown: 12.52,
    sill: true,
    ledge: 3.9,
  },
  {
    line: [[-3.947,3.593],[-0.201,-5.251]],
    margin: 0.44,
    bays: 4,
    entrance: -1,
    storeys: [[0.53,4.05,0.569],[5.13,7.34,0.569],[8.24,10.45,0.569]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "rozenstraat-4-amsterdam",
  name: "Rozenstraat 4 (Amsterdam)",
  description: "Rozenstraat 4 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 1 raamas.",
  references: ["https://t1.data.amsterdam.nl/panorama/2022/04/29/TMX7316010203-002550/pano_0000_000268/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004425?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
