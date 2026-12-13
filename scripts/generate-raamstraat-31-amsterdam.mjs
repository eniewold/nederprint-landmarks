// Raamstraat 31 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012169924",
  origin: [120518.02,486584.87],
  groundHeight: 43.712,
  groundSamplePoints: [[-2.212,4.072],[-0.83,4.814],[-3.593,3.33],[-2.709,4.997]],
  groundNapM: 0.722,
  parts: [
  {
    vertices: [
      [4.305,-1.425,-0.55],
      [-1.147,-4.355,-0.55],
      [-4.336,1.397,-0.55],
      [1.19,4.365,-0.55],
      [-1.147,-4.355,12.207],
      [4.305,-1.425,12.218],
      [1.19,4.365,12.289],
      [-4.336,1.397,12.277],
    ],
    faces: [
      [3,1,2],
      [1,3,0],
      [4,1,0],
      [0,5,4],
      [3,6,5],
      [5,0,3],
      [4,2,1],
      [2,4,7],
      [2,7,3],
      [6,3,7],
      [4,5,6],
      [6,7,4],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[1.19,4.367],[-4.336,1.399]],
    margin: 0.44,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,3.29,0.651],[4.37,6.18,0.58],[7.08,8.89,0.58],[9.79,11.6,0.58]],
    depth: 0.41,
    arch: 0.35,
    crown: 12.24,
    sill: true,
    ledge: 3.81,
  },
  {
    line: [[-1.147,-4.353],[4.304,-1.422]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,3.27,0.646],[4.35,6.14,0.58],[7.04,8.84,0.58],[9.74,11.53,0.58]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "raamstraat-31-amsterdam",
  name: "Raamstraat 31 (Amsterdam)",
  description: "Raamstraat 31 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2024/kempkes/Job_20241216_0911_Track17_Sphere_00024/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004609?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
