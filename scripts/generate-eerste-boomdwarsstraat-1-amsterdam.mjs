// Eerste Boomdwarsstraat 1 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012172943",
  origin: [120782.53,488070.78],
  groundHeight: 43.566,
  groundSamplePoints: [[-3.987,-1.087],[-4.207,-0.249],[-3.767,-1.925],[-5.003,-1.354]],
  groundNapM: 0.576,
  parts: [
  {
    vertices: [
      [-3.121,0.944,-0.55],
      [2.187,2.426,-0.55],
      [3.157,-0.901,-0.55],
      [-2.24,-2.409,-0.55],
      [-2.681,-0.732,-0.55],
      [2.661,0.801,-0.55],
      [-3.121,0.944,9.466],
      [-2.681,-0.732,12.776],
      [2.187,2.426,9.449],
      [2.661,0.801,12.682],
      [-2.24,-2.409,9.608],
      [3.157,-0.901,9.438],
    ],
    faces: [
      [5,0,1],
      [4,5,2],
      [2,3,4],
      [0,5,4],
      [6,0,4],
      [4,7,6],
      [0,6,8],
      [8,1,0],
      [1,8,5],
      [9,5,8],
      [10,4,3],
      [4,10,7],
      [11,3,2],
      [3,11,10],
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
    line: [[-3.122,0.932],[-2.241,-2.42]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,3.8,0.72],[4.88,6.91,0.58],[7.81,9.84,0.58]],
    depth: 0.41,
    arch: 0,
    crown: 10.48,
    sill: true,
    ledge: 4.32,
    top: {"center":1.73,"width":2.39,"peak":15.42,"eave":10.33,"form":"tuit","depth":0.17},
  },
];

await canalBuilding(survey, facades, {
  slug: "eerste-boomdwarsstraat-1-amsterdam",
  name: "Eerste Boomdwarsstraat 1 (Amsterdam)",
  description: "Eerste Boomdwarsstraat 1 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_06-23-16_01891/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000002533?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
