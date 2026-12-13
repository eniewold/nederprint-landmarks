// Utrechtsedwarsstraat 63 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012178511",
  origin: [121724.2,486068.89],
  groundHeight: 44.492,
  groundSamplePoints: [[2.059,-7.457],[0.829,-7.819],[3.289,-7.094],[2.355,-8.464]],
  groundNapM: 1.502,
  parts: [
  {
    vertices: [
      [-4.25,5.336,-0.55],
      [0.948,6.8,-0.55],
      [4.139,-5.435,-0.55],
      [-0.782,-6.884,-0.55],
      [1.881,-6.1,-0.55],
      [-1.566,6.092,-0.55],
      [-1.566,6.092,12.29],
      [-4.25,5.336,8.397],
      [0.948,6.8,8.589],
      [4.139,-5.435,8.808],
      [-0.782,-6.884,8.266],
      [1.881,-6.1,12.142],
    ],
    faces: [
      [4,3,0],
      [2,5,1],
      [5,2,4],
      [5,4,0],
      [0,7,5],
      [6,5,7],
      [5,6,8],
      [8,1,5],
      [1,8,2],
      [9,2,8],
      [10,0,3],
      [0,10,7],
      [10,3,4],
      [4,11,10],
      [9,4,2],
      [4,9,11],
      [7,11,6],
      [11,7,10],
      [8,6,9],
      [11,9,6],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-0.783,-6.886],[4.138,-5.437]],
    margin: 0.44,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,3.39,0.558],[4.47,6.22,0.558],[7.12,8.88,0.558]],
    depth: 0.41,
    arch: 0,
    crown: 9.52,
    sill: true,
    ledge: 3.91,
    top: {"center":2.56,"width":4.05,"peak":13.56,"eave":9.37,"form":"hals","depth":0.17},
  },
  {
    line: [[0.948,6.799],[-4.251,5.334]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,3.29,0.584],[4.37,6.06,0.58],[6.96,8.64,0.58]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "utrechtsedwarsstraat-63-amsterdam",
  name: "Utrechtsedwarsstraat 63 (Amsterdam)",
  description: "Utrechtsedwarsstraat 63 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-14_06-43-08_01421/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000005178?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
