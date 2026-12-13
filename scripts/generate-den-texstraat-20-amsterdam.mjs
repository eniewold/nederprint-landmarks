// Den Texstraat 20 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012179379",
  origin: [121409.48,485765.16],
  groundHeight: 44.193,
  groundSamplePoints: [[0.798,7.892],[2.344,7.738],[-0.748,8.046],[0.902,8.937]],
  groundNapM: 1.203,
  parts: [
  {
    vertices: [
      [-2.428,6.859,-0.55],
      [3.757,6.243,-0.55],
      [2.436,-6.852,-0.55],
      [-3.747,-6.23,-0.55],
      [3.757,6.243,14.079],
      [-2.428,6.859,14.099],
      [2.436,-6.852,13.816],
      [-3.747,-6.23,13.836],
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
    line: [[3.757,6.241],[-2.428,6.856]],
    margin: 0.44,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,3.86,0.648],[4.94,7.16,0.58],[8.06,10.28,0.58],[11.18,13.4,0.58]],
    depth: 0.41,
    arch: 0,
    crown: 14.04,
    sill: true,
    ledge: 4.38,
  },
  {
    line: [[-3.748,-6.232],[2.436,-6.855]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,3.78,0.648],[4.86,7.02,0.58],[7.92,10.09,0.58],[10.99,13.15,0.58]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "den-texstraat-20-amsterdam",
  name: "Den Texstraat 20 (Amsterdam)",
  description: "Den Texstraat 20 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-14_07-34-51_00886/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000003243?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
