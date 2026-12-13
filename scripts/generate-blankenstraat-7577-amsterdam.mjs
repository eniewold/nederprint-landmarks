// Blankenstraat 75–77 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012185574",
  origin: [123781.56,486926.94],
  groundHeight: 44.084,
  groundSamplePoints: [[4.012,-3.975],[3.296,-4.687],[4.728,-3.262],[4.753,-4.719]],
  groundNapM: 1.094,
  parts: [
  {
    vertices: [
      [1.628,-4.441,-0.55],
      [-4.754,2.045,-0.55],
      [-3.285,3.504,-0.55],
      [-2.502,2.709,-0.55],
      [-1.104,4.097,-0.55],
      [4.492,-1.591,-0.55],
      [-1.262,-1.504,-0.55],
      [1.684,1.263,-0.55],
      [-2.502,2.709,12.792],
      [-3.285,3.504,11.652],
      [-1.104,4.097,12.664],
      [-4.754,2.045,11.787],
      [-1.262,-1.504,16.874],
      [1.684,1.263,16.727],
      [1.628,-4.441,13.133],
      [4.492,-1.591,13.092],
    ],
    faces: [
      [3,1,2],
      [3,4,7],
      [7,5,0],
      [1,3,6],
      [6,7,0],
      [7,6,3],
      [2,9,3],
      [8,3,9],
      [3,8,10],
      [10,4,3],
      [11,1,6],
      [6,12,11],
      [1,11,9],
      [9,2,1],
      [4,10,7],
      [13,7,10],
      [15,0,5],
      [0,15,14],
      [7,13,15],
      [15,5,7],
      [14,6,0],
      [6,14,12],
      [9,11,8],
      [13,10,8],
      [12,8,11],
      [12,13,8],
      [15,13,14],
      [12,14,13],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[1.628,-4.443],[4.492,-1.593]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,3.7,0.72],[4.78,6.89,0.58],[7.79,9.89,0.58],[10.79,12.9,0.58]],
    depth: 0.41,
    arch: 0,
    crown: 13.54,
    sill: true,
    ledge: 4.22,
  },
];

await canalBuilding(survey, facades, {
  slug: "blankenstraat-7577-amsterdam",
  name: "Blankenstraat 75–77 (Amsterdam)",
  description: "Blankenstraat 75–77 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-10-01_07-53-31_00070/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000002951?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
