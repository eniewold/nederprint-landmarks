// Weteringschans 68 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012179444",
  origin: [121361.03,485831.6],
  groundHeight: 44.309,
  groundSamplePoints: [[0.707,7.039],[2.213,6.888],[-0.799,7.191],[0.812,8.084]],
  groundNapM: 1.319,
  parts: [
  {
    vertices: [
      [2.438,-6.001,-0.55],
      [-3.586,-5.396,-0.55],
      [-2.439,6.001,-0.55],
      [3.585,5.396,-0.55],
      [-3.586,-5.396,15.687],
      [2.438,-6.001,15.662],
      [3.585,5.396,15.917],
      [-2.439,6.001,15.942],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [5,1,0],
      [1,5,4],
      [3,6,5],
      [5,0,3],
      [4,2,1],
      [2,4,7],
      [2,7,6],
      [6,3,2],
      [4,5,7],
      [6,7,5],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[3.584,5.393],[-2.44,5.999]],
    margin: 0.44,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,3.46,0.637],[4.54,6.54,0.58],[7.44,9.44,0.58],[10.34,12.34,0.58],[13.24,15.24,0.58]],
    depth: 0.41,
    arch: 0,
    crown: 15.88,
    sill: true,
    ledge: 3.98,
  },
  {
    line: [[-3.586,-5.398],[2.438,-6.004]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,3.4,0.637],[4.48,6.43,0.58],[7.33,9.29,0.58],[10.19,12.14,0.58],[13.04,15.0,0.58]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "weteringschans-68-amsterdam",
  name: "Weteringschans 68 (Amsterdam)",
  description: "Weteringschans 68 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-14_07-34-51_01381/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004862?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
