// Oude Leliestraat 1 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012175929",
  origin: [121057.16,487528.73],
  groundHeight: 44.462,
  groundSamplePoints: [[1.772,3.947],[0.924,4.331],[2.619,3.563],[2.205,4.903]],
  groundNapM: 1.472,
  parts: [
  {
    vertices: [
      [0.509,-3.438,-0.55],
      [-2.913,-1.976,-0.55],
      [-0.481,3.494,-0.55],
      [-0.421,3.476,-0.55],
      [2.91,1.957,-0.55],
      [-2.913,-1.976,10.796],
      [0.509,-3.438,10.792],
      [-0.421,3.476,10.64],
      [-0.481,3.494,10.64],
      [2.91,1.957,10.638],
    ],
    faces: [
      [3,1,2],
      [0,3,4],
      [1,3,0],
      [6,1,0],
      [1,6,5],
      [2,8,7],
      [7,3,2],
      [8,2,1],
      [1,5,8],
      [3,7,9],
      [9,4,3],
      [4,9,0],
      [6,0,9],
      [8,5,7],
      [9,7,6],
      [6,7,5],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[2.91,1.949],[-0.481,3.485]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,3.85,0.72],[4.93,7.0,0.58],[7.9,9.97,0.58]],
    depth: 0.41,
    arch: 0,
    crown: 10.61,
    sill: true,
    ledge: 4.37,
  },
  {
    line: [[-2.914,-1.985],[0.509,-3.447]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,3.91,0.72],[4.99,7.1,0.58],[8.0,10.11,0.58]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "oude-leliestraat-1-amsterdam",
  name: "Oude Leliestraat 1 (Amsterdam)",
  description: "Oude Leliestraat 1 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 1 raamas.",
  references: ["https://t1.data.amsterdam.nl/panorama/2024/kempkes/Job_20250120_0926_Track11_Sphere_00018/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004762?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
