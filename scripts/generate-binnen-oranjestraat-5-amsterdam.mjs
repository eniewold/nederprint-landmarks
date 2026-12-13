// Binnen Oranjestraat 5 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012177655",
  origin: [120962.53,488381.66],
  groundHeight: 43.77,
  groundSamplePoints: [[3.464,-3.324],[2.798,-4.018],[4.13,-2.629],[4.221,-4.05]],
  groundNapM: 0.78,
  parts: [
  {
    vertices: [
      [-3.822,1.01,-0.55],
      [-1.163,3.794,-0.55],
      [3.822,-0.989,-0.55],
      [1.158,-3.766,-0.55],
      [-2.477,2.417,-0.55],
      [1.344,1.39,-0.55],
      [2.685,-2.175,-0.55],
      [-1.163,3.794,8.301],
      [-2.477,2.417,8.632],
      [-0.717,0.852,9.414],
      [-0.717,0.852,8.566],
      [-2.477,2.417,9.432],
      [1.344,1.39,6.528],
      [1.344,1.39,8.227],
      [-0.031,1.031,8.453],
      [-3.822,1.01,6.803],
      [1.158,-3.766,6.397],
      [3.822,-0.989,6.71],
      [2.685,-2.175,9.378],
    ],
    faces: [
      [4,1,5],
      [5,2,6],
      [5,3,0],
      [0,4,5],
      [3,5,6],
      [7,1,4],
      [4,8,7],
      [8,11,9],
      [9,10,8],
      [12,13,14],
      [9,14,10],
      [16,0,3],
      [0,16,15],
      [1,7,12],
      [12,5,1],
      [13,12,7],
      [5,12,2],
      [17,2,12],
      [15,4,0],
      [8,15,11],
      [4,15,8],
      [6,18,16],
      [16,3,6],
      [2,17,6],
      [18,6,17],
      [10,14,7],
      [7,8,10],
      [13,7,14],
      [16,18,9],
      [9,11,15],
      [15,16,9],
      [14,9,18],
      [17,12,18],
      [14,18,12],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-1.163,3.782],[-3.821,0.998]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.81,3.0,0.72],[4.08,5.36,0.58],[6.26,7.55,0.58]],
    depth: 0.41,
    arch: 0,
    crown: 7.91,
    sill: true,
    ledge: 3.24,
  },
  {
    line: [[1.157,-3.778],[3.822,-1.0]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,4.05,0.72],[5.13,6.87,0.58]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "binnen-oranjestraat-5-amsterdam",
  name: "Binnen Oranjestraat 5 (Amsterdam)",
  description: "Binnen Oranjestraat 5 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 1 raamas.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-17_08-04-10_02375/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000002942?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
