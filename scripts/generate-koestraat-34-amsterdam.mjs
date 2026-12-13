// Koestraat 34 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012178202",
  origin: [121741.01,487216.57],
  groundHeight: 43.525,
  groundSamplePoints: [[-2.886,-5.092],[-1.897,-5.679],[-3.876,-4.505],[-3.422,-5.995]],
  groundNapM: 0.535,
  parts: [
  {
    vertices: [
      [-0.219,-5.106,-0.55],
      [-4.175,-2.757,-0.55],
      [0.171,5.059,-0.55],
      [4.191,2.825,-0.55],
      [2.094,3.99,-0.55],
      [-2.424,-3.797,-0.55],
      [2.094,3.99,15.423],
      [0.171,5.059,12.126],
      [4.191,2.825,11.766],
      [-4.175,-2.757,12.317],
      [-2.424,-3.797,15.37],
      [-0.219,-5.106,11.46],
    ],
    faces: [
      [1,2,4],
      [5,3,0],
      [4,5,1],
      [3,5,4],
      [2,7,4],
      [6,4,7],
      [4,6,8],
      [8,3,4],
      [9,1,5],
      [5,10,9],
      [3,8,11],
      [11,0,3],
      [7,2,1],
      [1,9,7],
      [11,5,0],
      [5,11,10],
      [6,9,10],
      [9,6,7],
      [8,6,10],
      [10,11,8],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[4.19,2.825],[0.17,5.06]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,3.49,0.72],[4.57,6.52,0.58],[7.42,9.38,0.58],[10.28,12.23,0.58]],
    depth: 0.41,
    arch: 0.35,
    crown: 12.87,
    sill: true,
    ledge: 4.01,
    top: {"center":2.3,"width":3.52,"peak":15.26,"eave":12.72,"form":"tuit","depth":0.17},
  },
  {
    line: [[-4.176,-2.757],[-0.219,-5.105]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,3.49,0.72],[4.57,6.53,0.58],[7.43,9.39,0.58],[10.29,12.24,0.58]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "koestraat-34-amsterdam",
  name: "Koestraat 34 (Amsterdam)",
  description: "Koestraat 34 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 1 raamas.",
  references: ["https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004023?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
