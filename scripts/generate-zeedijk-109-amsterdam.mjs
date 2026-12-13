// Zeedijk 109 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012172003",
  origin: [121847.27,487429.21],
  groundHeight: 44.96,
  groundSamplePoints: [[-6.982,2.706],[-6.905,3.786],[-7.06,1.626],[-8.03,2.781]],
  groundNapM: 1.97,
  parts: [
  {
    vertices: [
      [-5.79,0.453,-0.55],
      [-5.481,4.773,-0.55],
      [6.276,-0.712,-0.55],
      [4.91,-4.598,-0.55],
      [5.693,-2.37,-0.55],
      [-5.516,0.323,-0.55],
      [-5.53,4.087,-0.55],
      [-5.79,0.453,7.288],
      [-5.516,0.323,7.656],
      [-5.22,2.412,11.646],
      [-5.22,2.412,7.816],
      [-5.516,0.323,8.925],
      [4.91,-4.598,8.485],
      [6.276,-0.712,8.749],
      [-5.481,4.773,8.253],
      [-5.53,4.087,7.238],
      [-5.53,4.087,9.321],
      [5.693,-2.37,11.638],
      [-5.016,3.852,7.926],
      [-5.016,3.852,9.337],
    ],
    faces: [
      [4,3,5],
      [5,0,6],
      [6,1,2],
      [2,4,5],
      [5,6,2],
      [7,0,5],
      [5,8,7],
      [11,10,8],
      [10,11,9],
      [8,5,3],
      [8,12,11],
      [12,8,3],
      [1,14,2],
      [13,2,14],
      [15,1,6],
      [15,16,14],
      [1,15,14],
      [4,17,12],
      [12,3,4],
      [16,15,18],
      [18,19,16],
      [19,18,10],
      [10,9,19],
      [2,13,4],
      [17,4,13],
      [15,6,0],
      [0,7,15],
      [12,9,11],
      [9,12,17],
      [10,7,8],
      [15,10,18],
      [10,15,7],
      [14,16,19],
      [17,13,19],
      [19,9,17],
      [14,19,13],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-5.481,4.769],[-5.791,0.449]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,3.33,0.72],[4.41,6.12,0.58],[7.02,8.73,0.58]],
    depth: 0.41,
    arch: 0.35,
    crown: 9.37,
    sill: true,
    ledge: 3.85,
    top: {"center":2.17,"width":3.25,"peak":11.76,"eave":9.22,"form":"tuit","depth":0.17},
  },
];

await canalBuilding(survey, facades, {
  slug: "zeedijk-109-amsterdam",
  name: "Zeedijk 109 (Amsterdam)",
  description: "Zeedijk 109 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://t1.data.amsterdam.nl/panorama/2021/12/27/TMX7316010203-002356/pano_0003_000096/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000005558?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
