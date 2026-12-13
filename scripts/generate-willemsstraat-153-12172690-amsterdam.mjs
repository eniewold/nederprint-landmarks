// Willemsstraat 153 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012172690",
  origin: [120612.97,488206.36],
  groundHeight: 43.395,
  groundSamplePoints: [[-3.94,-0.935],[-4.244,0.346],[-3.636,-2.217],[-4.961,-1.178]],
  groundNapM: 0.405,
  parts: [
  {
    vertices: [
      [-3.233,1.951,-0.55],
      [2.022,3.197,-0.55],
      [3.237,-1.931,-0.55],
      [-2.017,-3.177,-0.55],
      [2.132,-2.193,-0.55],
      [0.666,-2.541,-0.55],
      [-0.544,2.589,-0.55],
      [0.911,2.933,-0.55],
      [0.911,2.933,9.641],
      [-0.544,2.589,11.733],
      [2.022,3.197,9.523],
      [-3.233,1.951,7.782],
      [3.237,-1.931,9.486],
      [-2.017,-3.177,7.769],
      [0.666,-2.541,11.711],
      [2.132,-2.193,9.603],
    ],
    faces: [
      [6,5,0],
      [5,3,0],
      [1,4,7],
      [4,1,2],
      [7,5,6],
      [5,7,4],
      [6,9,8],
      [8,7,6],
      [7,8,10],
      [10,1,7],
      [0,11,6],
      [9,6,11],
      [1,10,12],
      [12,2,1],
      [13,0,3],
      [0,13,11],
      [13,3,5],
      [5,14,13],
      [15,5,4],
      [5,15,14],
      [12,4,2],
      [4,12,15],
      [11,14,9],
      [14,11,13],
      [9,14,15],
      [15,8,9],
      [10,8,15],
      [15,12,10],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-3.234,1.94],[-2.018,-3.188]],
    margin: 0.44,
    bays: 2,
    entrance: 0,
    storeys: [[0.53,4.54,0.572],[5.62,7.84,0.572]],
    depth: 0.41,
    arch: 0.35,
    crown: 8.48,
    sill: true,
    ledge: 5.06,
  },
  {
    line: [[3.237,-1.942],[2.022,3.186]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,3.39,0.572],[4.47,6.22,0.572],[7.12,8.87,0.572]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "willemsstraat-153-12172690-amsterdam",
  name: "Willemsstraat 153 (Amsterdam)",
  description: "Willemsstraat 153 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 2 raamassen.",
  references: ["https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004915?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
