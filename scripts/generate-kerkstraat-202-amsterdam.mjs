// Kerkstraat 202 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012176230",
  origin: [121171.67,486244.23],
  groundHeight: 44.686,
  groundSamplePoints: [[1.29,6.005],[2.322,5.753],[0.258,6.257],[1.539,7.024]],
  groundNapM: 1.696,
  parts: [
  {
    vertices: [
      [-1.094,5.21,-0.55],
      [3.034,4.201,-0.55],
      [1.283,-3.671,-0.55],
      [-0.998,-3.169,-0.55],
      [-1.193,-3.954,-0.55],
      [-3.08,-3.534,-0.55],
      [0.965,4.708,-0.55],
      [0.965,4.708,9.512],
      [-1.094,5.21,6.322],
      [3.034,4.201,6.616],
      [-3.08,-3.534,6.985],
      [-1.193,-3.954,9.892],
      [-0.998,-3.169,9.858],
      [1.283,-3.671,6.681],
    ],
    faces: [
      [3,4,5],
      [3,0,6],
      [6,1,2],
      [0,3,5],
      [6,2,3],
      [0,8,6],
      [7,6,8],
      [6,7,9],
      [9,1,6],
      [10,5,4],
      [4,11,10],
      [3,12,4],
      [11,4,12],
      [1,9,2],
      [13,2,9],
      [8,0,5],
      [5,10,8],
      [13,3,2],
      [3,13,12],
      [10,7,8],
      [12,10,11],
      [7,10,12],
      [9,7,12],
      [12,13,9],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[3.034,4.189],[-1.094,5.197]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,3.91,0.72],[4.99,6.66,0.58]],
    depth: 0.41,
    arch: 0,
    crown: 7.3,
    sill: true,
    ledge: 4.43,
    top: {"center":2.12,"width":3.17,"peak":10.07,"eave":7.15,"form":"tuit","depth":0.17},
  },
];

await canalBuilding(survey, facades, {
  slug: "kerkstraat-202-amsterdam",
  name: "Kerkstraat 202 (Amsterdam)",
  description: "Kerkstraat 202 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-16_06-21-55_00335/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000003990?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/","https://api.pdok.nl/kadaster/bgt/ogc/v1/collections/pand"],
});
