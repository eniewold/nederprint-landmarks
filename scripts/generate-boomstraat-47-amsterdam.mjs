// Boomstraat 47 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012172114",
  origin: [120766.76,488026.95],
  groundHeight: 43.554,
  groundSamplePoints: [[2.027,-6.89],[3.095,-6.58],[0.959,-7.2],[2.32,-7.898]],
  groundNapM: 0.564,
  parts: [
  {
    vertices: [
      [3.786,-4.962,-0.55],
      [-0.485,-6.202,-0.55],
      [-3.759,5.071,-0.55],
      [0.44,6.222,-0.55],
      [3.072,-2.574,-0.55],
      [-1.144,-3.931,-0.55],
      [-1.907,5.579,-0.55],
      [0.681,-3.343,12.139],
      [0.681,-3.343,2.568],
      [3.072,-2.574,2.588],
      [3.072,-2.574,7.54],
      [-1.144,-3.931,2.553],
      [-0.485,-6.202,2.642],
      [-3.759,5.071,8.671],
      [-1.144,-3.931,8.566],
      [-1.907,5.579,12.249],
      [0.44,6.222,7.79],
      [3.786,-4.962,2.682],
    ],
    faces: [
      [5,0,1],
      [5,2,6],
      [6,3,4],
      [0,5,4],
      [5,6,4],
      [10,8,9],
      [8,10,7],
      [11,5,1],
      [1,12,11],
      [11,2,5],
      [11,14,13],
      [2,11,13],
      [2,13,6],
      [15,6,13],
      [6,15,16],
      [16,3,6],
      [12,1,0],
      [0,17,12],
      [4,9,0],
      [17,0,9],
      [3,16,9],
      [9,4,3],
      [10,9,16],
      [14,11,8],
      [8,7,14],
      [13,7,15],
      [7,13,14],
      [15,7,10],
      [10,16,15],
      [17,9,8],
      [11,12,8],
      [17,8,12],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[0.44,6.21],[-3.76,5.06]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,2.94,0.72],[4.13,5.98,0.65],[6.99,8.83,0.65]],
    depth: 0.41,
    arch: 0,
    crown: 9.47,
    sill: false,
    ledge: 3.46,
    top: {"center":2.18,"width":3.27,"peak":12.11,"eave":9.32,"form":"tuit","depth":0.17},
  },
  {
    line: [[-0.485,-6.214],[3.786,-4.973]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,1.96,0.72]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "boomstraat-47-amsterdam",
  name: "Boomstraat 47 (Amsterdam)",
  description: "Boomstraat 47 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 1 raamas.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_07-31-54_00101/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000002982?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
