// Reguliersdwarsstraat 35 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012168478",
  origin: [121175.14,486633.8],
  groundHeight: 43.774,
  groundSamplePoints: [[-2.303,-7.993],[-3.548,-7.702],[-1.058,-8.284],[-2.542,-9.016]],
  groundNapM: 0.784,
  parts: [
  {
    vertices: [
      [-0.396,7.413,-0.55],
      [4.402,6.009,-0.55],
      [3.886,4.052,-0.55],
      [0.495,-7.255,-0.55],
      [-4.484,-6.092,-0.55],
      [2.145,6.669,-0.55],
      [-1.976,-6.678,-0.55],
      [0.495,-7.255,6.376],
      [3.886,4.052,6.906],
      [-1.976,-6.678,10.821],
      [4.402,6.009,7.118],
      [-0.396,7.413,6.688],
      [-4.484,-6.092,6.39],
      [2.145,6.669,11.249],
    ],
    faces: [
      [5,1,2],
      [2,3,6],
      [2,4,0],
      [0,5,2],
      [4,2,6],
      [2,8,7],
      [7,3,2],
      [7,6,3],
      [6,7,9],
      [1,10,8],
      [8,2,1],
      [12,0,4],
      [0,12,11],
      [12,4,6],
      [6,9,12],
      [5,13,10],
      [10,1,5],
      [0,11,5],
      [13,5,11],
      [12,13,11],
      [13,12,9],
      [8,10,13],
      [9,7,8],
      [8,13,9],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-4.486,-6.097],[0.494,-7.26]],
    margin: 0.44,
    bays: 2,
    entrance: 0,
    storeys: [[0.53,3.93,0.556],[5.01,6.69,0.556]],
    depth: 0.41,
    arch: 0.35,
    crown: 7.33,
    sill: true,
    ledge: 4.45,
    top: {"center":2.56,"width":4.03,"peak":10.73,"eave":7.18,"form":"tuit","depth":0.17},
  },
];

await canalBuilding(survey, facades, {
  slug: "reguliersdwarsstraat-35-amsterdam",
  name: "Reguliersdwarsstraat 35 (Amsterdam)",
  description: "Reguliersdwarsstraat 35 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2022/04/25/TMX7316010203-002542/pano_0002_000054/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004628?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
