// Rembrandtplein 8 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012246529",
  origin: [121542.62,486572.16],
  groundHeight: 44.26,
  groundSamplePoints: [[0.153,-3.307],[1.135,-3.266],[-0.829,-3.349],[0.197,-4.356]],
  groundNapM: 1.27,
  parts: [
  {
    vertices: [
      [-2.062,1.874,-0.55],
      [1.865,2.041,-0.55],
      [2.061,-1.869,-0.55],
      [-1.866,-2.035,-0.55],
      [2.061,-1.869,2.909],
      [1.865,2.041,2.902],
      [-1.866,-2.035,2.942],
      [-2.062,1.874,2.935],
    ],
    faces: [
      [3,1,2],
      [1,3,0],
      [1,5,2],
      [4,2,5],
      [4,3,2],
      [3,4,6],
      [7,0,3],
      [3,6,7],
      [0,7,5],
      [5,1,0],
      [6,4,5],
      [5,7,6],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-1.867,-2.041],[2.06,-1.876]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,2.24,0.72]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[1.865,2.034],[-2.062,1.868]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,2.23,0.72]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[2.06,-1.876],[1.865,2.034]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,2.23,0.72]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[-2.062,1.868],[-1.867,-2.041]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,2.25,0.72]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "rembrandtplein-8-amsterdam",
  name: "Rembrandtplein 8 (Amsterdam)",
  description: "Rembrandtplein 8 in Amsterdam. 4 uitgewerkte gevels. De eerste gevel heeft 1 raamas.",
  references: ["https://t1.data.amsterdam.nl/panorama/2024/kempkes/Job_20250131_0919_Track03_Sphere_00021/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004645?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
