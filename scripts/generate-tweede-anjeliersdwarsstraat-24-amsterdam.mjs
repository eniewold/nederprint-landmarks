// Tweede Anjeliersdwarsstraat 24 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012168854",
  origin: [120568.45,487849.51],
  groundHeight: 43.623,
  groundSamplePoints: [[1.408,-4.037],[-1.291,-4.971],[4.107,-3.102],[1.752,-5.029]],
  groundNapM: 0.633,
  parts: [
  {
    vertices: [
      [-6.336,0.888,-0.55],
      [4.43,4.598,-0.55],
      [6.255,-0.584,-0.55],
      [6.15,-0.622,-0.55],
      [6.268,-0.938,-0.55],
      [-4.427,-4.64,-0.55],
      [5.35,1.985,-0.55],
      [-5.431,-1.733,-0.55],
      [-5.431,-1.733,13.802],
      [-4.427,-4.64,9.106],
      [5.35,1.985,13.757],
      [4.43,4.598,9.599],
      [-6.336,0.888,9.639],
      [6.268,-0.938,9.082],
      [6.15,-0.622,9.597],
      [6.255,-0.584,9.598],
    ],
    faces: [
      [6,2,3],
      [3,4,5],
      [1,7,0],
      [7,1,6],
      [7,3,5],
      [3,7,6],
      [9,7,5],
      [7,9,8],
      [1,11,6],
      [10,6,11],
      [0,12,11],
      [11,1,0],
      [12,0,7],
      [7,8,12],
      [13,5,4],
      [5,13,9],
      [3,14,13],
      [13,4,3],
      [14,3,2],
      [2,15,14],
      [6,10,15],
      [15,2,6],
      [10,11,8],
      [12,8,11],
      [9,10,8],
      [14,9,13],
      [10,14,15],
      [10,9,14],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[6.364,-0.892],[4.426,4.608]],
    margin: 0.44,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,3.23,0.62],[4.42,6.55,0.62],[7.56,9.69,0.62]],
    depth: 0.41,
    arch: 0,
    crown: 10.33,
    sill: false,
    ledge: 3.75,
    top: {"center":2.92,"width":4.75,"peak":13.55,"eave":10.18,"form":"tuit","depth":0.17},
  },
  {
    line: [[-4.431,-4.63],[6.364,-0.892]],
    margin: 0.44,
    bays: 5,
    entrance: -1,
    storeys: [[0.53,3.08,0.554],[4.27,6.25,0.554],[7.26,9.23,0.554]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "tweede-anjeliersdwarsstraat-24-amsterdam",
  name: "Tweede Anjeliersdwarsstraat 24 (Amsterdam)",
  description: "Tweede Anjeliersdwarsstraat 24 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_07-31-54_01129/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000002567?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
