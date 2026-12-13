// Den Texstraat 23 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012179511",
  origin: [121430.89,485791.7],
  groundHeight: 44.122,
  groundSamplePoints: [[-0.899,-8.277],[-2.414,-8.122],[0.616,-8.432],[-1.006,-9.322]],
  groundNapM: 1.132,
  parts: [
  {
    vertices: [
      [2.269,-7.242,-0.55],
      [-3.791,-6.621,-0.55],
      [-2.483,6.394,-0.55],
      [-0.47,6.192,-0.55],
      [-0.345,7.44,-0.55],
      [3.703,7.034,-0.55],
      [-3.791,-6.621,14.269],
      [2.269,-7.242,14.202],
      [-0.345,7.44,13.91],
      [-0.47,6.192,13.94],
      [3.703,7.034,13.865],
      [-2.483,6.394,13.962],
    ],
    faces: [
      [3,1,2],
      [3,4,5],
      [1,3,0],
      [3,5,0],
      [7,1,0],
      [1,7,6],
      [8,4,3],
      [3,9,8],
      [4,8,10],
      [10,5,4],
      [5,10,0],
      [7,0,10],
      [2,11,9],
      [9,3,2],
      [11,2,1],
      [1,6,11],
      [10,8,9],
      [6,7,9],
      [9,11,6],
      [10,9,7],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-3.792,-6.624],[2.268,-7.244]],
    margin: 0.44,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,3.9,0.639],[4.98,7.23,0.58],[8.13,10.38,0.58],[11.28,13.53,0.58]],
    depth: 0.41,
    arch: 0,
    crown: 14.17,
    sill: true,
    ledge: 4.42,
  },
];

await canalBuilding(survey, facades, {
  slug: "den-texstraat-23-amsterdam",
  name: "Den Texstraat 23 (Amsterdam)",
  description: "Den Texstraat 23 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-14_07-34-51_00883/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000003243?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
