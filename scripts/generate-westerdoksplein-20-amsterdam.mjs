// Westerdoksplein 20 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012175212",
  origin: [121306.01,488472.92],
  groundHeight: 43.353,
  groundSamplePoints: [[20.943,2.245],[19.935,0.578]],
  groundNapM: 0.363,
  parts: [
  {
    vertices: [
      [18.497,3.813,-0.55],
      [18.665,-2.743,-0.55],
      [-18.535,-3.814,-0.55],
      [-18.692,2.72,-0.55],
      [-18.535,-3.814,9.038],
      [18.665,-2.743,9.096],
      [-18.692,2.72,9.044],
      [18.497,3.813,9.102],
    ],
    faces: [
      [3,1,2],
      [1,3,0],
      [4,2,1],
      [1,5,4],
      [4,3,2],
      [3,4,6],
      [3,6,0],
      [7,0,6],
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
    line: [[18.501,3.822],[-18.689,2.729]],
    margin: 0.44,
    bays: 13,
    entrance: 6,
    storeys: [[0.53,2.79,0.664],[3.98,5.67,0.65],[6.68,8.37,0.65]],
    depth: 0.41,
    arch: 0,
    crown: 9.01,
    sill: false,
    ledge: 3.31,
  },
  {
    line: [[-18.531,-3.806],[18.67,-2.735]],
    margin: 0.44,
    bays: 13,
    entrance: -1,
    storeys: [[0.53,2.79,0.664],[3.98,5.67,0.65],[6.68,8.37,0.65]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[18.67,-2.735],[18.501,3.822]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,2.81,0.669],[4.0,5.7,0.65],[6.71,8.42,0.65]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[-18.689,2.729],[-18.531,-3.806]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,2.79,0.668],[3.98,5.66,0.65],[6.67,8.36,0.65]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "westerdoksplein-20-amsterdam",
  name: "Westerdoksplein 20 (Amsterdam)",
  description: "Westerdoksplein 20 in Amsterdam. 4 uitgewerkte gevels. De eerste gevel heeft 13 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2024/kempkes/Job_20241121_0951_Track04_Sphere_00004/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000002192?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
