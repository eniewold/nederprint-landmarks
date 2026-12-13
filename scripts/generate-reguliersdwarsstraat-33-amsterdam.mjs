// Reguliersdwarsstraat 33 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012175560",
  origin: [121169.64,486632.87],
  groundHeight: 43.66,
  groundSamplePoints: [[-3.643,1.027],[-4.353,-1.317],[-2.934,3.37],[-4.648,1.331]],
  groundNapM: 0.67,
  parts: [
  {
    vertices: [
      [-0.93,5.328,-0.55],
      [3.76,3.906,-0.55],
      [1.016,-5.163,-0.55],
      [-3.769,-4.046,-0.55],
      [-3.566,-3.378,-0.55],
      [1.173,-4.643,-0.55],
      [-0.93,5.328,13.405],
      [-3.566,-3.378,5.241],
      [-3.566,-3.378,13.254],
      [1.173,-4.643,5.227],
      [1.173,-4.643,13.513],
      [1.016,-5.163,4.661],
      [3.76,3.906,13.661],
      [-3.769,-4.046,4.513],
    ],
    faces: [
      [5,0,1],
      [4,2,3],
      [0,5,4],
      [2,4,5],
      [7,0,4],
      [7,8,6],
      [0,7,6],
      [8,7,9],
      [9,10,8],
      [5,9,11],
      [11,2,5],
      [0,6,1],
      [12,1,6],
      [1,12,9],
      [9,5,1],
      [10,9,12],
      [13,4,3],
      [4,13,7],
      [13,3,2],
      [2,11,13],
      [6,8,10],
      [10,12,6],
      [7,11,9],
      [11,7,13],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-3.77,-4.051],[1.014,-5.167]],
    margin: 0.44,
    bays: 2,
    entrance: 0,
    storeys: [[0.53,4.41,0.534]],
    depth: 0.41,
    arch: 0.35,
    crown: 5.05,
    sill: true,
    ledge: null,
  },
  {
    line: [[-0.932,5.322],[-3.77,-4.051]],
    margin: 0.44,
    bays: 4,
    entrance: -1,
    storeys: [[0.53,3.61,0.578],[4.69,6.73,0.578],[7.63,9.67,0.578],[10.57,12.62,0.578]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "reguliersdwarsstraat-33-amsterdam",
  name: "Reguliersdwarsstraat 33 (Amsterdam)",
  description: "Reguliersdwarsstraat 33 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2022/04/25/TMX7316010203-002542/pano_0002_000054/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004628?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
