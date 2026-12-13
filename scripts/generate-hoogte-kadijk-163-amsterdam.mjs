// Hoogte Kadijk 163 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012170872",
  origin: [123210.12,486745.98],
  groundHeight: 45.703,
  groundSamplePoints: [[-3.927,-6.676],[-2.743,-7.337],[-5.11,-6.015],[-4.439,-7.593]],
  groundNapM: 2.713,
  parts: [
  {
    vertices: [
      [0.439,6.308,-0.55],
      [1.535,5.672,-0.55],
      [2.918,4.631,-0.55],
      [3.657,5.911,-0.55],
      [5.768,4.687,-0.55],
      [-0.904,-6.822,-0.55],
      [-5.415,-4.197,-0.55],
      [-5.464,-4.283,-0.55],
      [-5.639,-4.177,-0.55],
      [-2.993,-5.606,-0.55],
      [0.439,6.308,12.777],
      [-5.639,-4.177,12.712],
      [-5.464,-4.283,12.957],
      [-5.415,-4.197,12.958],
      [3.657,5.911,16.364],
      [2.918,4.631,16.359],
      [1.535,5.672,14.298],
      [-2.993,-5.606,16.319],
      [-0.904,-6.822,13.474],
      [5.768,4.687,13.491],
    ],
    faces: [
      [6,7,8],
      [6,0,1],
      [2,3,4],
      [2,5,9],
      [0,6,8],
      [5,2,4],
      [2,6,1],
      [6,2,9],
      [11,0,8],
      [0,11,10],
      [11,8,7],
      [7,12,11],
      [6,13,12],
      [12,7,6],
      [15,3,2],
      [3,15,14],
      [1,16,2],
      [15,2,16],
      [18,9,5],
      [9,18,17],
      [3,14,19],
      [19,4,3],
      [4,19,18],
      [18,5,4],
      [0,10,1],
      [16,1,10],
      [13,6,9],
      [9,17,13],
      [15,17,19],
      [19,14,15],
      [18,19,17],
      [13,17,15],
      [11,16,10],
      [13,11,12],
      [11,15,16],
      [15,11,13],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-5.635,-4.175],[-0.901,-6.82]],
    margin: 0.44,
    bays: 2,
    entrance: 0,
    storeys: [[0.79,4.09,0.586],[4.63,6.83,0.58],[7.73,9.93,0.58],[11.01,13.21,0.58]],
    depth: 0.41,
    arch: 0.35,
    crown: 13.95,
    sill: true,
    ledge: 4.35,
    top: {"center":2.71,"width":4.34,"peak":17.24,"eave":13.8,"form":"tuit","depth":0.17},
  },
];

await canalBuilding(survey, facades, {
  slug: "hoogte-kadijk-163-amsterdam",
  name: "Hoogte Kadijk 163 (Amsterdam)",
  description: "Hoogte Kadijk 163 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-19_07-14-50_00594/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000003592?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
