// Spui 28 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012175505",
  origin: [121055.22,486860.77],
  groundHeight: 44.474,
  groundSamplePoints: [[3.556,2.076],[4.077,1.121],[3.035,3.032],[4.478,2.579]],
  groundNapM: 1.484,
  parts: [
  {
    vertices: [
      [-3.372,0.571,-0.55],
      [1.329,3.326,-0.55],
      [3.411,-0.497,-0.55],
      [-1.323,-3.411,-0.55],
      [-2.268,-1.573,-0.55],
      [2.439,1.288,-0.55],
      [-3.372,0.571,10.689],
      [-2.268,-1.573,14.381],
      [1.329,3.326,10.837],
      [2.439,1.288,14.396],
      [-1.323,-3.411,10.973],
      [3.411,-0.497,11.038],
    ],
    faces: [
      [5,0,1],
      [4,5,2],
      [2,3,4],
      [0,5,4],
      [6,0,4],
      [4,7,6],
      [0,6,1],
      [8,1,6],
      [1,8,5],
      [9,5,8],
      [10,4,3],
      [4,10,7],
      [10,3,2],
      [2,11,10],
      [5,9,11],
      [11,2,5],
      [6,7,8],
      [9,8,7],
      [10,9,7],
      [9,10,11],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[3.412,-0.481],[1.329,3.342]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,4.33,0.72],[5.41,7.89,0.58],[8.79,11.28,0.58]],
    depth: 0.41,
    arch: 0.35,
    crown: 11.92,
    sill: true,
    ledge: 4.85,
    top: {"center":2.18,"width":3.27,"peak":14.31,"eave":11.77,"form":"tuit","depth":0.17},
  },
];

await canalBuilding(survey, facades, {
  slug: "spui-28-amsterdam",
  name: "Spui 28 (Amsterdam)",
  description: "Spui 28 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-16_04-42-37_01352/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000005004?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
