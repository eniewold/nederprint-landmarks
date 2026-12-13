// Reguliersdwarsstraat 43 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012175552",
  origin: [121198.47,486627.38],
  groundHeight: 43.778,
  groundSamplePoints: [[-1.421,-7.146],[-2.788,-6.841],[-0.054,-7.451],[-1.649,-8.171]],
  groundNapM: 0.788,
  parts: [
  {
    vertices: [
      [-1.631,6.543,-0.55],
      [3.907,5.009,-0.55],
      [1.609,-6.432,-0.55],
      [-0.744,-5.908,-0.55],
      [-1.108,-5.73,-0.55],
      [-1.127,-5.823,-0.55],
      [-3.859,-5.213,-0.55],
      [1.184,5.764,-0.55],
      [1.184,5.764,14.799],
      [-1.631,6.543,10.654],
      [3.907,5.009,10.837],
      [-3.859,-5.213,10.846],
      [-1.127,-5.823,14.828],
      [-1.108,-5.73,14.828],
      [1.609,-6.432,10.888],
      [-0.744,-5.908,14.278],
    ],
    faces: [
      [4,5,6],
      [6,0,7],
      [3,1,2],
      [1,3,4],
      [4,6,7],
      [1,4,7],
      [0,9,7],
      [8,7,9],
      [7,8,10],
      [10,1,7],
      [11,6,5],
      [5,12,11],
      [4,13,12],
      [12,5,4],
      [1,10,2],
      [14,2,10],
      [9,0,6],
      [6,11,9],
      [14,3,2],
      [3,14,15],
      [15,4,3],
      [4,15,13],
      [11,8,9],
      [13,11,12],
      [8,11,13],
      [14,10,15],
      [13,15,10],
      [8,13,10],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-3.861,-5.219],[1.607,-6.438]],
    margin: 0.44,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,4.21,0.602],[5.29,7.66,0.58],[8.56,10.93,0.58]],
    depth: 0.41,
    arch: 0,
    crown: 11.57,
    sill: true,
    ledge: 4.73,
    top: {"center":2.8,"width":4.52,"peak":14.81,"eave":11.42,"form":"tuit","depth":0.17},
  },
  {
    line: [[3.905,5.005],[-1.633,6.539]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,4.22,0.614],[5.3,7.67,0.58],[8.57,10.94,0.58]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "reguliersdwarsstraat-43-amsterdam",
  name: "Reguliersdwarsstraat 43 (Amsterdam)",
  description: "Reguliersdwarsstraat 43 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2022/04/25/TMX7316010203-002542/pano_0002_000049/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004628?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
