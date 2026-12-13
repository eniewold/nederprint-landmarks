// Utrechtsestraat 23 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012178960",
  origin: [121681.59,486438.76],
  groundHeight: 44.54,
  groundSamplePoints: [[-3.769,-0.932],[-4.012,0.047],[-3.525,-1.911],[-4.788,-1.185]],
  groundNapM: 1.55,
  parts: [
  {
    vertices: [
      [2.959,-1.392,-0.55],
      [-1.971,-2.575,-0.55],
      [-2.945,1.339,-0.55],
      [1.926,2.6,-0.55],
      [0.395,2.203,-0.55],
      [1.381,-1.77,-0.55],
      [1.926,2.6,12.256],
      [0.395,2.203,15.643],
      [-2.945,1.339,15.368],
      [2.959,-1.392,12.215],
      [-1.971,-2.575,15.414],
      [1.381,-1.77,15.689],
    ],
    faces: [
      [5,3,0],
      [5,1,2],
      [3,5,4],
      [4,5,2],
      [4,7,6],
      [6,3,4],
      [2,8,4],
      [7,4,8],
      [3,6,9],
      [9,0,3],
      [8,2,1],
      [1,10,8],
      [9,5,0],
      [5,9,11],
      [10,1,5],
      [5,11,10],
      [6,7,9],
      [11,9,7],
      [7,8,11],
      [10,11,8],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-2.945,1.351],[-1.972,-2.564]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,3.33,0.72],[4.41,6.32,0.58],[7.22,9.13,0.58],[10.03,11.93,0.58],[12.83,14.74,0.58]],
    depth: 0.41,
    arch: 0,
    crown: 15.38,
    sill: true,
    ledge: 3.85,
  },
];

await canalBuilding(survey, facades, {
  slug: "utrechtsestraat-23-amsterdam",
  name: "Utrechtsestraat 23 (Amsterdam)",
  description: "Utrechtsestraat 23 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-19_03-28-47_02087/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000005179?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
