// Blankenstraat 67 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012185497",
  origin: [123767.38,486912.35],
  groundHeight: 44.054,
  groundSamplePoints: [[3.737,-3.783],[2.997,-4.528],[4.478,-3.038],[4.482,-4.523]],
  groundNapM: 1.064,
  parts: [
  {
    vertices: [
      [-4.275,1.349,-0.55],
      [-1.295,4.311,-0.55],
      [4.261,-1.339,-0.55],
      [1.3,-4.32,-0.55],
      [-1.295,4.311,8.773],
      [-4.275,1.349,8.766],
      [4.261,-1.339,8.768],
      [1.3,-4.32,8.761],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [0,5,1],
      [4,1,5],
      [1,4,6],
      [6,2,1],
      [7,0,3],
      [0,7,5],
      [2,6,7],
      [7,3,2],
      [4,5,6],
      [7,6,5],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[1.299,-4.321],[4.261,-1.341]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,2.69,0.72],[3.88,5.48,0.65],[6.49,8.08,0.65]],
    depth: 0.41,
    arch: 0,
    crown: 8.72,
    sill: false,
    ledge: 3.21,
  },
  {
    line: [[-1.295,4.309],[-4.276,1.347]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,2.7,0.72],[3.89,5.48,0.65],[6.49,8.09,0.65]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "blankenstraat-67-amsterdam",
  name: "Blankenstraat 67 (Amsterdam)",
  description: "Blankenstraat 67 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 1 raamas.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-10-01_07-53-31_00074/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000002951?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
