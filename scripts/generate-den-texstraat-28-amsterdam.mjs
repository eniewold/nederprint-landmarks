// Den Texstraat 28 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012179508",
  origin: [121434.07,485762.68],
  groundHeight: 44.036,
  groundSamplePoints: [[0.793,7.883],[-0.73,8.033],[2.316,7.734],[0.895,8.928]],
  groundNapM: 1.046,
  parts: [
  {
    vertices: [
      [-2.385,6.841,-0.55],
      [3.708,6.244,-0.55],
      [2.387,-6.849,-0.55],
      [-3.702,-6.234,-0.55],
      [3.708,6.244,13.142],
      [-2.385,6.841,13.18],
      [2.387,-6.849,12.937],
      [-3.702,-6.234,12.975],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [0,5,4],
      [4,1,0],
      [1,4,6],
      [6,2,1],
      [7,0,3],
      [0,7,5],
      [6,3,2],
      [3,6,7],
      [4,5,6],
      [7,6,5],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[3.707,6.241],[-2.385,6.839]],
    margin: 0.44,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,3.56,0.641],[4.64,6.65,0.58],[7.55,9.56,0.58],[10.46,12.47,0.58]],
    depth: 0.41,
    arch: 0,
    crown: 13.11,
    sill: true,
    ledge: 4.08,
  },
  {
    line: [[-3.702,-6.237],[2.386,-6.851]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,3.5,0.641],[4.58,6.54,0.58],[7.44,9.41,0.58],[10.31,12.27,0.58]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "den-texstraat-28-amsterdam",
  name: "Den Texstraat 28 (Amsterdam)",
  description: "Den Texstraat 28 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-14_07-34-51_00883/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000003243?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
