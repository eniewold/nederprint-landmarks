// Boomstraat 73 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012174868",
  origin: [120707.18,488011.3],
  groundHeight: 43.583,
  groundSamplePoints: [[-1.638,5.65],[-0.396,6.006],[-2.88,5.294],[-1.927,6.659]],
  groundNapM: 0.593,
  parts: [
  {
    vertices: [
      [1.253,4.958,-0.55],
      [3.746,-3.628,-0.55],
      [-1.216,-5.071,-0.55],
      [-3.75,3.652,-0.55],
      [-1.333,4.345,-0.55],
      [-1.315,4.28,-0.55],
      [1.106,-4.395,-0.55],
      [1.106,-4.395,14.893],
      [3.746,-3.628,10.452],
      [-1.315,4.28,14.903],
      [-1.333,4.345,14.903],
      [1.253,4.958,10.615],
      [-3.75,3.652,11.194],
      [-1.216,-5.071,11.326],
    ],
    faces: [
      [5,2,3],
      [3,4,5],
      [6,0,1],
      [2,5,6],
      [0,6,5],
      [8,6,1],
      [6,8,7],
      [4,10,9],
      [9,5,4],
      [5,9,11],
      [11,0,5],
      [12,3,2],
      [2,13,12],
      [3,12,4],
      [10,4,12],
      [0,11,8],
      [8,1,0],
      [13,2,6],
      [6,7,13],
      [12,9,10],
      [7,12,13],
      [12,7,9],
      [8,11,9],
      [9,7,8],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[1.218,5.064],[-3.75,3.64]],
    margin: 0.44,
    bays: 2,
    entrance: 1,
    storeys: [[0.81,3.47,0.562],[4.55,6.28,0.562],[7.18,8.92,0.562],[9.82,11.56,0.562]],
    depth: 0.41,
    arch: 0,
    crown: 11.92,
    sill: true,
    ledge: 3.71,
    top: {"center":2.58,"width":4.09,"peak":17.08,"eave":11.77,"form":"hals","depth":0.17},
  },
  {
    line: [[-1.216,-5.082],[3.746,-3.64]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,4.37,0.561],[5.45,7.97,0.561],[8.87,11.4,0.561]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "boomstraat-73-amsterdam",
  name: "Boomstraat 73 (Amsterdam)",
  description: "Boomstraat 73 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_07-31-54_00114/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000002982?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
