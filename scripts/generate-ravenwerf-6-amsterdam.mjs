// Ravenwerf 6 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012181435",
  origin: [123317.91,487408.23],
  groundHeight: 44.117,
  groundSamplePoints: [[-3.941,3.874],[-5.891,1.901],[-1.99,5.846],[-4.687,4.612]],
  groundNapM: 1.127,
  parts: [
  {
    vertices: [
      [6.791,0.911,-0.55],
      [-0.862,-6.816,-0.55],
      [-6.553,-1.18,-0.55],
      [-6.631,-1.257,-0.55],
      [-6.881,-1.012,-0.55],
      [0.921,6.88,-0.55],
      [3.315,4.507,-0.55],
      [3.237,4.429,-0.55],
      [3.237,4.429,14.245],
      [3.315,4.507,14.245],
      [6.791,0.911,14.222],
      [-6.631,-1.257,14.264],
      [-6.553,-1.18,14.264],
      [-6.881,-1.012,14.265],
      [0.921,6.88,14.261],
      [-0.862,-6.816,14.226],
    ],
    faces: [
      [7,1,2],
      [2,3,4],
      [7,5,6],
      [1,7,0],
      [5,2,4],
      [5,7,2],
      [8,7,6],
      [6,9,8],
      [7,8,10],
      [10,0,7],
      [11,3,2],
      [2,12,11],
      [11,4,3],
      [4,11,13],
      [5,14,9],
      [9,6,5],
      [14,5,4],
      [4,13,14],
      [15,2,1],
      [2,15,12],
      [0,10,1],
      [15,1,10],
      [13,11,12],
      [9,14,8],
      [15,10,8],
      [13,12,14],
      [12,15,8],
      [12,8,14],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[6.791,0.902],[0.92,6.87]],
    margin: 0.44,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,2.67,0.624],[3.86,5.53,0.624],[6.54,8.2,0.624],[9.21,10.88,0.624],[11.89,13.55,0.624]],
    depth: 0.41,
    arch: 0,
    crown: 14.19,
    sill: false,
    ledge: 3.19,
  },
  {
    line: [[0.92,6.87],[-6.881,-1.021]],
    margin: 0.44,
    bays: 4,
    entrance: -1,
    storeys: [[0.53,2.68,0.632],[3.87,5.54,0.632],[6.55,8.22,0.632],[9.23,10.9,0.632],[11.91,13.58,0.632]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[-6.881,-1.021],[-0.863,-6.826]],
    margin: 0.44,
    bays: 3,
    entrance: -1,
    storeys: [[0.53,2.67,0.623],[3.86,5.53,0.623],[6.54,8.2,0.623],[9.21,10.88,0.623],[11.89,13.55,0.623]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "ravenwerf-6-amsterdam",
  name: "Ravenwerf 6 (Amsterdam)",
  description: "Ravenwerf 6 in Amsterdam. 3 uitgewerkte gevels. De eerste gevel heeft 3 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2021/03/18/TMX7316010203-002048/pano_0000_000555/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000005360?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
