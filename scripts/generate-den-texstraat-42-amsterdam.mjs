// Den Texstraat 42 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012179097",
  origin: [121484.06,485757.63],
  groundHeight: 44.128,
  groundSamplePoints: [[0.794,7.878],[2.282,7.731],[-0.693,8.026],[0.898,8.923]],
  groundNapM: 1.138,
  parts: [
  {
    vertices: [
      [-2.314,6.833,-0.55],
      [3.636,6.242,-0.55],
      [2.317,-6.835,-0.55],
      [-3.631,-6.234,-0.55],
      [-3.265,-2.598,-0.55],
      [-3.383,-3.77,-0.55],
      [-2.314,6.833,13.976],
      [-3.265,-2.598,13.817],
      [-1.919,-2.61,14.56],
      [-1.919,-2.61,13.796],
      [-3.265,-2.598,15.519],
      [3.636,6.242,13.875],
      [2.317,-6.835,13.655],
      [-3.631,-6.234,13.756],
      [-3.383,-3.77,15.352],
      [-3.383,-3.77,13.797],
      [-1.863,-3.943,13.771],
      [-1.863,-3.943,14.236],
    ],
    faces: [
      [4,0,1],
      [5,2,3],
      [2,5,4],
      [2,4,1],
      [7,0,4],
      [0,7,6],
      [7,10,8],
      [8,9,7],
      [0,6,11],
      [11,1,0],
      [1,11,12],
      [12,2,1],
      [12,3,2],
      [3,12,13],
      [17,15,16],
      [15,17,14],
      [9,8,17],
      [17,16,9],
      [15,4,5],
      [7,14,10],
      [4,15,7],
      [14,7,15],
      [13,5,3],
      [5,13,15],
      [17,8,14],
      [10,14,8],
      [6,7,9],
      [16,12,9],
      [15,13,16],
      [6,9,11],
      [12,16,13],
      [11,9,12],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[3.636,6.24],[-2.314,6.83]],
    margin: 0.44,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,3.8,0.631],[4.88,7.05,0.58],[7.95,10.13,0.58],[11.03,13.21,0.58]],
    depth: 0.41,
    arch: 0,
    crown: 13.85,
    sill: true,
    ledge: 4.32,
  },
  {
    line: [[-3.632,-6.237],[2.317,-6.837]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,3.73,0.631],[4.81,6.94,0.58],[7.84,9.97,0.58],[10.87,13.0,0.58]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "den-texstraat-42-amsterdam",
  name: "Den Texstraat 42 (Amsterdam)",
  description: "Den Texstraat 42 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-14_07-34-51_00873/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000003243?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
