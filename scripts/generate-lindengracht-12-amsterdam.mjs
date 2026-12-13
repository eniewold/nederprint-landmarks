// Lindengracht 12 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012176371",
  origin: [120929.07,488212.5],
  groundHeight: 43.457,
  groundSamplePoints: [[1.558,-6.395],[2.81,-6.078],[0.305,-6.712],[1.815,-7.413]],
  groundNapM: 0.467,
  parts: [
  {
    vertices: [
      [-3.741,4.487,-0.55],
      [1.285,5.7,-0.55],
      [3.732,-4.442,-0.55],
      [-1.28,-5.709,-0.55],
      [-1.302,5.076,-0.55],
      [1.257,-5.068,-0.55],
      [1.285,5.7,12.169],
      [-1.302,5.076,16.002],
      [3.732,-4.442,12.316],
      [-3.741,4.487,12.384],
      [-1.28,-5.709,12.22],
      [1.257,-5.068,15.993],
    ],
    faces: [
      [4,1,2],
      [0,5,3],
      [5,0,4],
      [5,4,2],
      [4,7,6],
      [6,1,4],
      [1,6,2],
      [8,2,6],
      [0,9,4],
      [7,4,9],
      [10,0,3],
      [0,10,9],
      [10,3,5],
      [5,11,10],
      [8,5,2],
      [5,8,11],
      [9,11,7],
      [11,9,10],
      [6,7,8],
      [11,8,7],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-1.279,-5.72],[3.732,-4.452]],
    margin: 0.44,
    bays: 2,
    entrance: 1,
    storeys: [[0.81,3.02,0.562],[4.1,5.57,0.562],[6.47,7.93,0.562],[8.83,10.3,0.562],[11.2,12.67,0.562]],
    depth: 0.41,
    arch: 0,
    crown: 13.03,
    sill: true,
    ledge: 3.26,
    top: {"center":2.58,"width":4.09,"peak":15.94,"eave":12.88,"form":"tuit","depth":0.17},
  },
];

await canalBuilding(survey, facades, {
  slug: "lindengracht-12-amsterdam",
  name: "Lindengracht 12 (Amsterdam)",
  description: "Lindengracht 12 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_06-23-16_01571/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004184?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
