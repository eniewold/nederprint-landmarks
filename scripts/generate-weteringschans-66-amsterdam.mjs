// Weteringschans 66 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012179443",
  origin: [121355.16,485832.83],
  groundHeight: 44.302,
  groundSamplePoints: [[0.676,6.448],[-0.779,6.618],[2.131,6.279],[0.797,7.491]],
  groundNapM: 1.312,
  parts: [
  {
    vertices: [
      [2.405,-5.434,-0.55],
      [-3.432,-4.847,-0.55],
      [-2.389,5.448,-0.55],
      [3.438,4.852,-0.55],
      [1.767,-5.37,-0.55],
      [3.139,1.869,-0.55],
      [3.438,4.852,16.027],
      [-2.389,5.448,15.947],
      [-3.432,-4.847,15.906],
      [2.294,1.982,16.004],
      [2.294,1.982,15.273],
      [3.139,1.869,15.267],
      [3.139,1.869,16.015],
      [1.767,-5.37,15.978],
      [1.767,-5.37,15.226],
      [2.405,-5.434,15.222],
    ],
    faces: [
      [5,1,2],
      [2,3,5],
      [5,0,4],
      [1,5,4],
      [2,7,3],
      [6,3,7],
      [8,2,1],
      [2,8,7],
      [9,10,11],
      [11,12,9],
      [10,9,13],
      [13,14,10],
      [3,6,11],
      [11,5,3],
      [12,11,6],
      [5,11,15],
      [15,0,5],
      [14,1,4],
      [14,13,8],
      [1,14,8],
      [15,4,0],
      [4,15,14],
      [6,7,9],
      [9,12,6],
      [8,13,9],
      [8,9,7],
      [11,10,14],
      [14,15,11],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[3.43,4.769],[-2.39,5.446]],
    margin: 0.44,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,3.47,0.622],[4.55,6.56,0.58],[7.46,9.47,0.58],[10.37,12.37,0.58],[13.27,15.28,0.58]],
    depth: 0.41,
    arch: 0,
    crown: 15.92,
    sill: true,
    ledge: 3.99,
  },
  {
    line: [[-3.433,-4.85],[2.404,-5.437]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,3.46,0.623],[4.54,6.53,0.58],[7.43,9.43,0.58],[10.33,12.33,0.58],[13.23,15.23,0.58]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "weteringschans-66-amsterdam",
  name: "Weteringschans 66 (Amsterdam)",
  description: "Weteringschans 66 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-14_07-34-51_01379/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004862?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
