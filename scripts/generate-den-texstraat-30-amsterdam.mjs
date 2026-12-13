// Den Texstraat 30 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012168125",
  origin: [121446.51,485761.17],
  groundHeight: 44.153,
  groundSamplePoints: [[0.754,8.149],[2.398,7.981],[-0.891,8.316],[0.86,9.193]],
  groundNapM: 1.163,
  parts: [
  {
    vertices: [
      [-2.672,7.144,-0.55],
      [3.906,6.472,-0.55],
      [2.464,-7.847,-0.55],
      [-0.122,-7.586,-0.55],
      [0.001,-6.352,-0.55],
      [-3.993,-5.949,-0.55],
      [3.906,6.472,14.856],
      [-2.672,7.144,14.831],
      [-3.993,-5.949,14.578],
      [0.001,-6.352,14.594],
      [-0.122,-7.586,14.57],
      [2.464,-7.847,14.58],
    ],
    faces: [
      [4,1,2],
      [2,3,4],
      [4,5,0],
      [1,4,0],
      [0,7,1],
      [6,1,7],
      [8,0,5],
      [0,8,7],
      [8,5,4],
      [4,9,8],
      [10,4,3],
      [4,10,9],
      [10,3,2],
      [2,11,10],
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
    line: [[3.906,6.47],[-2.673,7.141]],
    margin: 0.44,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,4.09,0.508],[5.17,7.56,0.508],[8.46,10.86,0.508],[11.76,14.15,0.508]],
    depth: 0.41,
    arch: 0.35,
    crown: 14.79,
    sill: true,
    ledge: 4.61,
  },
  {
    line: [[-3.994,-5.952],[0.001,-6.355]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,4.02,0.72],[5.1,7.44,0.58],[8.34,10.67,0.58],[11.57,13.91,0.58]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "den-texstraat-30-amsterdam",
  name: "Den Texstraat 30 (Amsterdam)",
  description: "Den Texstraat 30 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 3 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-14_07-34-51_00880/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000003243?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
