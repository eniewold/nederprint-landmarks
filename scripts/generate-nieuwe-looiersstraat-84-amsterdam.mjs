// Nieuwe Looiersstraat 84 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012180419",
  origin: [121376.02,485962.98],
  groundHeight: 43.878,
  groundSamplePoints: [[1.125,7.307],[0.008,7.491],[2.241,7.122],[1.296,8.343]],
  groundNapM: 0.888,
  parts: [
  {
    vertices: [
      [-1.328,6.358,-0.55],
      [3.137,5.62,-0.55],
      [0.605,-8.056,-0.55],
      [-1.396,-7.685,-0.55],
      [-0.725,-3.937,-0.55],
      [-3.09,-3.514,-0.55],
      [1.223,-4.717,-0.55],
      [-0.748,-4.064,-0.55],
      [3.137,5.62,11.113],
      [-1.328,6.358,11.239],
      [-3.09,-3.514,11.113],
      [-0.725,-3.937,11.046],
      [-0.748,-4.064,11.045],
      [-0.748,-4.064,1.077],
      [1.223,-4.717,1.218],
      [1.223,-4.717,10.983],
      [-1.396,-7.685,1.26],
      [0.605,-8.056,2.046],
    ],
    faces: [
      [4,1,6],
      [6,2,3],
      [6,7,4],
      [4,5,0],
      [7,6,3],
      [1,4,0],
      [0,9,8],
      [8,1,0],
      [10,0,5],
      [0,10,9],
      [11,5,4],
      [5,11,10],
      [12,13,14],
      [14,15,12],
      [13,7,3],
      [3,16,13],
      [13,4,7],
      [13,12,11],
      [4,13,11],
      [16,3,2],
      [2,17,16],
      [1,8,14],
      [14,6,1],
      [15,14,8],
      [6,14,2],
      [17,2,14],
      [11,12,15],
      [9,10,11],
      [15,8,11],
      [9,11,8],
      [13,16,14],
      [17,14,16],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[3.137,5.606],[-1.328,6.344]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,4.05,0.72],[5.13,7.35,0.58],[8.25,10.46,0.58]],
    depth: 0.41,
    arch: 0.35,
    crown: 11.1,
    sill: true,
    ledge: 4.57,
  },
  {
    line: [[-1.328,6.344],[-3.09,-3.528]],
    margin: 0.44,
    bays: 4,
    entrance: -1,
    storeys: [[0.53,4.05,0.589],[5.13,7.34,0.58],[8.24,10.45,0.58]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "nieuwe-looiersstraat-84-amsterdam",
  name: "Nieuwe Looiersstraat 84 (Amsterdam)",
  description: "Nieuwe Looiersstraat 84 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 1 raamas.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-14_05-25-22_01037/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000003914?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
