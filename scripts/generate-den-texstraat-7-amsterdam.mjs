// Den Texstraat 7 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012179436",
  origin: [121382.21,485796.05],
  groundHeight: 43.98,
  groundSamplePoints: [[-0.76,-7.781],[-2.278,-7.629],[0.758,-7.933],[-0.864,-8.826]],
  groundNapM: 0.99,
  parts: [
  {
    vertices: [
      [-3.661,-6.132,-0.55],
      [-2.349,6.926,-0.55],
      [0.239,6.665,-0.55],
      [0.207,6.355,-0.55],
      [3.693,6.005,-0.55],
      [2.411,-6.738,-0.55],
      [2.519,-5.667,-0.55],
      [0.316,-6.529,-0.55],
      [0.207,6.355,13.981],
      [0.239,6.665,13.977],
      [3.693,6.005,13.959],
      [-2.349,6.926,13.993],
      [-3.661,-6.132,14.173],
      [2.519,-5.667,14.12],
      [2.411,-6.738,10.929],
      [0.316,-6.529,10.943],
      [0.316,-6.529,14.148],
      [1.107,-5.526,14.129],
    ],
    faces: [
      [3,1,2],
      [3,4,6],
      [6,5,7],
      [1,3,0],
      [3,6,7],
      [7,0,3],
      [2,9,3],
      [8,3,9],
      [3,8,10],
      [10,4,3],
      [11,1,0],
      [0,12,11],
      [1,11,9],
      [9,2,1],
      [4,10,6],
      [13,6,10],
      [6,13,14],
      [14,5,6],
      [15,0,7],
      [15,16,12],
      [0,15,12],
      [15,17,16],
      [14,7,5],
      [7,14,15],
      [11,12,8],
      [8,9,11],
      [13,10,17],
      [16,17,12],
      [8,17,10],
      [17,8,12],
      [17,14,13],
      [14,17,15],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-3.662,-6.134],[2.411,-6.741]],
    margin: 0.44,
    bays: 2,
    entrance: 1,
    storeys: [[0.25,4.23,0.64],[5.31,7.97,0.58],[8.87,11.54,0.58]],
    depth: 0.41,
    arch: 0,
    crown: 12.46,
    sill: true,
    ledge: 5.03,
  },
  {
    line: [[3.693,6.002],[-2.349,6.923]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,3.82,0.641],[4.9,7.1,0.58],[8.0,10.2,0.58],[11.1,13.29,0.58]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "den-texstraat-7-amsterdam",
  name: "Den Texstraat 7 (Amsterdam)",
  description: "Den Texstraat 7 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-14_07-34-51_00893/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000003243?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
