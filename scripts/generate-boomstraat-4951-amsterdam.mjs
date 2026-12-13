// Boomstraat 49–51 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012172113",
  origin: [120759.65,488024.92],
  groundHeight: 43.558,
  groundSamplePoints: [[2.012,-6.929],[4.507,-6.205],[-0.483,-7.654],[2.305,-7.938]],
  groundNapM: 0.568,
  parts: [
  {
    vertices: [
      [6.625,-4.171,-0.55],
      [-3.353,-7.071,-0.55],
      [-6.629,4.204,-0.55],
      [3.351,7.101,-0.55],
      [3.612,6.202,-0.55],
      [-6.43,3.519,-0.55],
      [-0.562,5.965,-0.55],
      [3.612,6.202,11.925],
      [3.351,7.101,9.231],
      [-0.562,5.965,9.485],
      [-6.43,3.519,11.927],
      [-6.43,3.519,10.232],
      [-3.353,-7.071,11.858],
      [-6.629,4.204,9.869],
      [-0.562,5.965,9.895],
      [6.625,-4.171,11.856],
      [-0.997,4.97,11.926],
      [-0.997,4.97,10.317],
      [-0.65,5.764,9.98],
    ],
    faces: [
      [6,0,1],
      [6,5,2],
      [6,3,4],
      [6,1,5],
      [0,6,4],
      [3,8,4],
      [7,4,8],
      [6,9,8],
      [8,3,6],
      [11,5,1],
      [11,12,10],
      [12,11,1],
      [13,2,5],
      [5,11,13],
      [2,13,9],
      [9,6,2],
      [14,9,13],
      [15,1,0],
      [1,15,12],
      [4,7,15],
      [15,0,4],
      [11,10,17],
      [16,17,10],
      [17,16,18],
      [14,18,9],
      [13,11,17],
      [18,14,13],
      [13,17,18],
      [15,7,16],
      [10,12,16],
      [15,16,12],
      [7,8,18],
      [18,16,7],
      [9,18,8],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[3.35,7.09],[-6.629,4.192]],
    margin: 0.44,
    bays: 4,
    entrance: 2,
    storeys: [[0.53,3.16,0.605],[4.35,6.41,0.605],[7.42,9.47,0.605]],
    depth: 0.41,
    arch: 0,
    crown: 10.11,
    sill: false,
    ledge: 3.68,
  },
  {
    line: [[-3.354,-7.082],[6.625,-4.184]],
    margin: 0.44,
    bays: 4,
    entrance: -1,
    storeys: [[0.53,2.77,0.605],[3.96,5.69,0.605],[6.7,8.44,0.605],[9.45,11.18,0.605]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "boomstraat-4951-amsterdam",
  name: "Boomstraat 49–51 (Amsterdam)",
  description: "Boomstraat 49–51 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 4 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_07-31-54_00103/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000002982?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
