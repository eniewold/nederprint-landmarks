// Hazenstraat 19 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012169882",
  origin: [120457.9,487101.48],
  groundHeight: 43.736,
  groundSamplePoints: [[5.37,2.2],[5.852,1.022],[4.888,3.377],[6.342,2.598]],
  groundNapM: 0.746,
  parts: [
  {
    vertices: [
      [-5.069,0.657,-0.55],
      [3.156,4.03,-0.55],
      [5.086,-0.678,-0.55],
      [-3.154,-4.058,-0.55],
      [-1.972,-3.573,-0.55],
      [-3.87,1.149,-0.55],
      [-3.87,1.149,12.236],
      [-5.069,0.657,9.284],
      [3.156,4.03,12.327],
      [5.086,-0.678,12.378],
      [-3.154,-4.058,9.378],
      [-1.972,-3.573,12.287],
    ],
    faces: [
      [4,3,0],
      [2,5,1],
      [5,2,4],
      [5,4,0],
      [0,7,5],
      [6,5,7],
      [5,6,1],
      [8,1,6],
      [1,8,2],
      [9,2,8],
      [7,0,3],
      [3,10,7],
      [11,4,2],
      [2,9,11],
      [10,3,4],
      [4,11,10],
      [8,6,9],
      [11,9,6],
      [7,11,6],
      [11,7,10],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-5.07,0.67],[-3.154,-4.046]],
    margin: 0.44,
    bays: 2,
    entrance: 1,
    storeys: [[0.43,3.69,0.553],[4.6,6.63,0.553],[7.53,9.56,0.553]],
    depth: 0.41,
    arch: 0,
    crown: 10.48,
    sill: true,
    ledge: 4.32,
    top: {"center":2.55,"width":4.01,"peak":13.78,"eave":10.33,"form":"hals","depth":0.17},
  },
  {
    line: [[5.085,-0.667],[3.156,4.043]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,3.31,0.553],[4.39,6.21,0.553],[7.11,8.93,0.553],[9.83,11.65,0.553]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "hazenstraat-19-amsterdam",
  name: "Hazenstraat 19 (Amsterdam)",
  description: "Hazenstraat 19 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_10-00-02_00551/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000003353?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
