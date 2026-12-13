// Den Texstraat 5 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012179439",
  origin: [121363.97,485798.34],
  groundHeight: 43.901,
  groundSamplePoints: [[-0.837,-8.32],[0.655,-8.47],[-2.33,-8.17],[-0.942,-9.365]],
  groundNapM: 0.911,
  parts: [
  {
    vertices: [
      [2.284,-7.274,-0.55],
      [-3.686,-6.675,-0.55],
      [-2.282,7.276,-0.55],
      [3.681,6.675,-0.55],
      [3.453,4.399,-0.55],
      [-2.481,5.302,-0.55],
      [3.453,4.399,14.089],
      [3.453,4.399,0.942],
      [-2.481,5.302,0.964],
      [-2.481,5.302,14.086],
      [3.681,6.675,0.934],
      [-2.282,7.276,0.957],
      [-3.686,-6.675,14.209],
      [2.284,-7.274,14.208],
    ],
    faces: [
      [4,0,1],
      [3,5,2],
      [5,3,4],
      [5,4,1],
      [8,9,6],
      [6,7,8],
      [3,10,4],
      [7,4,10],
      [11,2,5],
      [5,8,11],
      [2,11,10],
      [10,3,2],
      [8,5,1],
      [8,12,9],
      [12,8,1],
      [13,1,0],
      [1,13,12],
      [7,6,13],
      [0,4,7],
      [7,13,0],
      [8,7,10],
      [10,11,8],
      [9,12,6],
      [13,6,12],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-3.687,-6.677],[2.283,-7.277]],
    margin: 0.44,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,3.9,0.633],[4.98,7.23,0.58],[8.13,10.38,0.58],[11.28,13.53,0.58]],
    depth: 0.41,
    arch: 0,
    crown: 14.17,
    sill: true,
    ledge: 4.42,
  },
];

await canalBuilding(survey, facades, {
  slug: "den-texstraat-5-12179439-amsterdam",
  name: "Den Texstraat 5 (Amsterdam)",
  description: "Den Texstraat 5 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-14_07-34-51_00897/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000003243?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
