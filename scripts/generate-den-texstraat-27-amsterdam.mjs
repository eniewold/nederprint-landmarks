// Den Texstraat 27 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012179509",
  origin: [121443.02,485790.03],
  groundHeight: 43.959,
  groundSamplePoints: [[0.795,7.87],[2.331,7.715],[-0.74,8.024],[0.9,8.914]],
  groundNapM: 0.969,
  parts: [
  {
    vertices: [
      [2.419,-6.841,-0.55],
      [-3.721,-6.207,-0.55],
      [-2.41,6.838,-0.55],
      [3.732,6.22,-0.55],
      [-3.721,-6.207,14.391],
      [2.419,-6.841,14.37],
      [3.732,6.22,14.019],
      [-2.41,6.838,14.04],
    ],
    faces: [
      [3,1,2],
      [1,3,0],
      [5,1,0],
      [1,5,4],
      [3,6,0],
      [5,0,6],
      [7,2,1],
      [1,4,7],
      [2,7,6],
      [6,3,2],
      [4,5,6],
      [6,7,4],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-3.722,-6.209],[2.418,-6.844]],
    margin: 0.44,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,3.95,0.645],[5.03,7.31,0.58],[8.21,10.5,0.58],[11.4,13.69,0.58]],
    depth: 0.41,
    arch: 0,
    crown: 14.33,
    sill: true,
    ledge: 4.47,
  },
  {
    line: [[3.731,6.218],[-2.41,6.835]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,3.84,0.645],[4.92,7.13,0.58],[8.03,10.25,0.58],[11.15,13.36,0.58]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "den-texstraat-27-amsterdam",
  name: "Den Texstraat 27 (Amsterdam)",
  description: "Den Texstraat 27 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-14_07-34-51_00880/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000003243?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
