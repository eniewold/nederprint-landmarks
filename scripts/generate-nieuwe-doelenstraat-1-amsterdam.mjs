// Nieuwe Doelenstraat 1 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012571527",
  origin: [121427.15,486773.84],
  groundHeight: 44.405,
  groundSamplePoints: [[2.403,-3.566],[3.546,-2.842],[1.26,-4.291],[2.965,-4.453]],
  groundNapM: 1.415,
  parts: [
  {
    vertices: [
      [3.966,-0.973,-0.55],
      [-0.605,-3.871,-0.55],
      [-3.799,1.057,-0.55],
      [0.313,3.896,-0.55],
      [1.014,-2.844,-0.55],
      [-1.613,2.566,-0.55],
      [2.155,-2.121,-0.55],
      [-0.605,-3.871,13.816],
      [1.014,-2.844,16.718],
      [3.966,-0.973,14.07],
      [0.313,3.896,14.401],
      [-3.799,1.057,14.147],
      [-1.613,2.566,18.174],
      [1.372,-1.574,18.054],
      [1.372,-1.574,17.882],
      [2.155,-2.121,16.776],
      [2.155,-2.121,17.525],
      [1.372,-1.574,18.269],
      [1.208,-1.459,18.166],
      [1.088,-2.226,17.349],
    ],
    faces: [
      [4,1,2],
      [6,3,0],
      [5,6,4],
      [4,2,5],
      [3,6,5],
      [7,1,4],
      [4,8,7],
      [3,10,9],
      [9,0,3],
      [7,2,1],
      [2,7,11],
      [5,12,10],
      [10,3,5],
      [16,14,15],
      [14,16,13],
      [9,6,0],
      [15,9,16],
      [6,9,15],
      [8,4,6],
      [6,15,8],
      [13,18,17],
      [13,17,19],
      [19,14,13],
      [2,11,5],
      [12,5,11],
      [15,19,8],
      [19,15,14],
      [9,10,12],
      [13,16,9],
      [12,18,9],
      [13,9,18],
      [8,11,7],
      [11,8,19],
      [19,17,18],
      [11,18,12],
      [11,19,18],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-0.606,-3.875],[3.966,-0.977]],
    margin: 0.44,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,4.1,0.585],[5.18,7.59,0.58],[8.49,10.9,0.58],[11.8,14.21,0.58]],
    depth: 0.41,
    arch: 0,
    crown: 14.85,
    sill: true,
    ledge: 4.62,
    top: {"center":2.71,"width":4.33,"peak":18.0,"eave":14.7,"form":"tuit","depth":0.17},
  },
];

await canalBuilding(survey, facades, {
  slug: "nieuwe-doelenstraat-1-amsterdam",
  name: "Nieuwe Doelenstraat 1 (Amsterdam)",
  description: "Nieuwe Doelenstraat 1 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_03-29-47_03304/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000003904?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
