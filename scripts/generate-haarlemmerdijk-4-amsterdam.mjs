// Haarlemmerdijk 4 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012176174",
  origin: [121083.85,488324.45],
  groundHeight: 45.361,
  groundSamplePoints: [[-3.673,-3.952],[-2.886,-4.697],[-4.461,-3.207],[-4.395,-4.714]],
  groundNapM: 2.371,
  parts: [
  {
    vertices: [
      [1.156,4.436,-0.55],
      [4.307,1.458,-0.55],
      [-1.172,-4.449,-0.55],
      [-1.511,-4.159,-0.55],
      [-1.431,-4.09,-0.55],
      [-4.32,-1.469,-0.55],
      [-2.664,-2.972,-0.55],
      [2.469,3.195,-0.55],
      [-2.664,-2.972,9.845],
      [-1.431,-4.09,7.48],
      [-4.32,-1.469,6.521],
      [-1.172,-4.449,6.87],
      [4.307,1.458,6.211],
      [1.156,4.436,7.117],
      [2.469,3.195,9.799],
      [-1.511,-4.159,7.505],
    ],
    faces: [
      [2,3,4],
      [7,6,5],
      [5,0,7],
      [4,1,2],
      [6,7,4],
      [1,4,7],
      [9,6,4],
      [6,9,8],
      [10,5,6],
      [6,8,10],
      [1,12,2],
      [11,2,12],
      [10,0,5],
      [0,10,13],
      [7,14,12],
      [12,1,7],
      [3,15,9],
      [9,4,3],
      [11,3,2],
      [3,11,15],
      [0,13,7],
      [14,7,13],
      [14,8,12],
      [11,12,9],
      [9,15,11],
      [9,12,8],
      [14,13,10],
      [10,8,14],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-4.32,-1.481],[-1.171,-4.461]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,4.06,0.72],[5.14,6.89,0.58]],
    depth: 0.41,
    arch: 0.35,
    crown: 7.53,
    sill: true,
    ledge: 4.58,
    top: {"center":2.17,"width":3.26,"peak":9.92,"eave":7.38,"form":"tuit","depth":0.17},
  },
];

await canalBuilding(survey, facades, {
  slug: "haarlemmerdijk-4-amsterdam",
  name: "Haarlemmerdijk 4 (Amsterdam)",
  description: "Haarlemmerdijk 4 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://t1.data.amsterdam.nl/panorama/2024/kempkes/Job_20241211_1256_Track12_Sphere_00662/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000003780?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
