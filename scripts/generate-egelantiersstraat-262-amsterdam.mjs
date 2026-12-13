// Egelantiersstraat 262 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012174437",
  origin: [120362.06,487680.87],
  groundHeight: 43.558,
  groundSamplePoints: [[-1.134,3.402],[0.763,4.033],[-3.032,2.77],[-1.466,4.398]],
  groundNapM: 0.568,
  parts: [
  {
    vertices: [
      [-4.5,0.847,-0.55],
      [3.09,3.373,-0.55],
      [4.499,-0.873,-0.55],
      [-3.093,-3.402,-0.55],
      [3.09,3.373,8.068],
      [-4.5,0.847,8.068],
      [4.499,-0.873,8.079],
      [-3.093,-3.402,8.079],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [0,5,4],
      [4,1,0],
      [1,4,2],
      [6,2,4],
      [5,0,3],
      [3,7,5],
      [7,3,2],
      [2,6,7],
      [4,5,6],
      [7,6,5],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-3.097,-3.391],[4.496,-0.863]],
    margin: 0.44,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,2.47,0.604],[3.66,5.02,0.604],[6.03,7.4,0.604]],
    depth: 0.41,
    arch: 0,
    crown: 8.04,
    sill: false,
    ledge: 2.99,
  },
  {
    line: [[3.087,3.384],[-4.503,0.858]],
    margin: 0.44,
    bays: 3,
    entrance: -1,
    storeys: [[0.53,2.46,0.604],[3.65,5.02,0.604],[6.03,7.39,0.604]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "egelantiersstraat-262-amsterdam",
  name: "Egelantiersstraat 262 (Amsterdam)",
  description: "Egelantiersstraat 262 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 3 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_07-31-54_00803/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000002804?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
