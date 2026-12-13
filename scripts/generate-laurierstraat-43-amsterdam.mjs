// Laurierstraat 43 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012168599",
  origin: [120554.38,487268.52],
  groundHeight: 43.803,
  groundSamplePoints: [[-2.931,7.17],[-1.634,7.682],[-4.229,6.658],[-3.317,8.147]],
  groundNapM: 0.813,
  parts: [
  {
    vertices: [
      [5.021,-4.869,-0.55],
      [-0.138,-6.994,-0.55],
      [-5.03,4.876,-0.55],
      [0.159,6.927,-0.55],
      [-0.138,-6.994,11.216],
      [5.021,-4.869,11.237],
      [0.159,6.927,11.209],
      [-5.03,4.876,11.187],
    ],
    faces: [
      [3,1,2],
      [1,3,0],
      [4,1,0],
      [0,5,4],
      [3,6,0],
      [5,0,6],
      [7,2,1],
      [1,4,7],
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
    line: [[0.159,6.939],[-5.03,4.89]],
    margin: 0.44,
    bays: 2,
    entrance: 1,
    storeys: [[0.81,2.89,0.6],[4.05,5.61,0.6],[6.65,8.22,0.6],[9.23,10.79,0.6]],
    depth: 0.41,
    arch: 0,
    crown: 11.15,
    sill: false,
    ledge: 3.13,
  },
  {
    line: [[-0.138,-6.98],[5.021,-4.855]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,2.61,0.6],[3.8,5.37,0.6],[6.38,7.96,0.6],[8.97,10.54,0.6]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "laurierstraat-43-amsterdam",
  name: "Laurierstraat 43 (Amsterdam)",
  description: "Laurierstraat 43 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_08-35-58_01503/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004137?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
