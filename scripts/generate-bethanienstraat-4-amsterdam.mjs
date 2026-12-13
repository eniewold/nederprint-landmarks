// Bethaniënstraat 4 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012178196",
  origin: [121668.06,487218.4],
  groundHeight: 43.515,
  groundSamplePoints: [[3.8,-2.037],[2.886,-3.616],[4.713,-0.457],[4.708,-2.562]],
  groundNapM: 0.525,
  parts: [
  {
    vertices: [
      [-0.821,4.639,-0.55],
      [4.459,1.798,-0.55],
      [0.804,-4.521,-0.55],
      [-4.411,-2.036,-0.55],
      [1.43,3.428,-0.55],
      [3.959,2.068,-0.55],
      [-1.516,-3.416,-0.55],
      [-1.516,-3.416,13.469],
      [0.804,-4.521,10.482],
      [4.459,1.798,10.088],
      [-0.821,4.639,9.639],
      [-4.411,-2.036,9.527],
      [3.959,2.068,10.749],
      [1.43,3.428,10.896],
      [1.43,3.428,12.782],
      [0.726,2.927,12.3],
      [1.242,1.884,13.457],
    ],
    faces: [
      [2,5,1],
      [5,2,6],
      [4,3,0],
      [5,6,4],
      [3,4,6],
      [8,6,2],
      [6,8,7],
      [1,9,2],
      [8,2,9],
      [11,0,3],
      [0,11,10],
      [5,12,9],
      [9,1,5],
      [11,3,6],
      [6,7,11],
      [13,14,15],
      [4,13,12],
      [12,5,4],
      [0,10,4],
      [13,4,10],
      [14,13,10],
      [8,9,7],
      [16,7,12],
      [12,7,9],
      [15,16,13],
      [12,13,16],
      [16,11,7],
      [11,16,15],
      [15,14,10],
      [11,15,10],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[4.459,1.799],[-0.821,4.639]],
    margin: 0.44,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,3.87,0.632],[4.95,7.03,0.58],[7.93,10.02,0.58]],
    depth: 0.41,
    arch: 0,
    crown: 10.66,
    sill: true,
    ledge: 4.39,
    top: {"center":3.0,"width":4.92,"peak":13.17,"eave":10.51,"form":"tuit","depth":0.17},
  },
  {
    line: [[0.803,-4.52],[4.459,1.799]],
    margin: 0.44,
    bays: 3,
    entrance: -1,
    storeys: [[0.53,3.9,0.561],[4.98,7.08,0.561],[7.98,10.09,0.561]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "bethanienstraat-4-amsterdam",
  name: "Bethaniënstraat 4 (Amsterdam)",
  description: "Bethaniënstraat 4 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2020/04/21/TMX7316010203-001662/pano_0000_000186/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000002919?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
