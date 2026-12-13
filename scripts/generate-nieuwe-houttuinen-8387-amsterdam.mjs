// Nieuwe Houttuinen 83–87 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012172843",
  origin: [120826.99,488611.02],
  groundHeight: 45.42,
  groundSamplePoints: [[1.567,3.9],[-0.07,5.43],[3.203,2.37],[2.284,4.667]],
  groundNapM: 2.43,
  parts: [
  {
    vertices: [
      [3.015,-1.109,-0.55],
      [5.52,-3.457,-0.55],
      [3.09,-6.048,-0.55],
      [-5.221,1.535,-0.55],
      [-4.02,2.819,-0.55],
      [-4.853,3.598,-0.55],
      [-2.628,5.977,-0.55],
      [3.918,-0.143,-0.55],
      [-5.221,1.535,5.734],
      [5.52,-3.457,5.726],
      [3.015,-1.109,5.725],
      [3.09,-6.048,5.739],
      [-4.853,3.598,5.727],
      [-4.02,2.819,5.728],
      [-2.628,5.977,5.715],
      [3.918,-0.143,5.72],
    ],
    faces: [
      [0,1,2],
      [0,3,4],
      [4,5,6],
      [4,7,0],
      [3,0,2],
      [7,4,6],
      [0,10,1],
      [9,1,10],
      [1,9,2],
      [11,2,9],
      [12,5,4],
      [4,13,12],
      [14,6,5],
      [5,12,14],
      [6,14,7],
      [15,7,14],
      [13,4,3],
      [3,8,13],
      [8,3,2],
      [2,11,8],
      [7,15,0],
      [10,0,15],
      [11,9,10],
      [13,8,10],
      [14,12,13],
      [10,15,13],
      [11,10,8],
      [14,13,15],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[3.09,-6.051],[5.519,-3.461]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,2.57,0.72],[3.76,5.05,0.65]],
    depth: 0.41,
    arch: 0,
    crown: 5.69,
    sill: false,
    ledge: 3.09,
  },
  {
    line: [[5.519,-3.461],[3.015,-1.112]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,2.57,0.72],[3.76,5.05,0.65]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "nieuwe-houttuinen-8387-amsterdam",
  name: "Nieuwe Houttuinen 83–87 (Amsterdam)",
  description: "Nieuwe Houttuinen 83–87 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 1 raamas.",
  references: ["https://t1.data.amsterdam.nl/panorama/2020/08/31/TMX7316010203-001900/pano_0000_000749/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000005454?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
