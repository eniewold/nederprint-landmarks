// Den Texstraat 25 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012179510",
  origin: [121436.88,485790.66],
  groundHeight: 44.051,
  groundSamplePoints: [[0.794,7.857],[-0.741,8.012],[2.33,7.703],[0.899,8.902]],
  groundNapM: 1.061,
  parts: [
  {
    vertices: [
      [2.419,-6.837,-0.55],
      [-3.721,-6.202,-0.55],
      [-2.412,6.826,-0.55],
      [3.73,6.208,-0.55],
      [-3.721,-6.202,14.442],
      [2.419,-6.837,14.463],
      [3.73,6.208,14.086],
      [-2.412,6.826,14.066],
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
    line: [[-3.722,-6.204],[2.418,-6.839]],
    margin: 0.44,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,3.97,0.645],[5.05,7.35,0.58],[8.25,10.56,0.58],[11.46,13.76,0.58]],
    depth: 0.41,
    arch: 0,
    crown: 14.4,
    sill: true,
    ledge: 4.49,
  },
  {
    line: [[3.73,6.205],[-2.412,6.823]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,3.86,0.645],[4.94,7.16,0.58],[8.06,10.28,0.58],[11.18,13.41,0.58]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "den-texstraat-25-amsterdam",
  name: "Den Texstraat 25 (Amsterdam)",
  description: "Den Texstraat 25 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-14_07-34-51_00883/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000003243?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
