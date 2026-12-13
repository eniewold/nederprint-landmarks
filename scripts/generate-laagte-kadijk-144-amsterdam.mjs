// Laagte Kadijk 144 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012181544",
  origin: [122824.25,486885.88],
  groundHeight: 43.764,
  groundSamplePoints: [[3.301,5.713],[2.016,6.462],[4.586,4.964],[3.83,6.62]],
  groundNapM: 0.774,
  parts: [
  {
    vertices: [
      [-0.048,-6.024,-0.55],
      [-5.201,-3.057,-0.55],
      [0.049,6.042,-0.55],
      [5.19,3.047,-0.55],
      [-5.201,-3.057,15.89],
      [-0.048,-6.024,15.868],
      [5.19,3.047,15.499],
      [0.049,6.042,15.52],
    ],
    faces: [
      [3,1,2],
      [1,3,0],
      [5,1,0],
      [1,5,4],
      [3,6,0],
      [5,0,6],
      [7,2,1],
      [1,4,7],
      [2,7,6],
      [6,3,2],
      [4,5,6],
      [6,7,4],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[5.192,3.049],[0.051,6.044]],
    margin: 0.44,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,2.93,0.629],[4.12,6.04,0.629],[7.05,8.98,0.629],[9.99,11.91,0.629],[12.92,14.84,0.629]],
    depth: 0.41,
    arch: 0,
    crown: 15.48,
    sill: false,
    ledge: 3.45,
  },
  {
    line: [[-5.199,-3.055],[-0.046,-6.023]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,3.0,0.629],[4.19,6.18,0.629],[7.19,9.18,0.629],[10.19,12.18,0.629],[13.19,15.18,0.629]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "laagte-kadijk-144-amsterdam",
  name: "Laagte Kadijk 144 (Amsterdam)",
  description: "Laagte Kadijk 144 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-19_06-21-49_01684/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004114?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
