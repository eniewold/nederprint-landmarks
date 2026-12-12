// Zeedijk 38 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012182708",
  origin: [121889.44,487598.93],
  groundHeight: 44.473,
  groundSamplePoints: [[-4.603,-0.064],[-4.676,-1.551],[-4.53,1.422],[-5.652,-0.013]],
  groundNapM: 1.483,
  parts: [
  {
    vertices: [
      [-3.109,2.846,-0.55],
      [3.688,3.023,-0.55],
      [2.798,-2.938,-0.55],
      [-3.4,-3.099,-0.55],
      [3.505,1.793,-0.55],
      [2.991,-1.65,-0.55],
      [-3.24,0.171,-0.55],
      [-3.109,2.846,10.738],
      [-3.24,0.171,14.565],
      [-3.4,-3.099,10.388],
      [3.688,3.023,10.431],
      [2.798,-2.938,10.492],
      [2.991,-1.65,12.134],
      [3.505,1.793,12.192],
      [1.964,0.188,14.5],
    ],
    faces: [
      [3,5,2],
      [5,3,6],
      [4,0,1],
      [5,6,4],
      [0,4,6],
      [7,0,6],
      [6,8,7],
      [9,6,3],
      [6,9,8],
      [0,7,10],
      [10,1,0],
      [9,3,2],
      [2,11,9],
      [5,12,11],
      [11,2,5],
      [1,10,4],
      [13,4,10],
      [4,13,12],
      [12,5,4],
      [9,14,8],
      [12,9,11],
      [14,9,12],
      [7,8,14],
      [13,10,7],
      [7,14,13],
      [13,14,12],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-3.109,2.842],[-3.4,-3.103]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,4.18,0.72],[5.26,7.6,0.58],[8.5,10.83,0.58]],
    depth: 0.36,
    arch: 0,
    crown: 11.47,
    sill: true,
    ledge: 4.7,
    top: {"center":2.98,"width":4.87,"peak":14.2,"eave":11.32,"form":"tuit","depth":0.17},
  },
];

await canalBuilding(survey, facades, {
  slug: "zeedijk-38-amsterdam",
  name: "Zeedijk 38",
  description: "De gevel aan de waterzijde is circa 5,95 m breed met tuitgevel. Het model heeft 3 vensterassen en 3 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2021/01/25/TMX7316010203-001981/pano_0000_000378/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
