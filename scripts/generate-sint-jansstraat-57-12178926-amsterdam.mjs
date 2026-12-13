// Sint Jansstraat 57 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012178926",
  origin: [121575.98,487336.96],
  groundHeight: 44.153,
  groundSamplePoints: [[-2.212,-4.032],[-1.421,-4.474],[-3.002,-3.59],[-2.724,-4.949]],
  groundNapM: 1.163,
  parts: [
  {
    vertices: [
      [0.025,-3.748,-0.55],
      [-3.138,-1.982,-0.55],
      [0.006,3.664,-0.55],
      [3.102,2.134,-0.55],
      [1.451,2.95,-0.55],
      [-1.593,-2.845,-0.55],
      [0.025,-3.748,7.031],
      [3.102,2.134,7.085],
      [1.451,2.95,10.556],
      [0.006,3.664,7.409],
      [-3.138,-1.982,7.073],
      [-1.593,-2.845,10.526],
    ],
    faces: [
      [5,4,3],
      [3,0,5],
      [5,1,2],
      [4,5,2],
      [3,7,6],
      [6,0,3],
      [4,8,7],
      [7,3,4],
      [10,2,1],
      [2,10,9],
      [6,5,0],
      [5,6,11],
      [10,1,5],
      [5,11,10],
      [2,9,4],
      [8,4,9],
      [7,8,11],
      [11,6,7],
      [8,9,10],
      [10,11,8],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-3.134,-1.97],[0.028,-3.737]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,4.33,0.72],[5.41,7.43,0.58]],
    depth: 0.41,
    arch: 0,
    crown: 8.07,
    sill: true,
    ledge: 4.85,
    top: {"center":1.81,"width":2.54,"peak":10.46,"eave":7.92,"form":"tuit","depth":0.17},
  },
];

await canalBuilding(survey, facades, {
  slug: "sint-jansstraat-57-12178926-amsterdam",
  name: "Sint Jansstraat 57 (Amsterdam)",
  description: "Sint Jansstraat 57 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000005014?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
