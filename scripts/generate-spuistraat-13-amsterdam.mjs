// Spuistraat 13 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012179357",
  origin: [121402.11,487781.18],
  groundHeight: 43.723,
  groundSamplePoints: [[-4.237,2.916],[-5.255,1.946],[-3.219,3.886],[-4.961,3.676]],
  groundNapM: 0.733,
  parts: [
  {
    vertices: [
      [-1.27,3.864,-0.55],
      [4.633,0.549,-0.55],
      [2.279,-4.132,-0.55],
      [-5.341,-0.016,-0.55],
      [-3.117,2.104,-0.55],
      [3.523,-1.659,-0.55],
      [-1.27,3.864,9.354],
      [-3.117,2.104,13.884],
      [4.633,0.549,9.254],
      [3.523,-1.659,13.827],
      [-5.341,-0.016,8.851],
      [2.279,-4.132,9.088],
    ],
    faces: [
      [5,0,1],
      [4,5,2],
      [2,3,4],
      [0,5,4],
      [4,7,6],
      [6,0,4],
      [0,6,8],
      [8,1,0],
      [1,8,5],
      [9,5,8],
      [3,10,4],
      [7,4,10],
      [10,3,2],
      [2,11,10],
      [5,9,11],
      [11,2,5],
      [6,7,9],
      [9,8,6],
      [11,9,7],
      [7,10,11],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-1.27,3.879],[-5.341,-0.001]],
    margin: 0.44,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,3.8,0.604],[4.88,6.91,0.58],[7.81,9.84,0.58]],
    depth: 0.41,
    arch: 0,
    crown: 10.48,
    sill: true,
    ledge: 4.32,
    top: {"center":2.81,"width":4.54,"peak":16.67,"eave":10.33,"form":"hals","depth":0.17},
  },
];

await canalBuilding(survey, facades, {
  slug: "spuistraat-13-amsterdam",
  name: "Spuistraat 13 (Amsterdam)",
  description: "Spuistraat 13 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-16_03-46-32_01111/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000005005?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
