// Elandsstraat 86 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012169884",
  origin: [120473.1,487068.86],
  groundHeight: 43.654,
  groundSamplePoints: [[1.99,-4.311],[0.997,-4.778],[2.983,-3.845],[2.437,-5.261]],
  groundNapM: 0.664,
  parts: [
  {
    vertices: [
      [-3.601,1.877,-0.55],
      [0.867,4.019,-0.55],
      [3.403,-2.169,-0.55],
      [-0.57,-4.035,-0.55],
      [1.518,-3.054,-0.55],
      [-1.25,3.003,-0.55],
      [2.629,-0.28,-0.55],
      [2.629,-0.28,10.189],
      [2.629,-0.28,11.5],
      [1.286,-1.444,11.768],
      [0.925,-1.757,11.841],
      [0.925,-1.757,12.192],
      [-1.25,3.003,12.015],
      [-3.601,1.877,9.122],
      [0.867,4.019,11.624],
      [-0.57,-4.035,9.234],
      [3.403,-2.169,10.144],
      [1.518,-3.054,11.793],
      [1.518,-3.054,12.107],
    ],
    faces: [
      [5,3,0],
      [5,1,6],
      [6,2,4],
      [3,5,4],
      [5,6,4],
      [7,8,9],
      [11,9,10],
      [0,13,5],
      [12,5,13],
      [5,12,14],
      [14,1,5],
      [1,14,7],
      [7,6,1],
      [8,7,14],
      [13,0,3],
      [3,15,13],
      [6,7,16],
      [16,2,6],
      [15,3,4],
      [4,17,15],
      [16,4,2],
      [17,16,18],
      [4,16,17],
      [18,10,17],
      [10,18,11],
      [10,9,12],
      [14,12,8],
      [9,8,12],
      [13,15,10],
      [10,12,13],
      [17,10,15],
      [16,7,9],
      [11,18,9],
      [16,9,18],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-0.57,-4.023],[3.402,-2.156]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,3.2,0.72],[4.39,6.5,0.65],[7.51,9.61,0.65]],
    depth: 0.41,
    arch: 0,
    crown: 10.25,
    sill: false,
    ledge: 3.72,
  },
];

await canalBuilding(survey, facades, {
  slug: "elandsstraat-86-amsterdam",
  name: "Elandsstraat 86 (Amsterdam)",
  description: "Elandsstraat 86 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://t1.data.amsterdam.nl/panorama/2019/13/08/TMX7316010203-001541/pano_0001_000411/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000002819?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
