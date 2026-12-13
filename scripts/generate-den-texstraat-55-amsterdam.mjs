// Den Texstraat 55 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012179091",
  origin: [121529.08,485780.18],
  groundHeight: 44.043,
  groundSamplePoints: [[-0.679,-6.706],[-2.049,-6.567],[0.691,-6.844],[-0.785,-7.75]],
  groundNapM: 1.053,
  parts: [
  {
    vertices: [
      [2.197,-5.637,-0.55],
      [-3.282,-5.083,-0.55],
      [-2.204,5.643,-0.55],
      [3.277,5.093,-0.55],
      [-3.282,-5.083,13.638],
      [2.197,-5.637,13.665],
      [3.277,5.093,13.391],
      [-2.204,5.643,13.364],
    ],
    faces: [
      [3,1,2],
      [1,3,0],
      [4,1,0],
      [0,5,4],
      [3,6,0],
      [5,0,6],
      [7,2,1],
      [1,4,7],
      [2,7,3],
      [6,3,7],
      [4,5,6],
      [6,7,4],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-3.283,-5.085],[2.197,-5.64]],
    margin: 0.44,
    bays: 2,
    entrance: 0,
    storeys: [[0.53,3.72,0.594],[4.8,6.92,0.58],[7.82,9.94,0.58],[10.84,12.96,0.58]],
    depth: 0.41,
    arch: 0.35,
    crown: 13.6,
    sill: true,
    ledge: 4.24,
  },
  {
    line: [[3.276,5.09],[-2.205,5.641]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,3.64,0.594],[4.72,6.78,0.58],[7.68,9.74,0.58],[10.64,12.7,0.58]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "den-texstraat-55-amsterdam",
  name: "Den Texstraat 55 (Amsterdam)",
  description: "Den Texstraat 55 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-14_07-34-51_00864/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000003243?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
