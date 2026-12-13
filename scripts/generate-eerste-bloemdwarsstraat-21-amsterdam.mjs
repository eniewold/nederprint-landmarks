// Eerste Bloemdwarsstraat 21 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012172771",
  origin: [120580.98,487463.74],
  groundHeight: 43.413,
  groundSamplePoints: [[-4.252,-1.552],[-4.747,-0.21],[-3.757,-2.894],[-5.237,-1.915]],
  groundNapM: 0.423,
  parts: [
  {
    vertices: [
      [3.976,-1.596,-0.55],
      [-1.992,-3.779,-0.55],
      [-3.972,1.589,-0.55],
      [1.979,3.766,-0.55],
      [3.769,-1.04,-0.55],
      [-2.975,-1.113,-0.55],
      [2.069,3.524,-0.55],
      [-3.972,1.589,8.262],
      [-2.975,-1.113,13.147],
      [-1.992,-3.779,8.483],
      [1.979,3.766,8.508],
      [3.976,-1.596,8.188],
      [3.769,-1.04,9.163],
      [2.069,3.524,8.944],
      [0.899,0.416,13.128],
    ],
    faces: [
      [4,0,1],
      [6,2,3],
      [5,6,4],
      [4,1,5],
      [2,6,5],
      [7,2,5],
      [5,8,7],
      [9,5,1],
      [5,9,8],
      [2,7,3],
      [10,3,7],
      [11,1,0],
      [1,11,9],
      [6,13,4],
      [12,4,13],
      [4,12,11],
      [11,0,4],
      [3,10,6],
      [13,6,10],
      [13,14,12],
      [9,12,14],
      [14,8,9],
      [12,9,11],
      [8,14,13],
      [10,7,13],
      [8,13,7],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-3.975,1.599],[-1.996,-3.769]],
    margin: 0.44,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,3.3,0.612],[4.38,6.07,0.58],[6.97,8.66,0.58]],
    depth: 0.41,
    arch: 0,
    crown: 9.3,
    sill: true,
    ledge: 3.82,
  },
  {
    line: [[3.973,-1.586],[1.976,3.776]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,3.31,0.612],[4.39,6.08,0.58],[6.98,8.68,0.58]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "eerste-bloemdwarsstraat-21-amsterdam",
  name: "Eerste Bloemdwarsstraat 21 (Amsterdam)",
  description: "Eerste Bloemdwarsstraat 21 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2024/kempkes/Job_20241216_0911_Track09_Sphere_00086/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000002531?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
