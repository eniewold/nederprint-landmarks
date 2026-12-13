// Goudsbloemstraat 106 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012172509",
  origin: [120675.11,488202.91],
  groundHeight: 43.402,
  groundSamplePoints: [[-1.597,6.608],[-0.367,6.905],[-2.827,6.312],[-1.843,7.629]],
  groundNapM: 0.412,
  parts: [
  {
    vertices: [
      [-3.74,4.714,-0.55],
      [1.181,5.901,-0.55],
      [3.734,-4.689,-0.55],
      [-1.188,-5.877,-0.55],
      [-1.372,5.285,-0.55],
      [2.268,-5.043,-0.55],
      [0.25,-5.53,-0.55],
      [-3.74,4.714,10.878],
      [-1.188,-5.877,10.897],
      [3.734,-4.689,10.978],
      [1.181,5.901,10.811],
      [-1.372,5.285,14.571],
      [0.25,-5.53,13.138],
      [2.268,-5.043,13.136],
      [0.963,-4.206,13.806],
      [0.963,-4.206,14.656],
      [0.439,-4.186,13.891],
      [1.666,-4.234,13.691],
    ],
    faces: [
      [6,0,4],
      [5,1,2],
      [4,5,6],
      [0,6,3],
      [1,5,4],
      [7,0,3],
      [3,8,7],
      [1,10,2],
      [9,2,10],
      [0,7,4],
      [11,4,7],
      [8,3,6],
      [6,12,8],
      [9,5,2],
      [5,9,13],
      [13,6,5],
      [6,13,12],
      [4,11,10],
      [10,1,4],
      [14,15,16],
      [15,14,17],
      [16,12,14],
      [17,14,13],
      [12,13,14],
      [16,15,11],
      [16,7,8],
      [8,12,16],
      [7,16,11],
      [11,15,17],
      [9,10,17],
      [17,13,9],
      [11,17,10],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-1.188,-5.888],[3.733,-4.701]],
    margin: 0.44,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,2.74,0.55],[3.93,5.63,0.55],[6.64,8.34,0.55],[9.35,11.04,0.55]],
    depth: 0.41,
    arch: 0,
    crown: 11.68,
    sill: false,
    ledge: 3.26,
    top: {"center":2.53,"width":3.98,"peak":14.83,"eave":11.53,"form":"tuit","depth":0.17},
  },
  {
    line: [[1.18,5.889],[-3.741,4.703]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,2.72,0.55],[3.91,5.6,0.55],[6.61,8.29,0.55],[9.3,10.98,0.55]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "goudsbloemstraat-106-amsterdam",
  name: "Goudsbloemstraat 106 (Amsterdam)",
  description: "Goudsbloemstraat 106 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_06-23-16_01359/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000003730?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
