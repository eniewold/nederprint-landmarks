// Rozenstraat 198–208 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012169717",
  origin: [120295.85,487245.04],
  groundHeight: 43.437,
  groundSamplePoints: [[2.386,-5.818],[-5.168,-8.909],[9.94,-2.727],[2.783,-6.79]],
  groundNapM: 0.447,
  parts: [
  {
    vertices: [
      [-16.973,-1.618,-0.55],
      [13.243,10.744,-0.55],
      [16.901,1.804,-0.55],
      [16.751,1.742,-0.55],
      [16.832,1.538,-0.55],
      [-13.135,-10.723,-0.55],
      [-13.217,-10.521,-0.55],
      [-13.315,-10.562,-0.55],
      [13.243,10.744,12.261],
      [-16.973,-1.618,12.258],
      [-13.315,-10.562,12.19],
      [-13.217,-10.521,12.19],
      [16.901,1.804,12.194],
      [16.751,1.742,12.194],
      [16.832,1.538,12.192],
      [-13.135,-10.723,12.189],
    ],
    faces: [
      [3,1,2],
      [6,4,5],
      [6,7,0],
      [1,3,0],
      [4,6,3],
      [6,0,3],
      [0,9,1],
      [8,1,9],
      [10,0,7],
      [0,10,9],
      [10,7,6],
      [6,11,10],
      [1,8,12],
      [12,2,1],
      [13,3,2],
      [2,12,13],
      [3,13,14],
      [14,4,3],
      [15,6,5],
      [6,15,11],
      [15,5,4],
      [4,14,15],
      [9,10,11],
      [12,8,13],
      [15,14,11],
      [8,9,13],
      [13,11,14],
      [11,13,9],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-13.234,-10.75],[16.983,1.613]],
    margin: 0.44,
    bays: 11,
    entrance: 5,
    storeys: [[0.53,2.86,0.675],[4.05,5.86,0.65],[6.87,8.69,0.65],[9.7,11.51,0.65]],
    depth: 0.41,
    arch: 0,
    crown: 12.15,
    sill: false,
    ledge: 3.38,
  },
  {
    line: [[-16.975,-1.606],[-13.234,-10.75]],
    margin: 0.44,
    bays: 3,
    entrance: -1,
    storeys: [[0.53,2.86,0.687],[4.05,5.86,0.65],[6.87,8.69,0.65],[9.7,11.52,0.65]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[13.242,10.757],[-16.975,-1.606]],
    margin: 0.44,
    bays: 11,
    entrance: -1,
    storeys: [[0.53,2.87,0.675],[4.06,5.89,0.65],[6.9,8.74,0.65],[9.75,11.58,0.65]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "rozenstraat-198208-amsterdam",
  name: "Rozenstraat 198–208 (Amsterdam)",
  description: "Rozenstraat 198–208 in Amsterdam. 3 uitgewerkte gevels. De eerste gevel heeft 11 raamassen.",
  references: ["https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004425?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
