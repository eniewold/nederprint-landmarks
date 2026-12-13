// Westermarkt 80 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012174407",
  origin: [120726.48,487488.1],
  groundHeight: 44.686,
  groundSamplePoints: [[-0.192,-3.247],[-1.321,-3.181],[0.937,-3.313],[-0.253,-4.295]],
  groundNapM: 1.696,
  parts: [
  {
    vertices: [
      [2.146,-2.023,-0.55],
      [-2.37,-1.76,-0.55],
      [-2.148,2.038,-0.55],
      [2.368,1.774,-0.55],
      [2.146,-2.023,2.537],
      [2.368,1.774,2.909],
      [-2.148,2.038,2.897],
      [-2.37,-1.76,2.525],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [3,5,4],
      [4,0,3],
      [2,6,3],
      [5,3,6],
      [7,2,1],
      [2,7,6],
      [7,1,0],
      [0,4,7],
      [5,6,4],
      [7,4,6],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-2.372,-1.768],[2.145,-2.031]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,1.9,0.72]],
    depth: 0.41,
    arch: 0.35,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[-2.15,2.029],[-2.372,-1.768]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,1.93,0.72]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[2.145,-2.031],[2.366,1.766]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,1.94,0.72]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[2.366,1.766],[-2.15,2.029]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,2.19,0.72]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "westermarkt-80-amsterdam",
  name: "Westermarkt 80 (Amsterdam)",
  description: "Westermarkt 80 in Amsterdam. 4 uitgewerkte gevels. De eerste gevel heeft 1 raamas.",
  references: ["https://t1.data.amsterdam.nl/panorama/2024/kempkes/Job_20241216_0911_Track31_Sphere_00102/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004853?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
