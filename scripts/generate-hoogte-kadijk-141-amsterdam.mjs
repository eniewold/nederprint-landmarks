// Hoogte Kadijk 141 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012180621",
  origin: [123075.27,486823.99],
  groundHeight: 45.63,
  groundSamplePoints: [[-3.861,-6.359],[-4.85,-5.781],[-2.872,-6.938],[-4.391,-7.266]],
  groundNapM: 2.64,
  parts: [
  {
    vertices: [
      [-1.203,-6.353,-0.55],
      [-5.16,-4.039,-0.55],
      [0.233,5.181,-0.55],
      [2.176,4.045,-0.55],
      [3.51,6.328,-0.55],
      [5.525,5.149,-0.55],
      [3.2,5.797,-0.55],
      [4.42,3.261,-0.55],
      [-5.16,-4.039,14.187],
      [-1.203,-6.353,14.153],
      [4.42,3.261,12.057],
      [5.525,5.149,11.979],
      [4.42,3.261,14.01],
      [2.557,3.827,12.082],
      [2.557,3.827,14.03],
      [0.233,5.181,14.05],
      [3.51,6.328,11.99],
      [3.2,5.797,12.012],
      [2.176,4.045,14.033],
      [3.2,5.797,14.007],
    ],
    faces: [
      [6,4,5],
      [3,0,1],
      [1,2,3],
      [7,6,5],
      [0,3,7],
      [6,7,3],
      [9,1,0],
      [1,9,8],
      [5,11,7],
      [10,7,11],
      [13,14,12],
      [12,10,13],
      [15,2,1],
      [1,8,15],
      [10,12,9],
      [0,7,10],
      [10,9,0],
      [4,16,11],
      [11,5,4],
      [16,4,6],
      [6,17,16],
      [2,15,18],
      [18,3,2],
      [17,6,3],
      [17,18,19],
      [18,17,3],
      [17,19,13],
      [14,13,19],
      [9,12,14],
      [15,8,18],
      [14,19,18],
      [9,18,8],
      [9,14,18],
      [11,16,17],
      [13,10,17],
      [11,17,10],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-5.158,-4.037],[-1.201,-6.351]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.71,4.07,0.72],[4.68,6.92,0.58],[7.82,10.06,0.58],[10.96,13.2,0.58]],
    depth: 0.41,
    arch: 0,
    crown: 14.12,
    sill: true,
    ledge: 4.4,
  },
];

await canalBuilding(survey, facades, {
  slug: "hoogte-kadijk-141-amsterdam",
  name: "Hoogte Kadijk 141 (Amsterdam)",
  description: "Hoogte Kadijk 141 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-19_07-14-50_00625/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000003592?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
