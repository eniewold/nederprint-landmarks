// Den Texstraat 34 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012179099",
  origin: [121459.51,485759.85],
  groundHeight: 44.13,
  groundSamplePoints: [[0.746,8.158],[2.363,7.996],[-0.872,8.321],[0.851,9.203]],
  groundNapM: 1.14,
  parts: [
  {
    vertices: [
      [-2.624,7.143,-0.55],
      [3.847,6.492,-0.55],
      [2.401,-7.833,-0.55],
      [-0.185,-7.572,-0.55],
      [-0.06,-6.338,-0.55],
      [-3.943,-5.947,-0.55],
      [3.847,6.492,14.829],
      [-2.624,7.143,14.853],
      [-3.943,-5.947,14.527],
      [-0.06,-6.338,14.513],
      [-0.185,-7.572,14.482],
      [2.401,-7.833,14.473],
    ],
    faces: [
      [4,1,2],
      [2,3,4],
      [4,5,0],
      [1,4,0],
      [0,7,6],
      [6,1,0],
      [8,0,5],
      [0,8,7],
      [9,5,4],
      [5,9,8],
      [10,4,3],
      [4,10,9],
      [11,3,2],
      [3,11,10],
      [1,6,11],
      [11,2,1],
      [9,10,11],
      [7,8,9],
      [11,6,9],
      [7,9,6],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[3.846,6.49],[-2.624,7.14]],
    margin: 0.44,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,4.08,0.666],[5.16,7.56,0.58],[8.46,10.85,0.58],[11.75,14.15,0.58]],
    depth: 0.41,
    arch: 0.35,
    crown: 14.79,
    sill: true,
    ledge: 4.6,
  },
  {
    line: [[-3.944,-5.949],[-0.061,-6.341]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,4.0,0.72],[5.08,7.4,0.58],[8.3,10.63,0.58],[11.53,13.85,0.58]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "den-texstraat-34-amsterdam",
  name: "Den Texstraat 34 (Amsterdam)",
  description: "Den Texstraat 34 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-14_07-34-51_00878/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000003243?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
