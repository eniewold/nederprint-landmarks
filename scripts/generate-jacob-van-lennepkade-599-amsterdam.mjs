// Jacob van Lennepkade 599 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012206056",
  origin: [119328.72,486237.43],
  groundHeight: 44.399,
  groundSamplePoints: [[-3.436,0.379],[2.298,2.56]],
  groundNapM: 1.409,
  parts: [
  {
    vertices: [
      [1.939,0.678,-0.55],
      [2.161,-0.961,-0.55],
      [-0.93,-2.202,-0.55],
      [-1.93,-0.722,-0.55],
      [-2.152,0.965,-0.55],
      [0.931,2.158,-0.55],
      [2.161,-0.961,3.225],
      [1.939,0.678,3.263],
      [-0.93,-2.202,3.222],
      [-2.152,0.965,3.302],
      [-1.93,-0.722,3.263],
      [0.931,2.158,3.304],
    ],
    faces: [
      [3,1,2],
      [5,3,4],
      [3,5,0],
      [1,3,0],
      [0,7,6],
      [6,1,0],
      [8,2,1],
      [1,6,8],
      [10,4,3],
      [4,10,9],
      [4,9,5],
      [11,5,9],
      [8,3,2],
      [3,8,10],
      [5,11,7],
      [7,0,5],
      [8,6,10],
      [9,10,11],
      [7,11,10],
      [7,10,6],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[0.93,2.17],[-2.153,0.977]],
    margin: 0.24,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,2.62,0.72]],
    depth: 0.36,
    arch: 0.35,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "jacob-van-lennepkade-599-amsterdam",
  name: "Jacob van Lennepkade 599",
  description: "De gevel aan de waterzijde is circa 3,31 m breed. Het model heeft 1 vensteras en 1 bouwlaag aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2021/01/25/TMX7316010203-001979/pano_0001_000067/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
