// Kalverstraat 138 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012175494",
  origin: [121199.09,486938.57],
  groundHeight: 44.513,
  groundSamplePoints: [[0.515,-4.828],[2.317,-4.161],[-1.287,-5.495],[0.879,-5.813]],
  groundNapM: 1.523,
  parts: [
  {
    vertices: [
      [4.327,-1.501,-0.55],
      [3.647,-2.238,-0.55],
      [-3.561,-4.906,-0.55],
      [-6.039,1.508,-0.55],
      [6.01,4.596,-0.55],
      [-4.691,-1.982,-0.55],
      [5.126,1.391,-0.55],
      [4.327,-1.501,10.665],
      [5.126,1.391,14.568],
      [3.647,-2.238,9.933],
      [-4.691,-1.982,14.912],
      [-3.561,-4.906,9.899],
      [-6.039,1.508,9.758],
      [6.01,4.596,10.72],
    ],
    faces: [
      [1,2,5],
      [6,3,4],
      [1,6,0],
      [6,5,3],
      [5,6,1],
      [6,8,7],
      [7,0,6],
      [0,7,9],
      [9,1,0],
      [11,5,2],
      [5,11,10],
      [12,3,5],
      [5,10,12],
      [3,12,4],
      [13,4,12],
      [4,13,6],
      [8,6,13],
      [11,2,1],
      [1,9,11],
      [9,10,11],
      [8,9,7],
      [9,8,10],
      [13,12,10],
      [10,8,13],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[4.33,-1.491],[6.013,4.607]],
    margin: 0.44,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,4.27,0.655],[5.35,7.78,0.58],[8.68,11.11,0.58]],
    depth: 0.41,
    arch: 0.35,
    crown: 11.75,
    sill: true,
    ledge: 4.79,
  },
  {
    line: [[-3.558,-4.896],[3.65,-2.228]],
    margin: 0.44,
    bays: 3,
    entrance: -1,
    storeys: [[0.53,3.9,0.586],[4.98,7.08,0.58],[7.98,10.09,0.58]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "kalverstraat-138-amsterdam",
  name: "Kalverstraat 138 (Amsterdam)",
  description: "Kalverstraat 138 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2024/kempkes/Job_20250120_0926_Track02_Sphere_00149/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000003948?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
