// Den Texstraat 41 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012179717",
  origin: [121486.89,485785.6],
  groundHeight: 44.196,
  groundSamplePoints: [[0.788,7.888],[-0.71,8.039],[2.285,7.738],[0.893,8.933]],
  groundNapM: 1.206,
  parts: [
  {
    vertices: [
      [2.327,-6.883,-0.55],
      [-3.653,-6.193,-0.55],
      [-2.341,6.848,-0.55],
      [3.647,6.246,-0.55],
      [3.424,4.024,-0.55],
      [-2.453,5.736,-0.55],
      [3.424,4.024,14.277],
      [3.424,4.024,13.972],
      [-2.453,5.736,13.885],
      [-2.453,5.736,14.362],
      [-3.653,-6.193,14.029],
      [-2.341,6.848,13.748],
      [3.647,6.246,13.698],
      [2.327,-6.883,13.973],
    ],
    faces: [
      [5,3,4],
      [4,0,1],
      [3,5,2],
      [5,4,1],
      [8,9,7],
      [6,7,9],
      [8,5,1],
      [8,10,9],
      [10,8,1],
      [11,2,5],
      [5,8,11],
      [3,12,4],
      [7,4,12],
      [2,11,12],
      [12,3,2],
      [13,1,0],
      [1,13,10],
      [7,6,13],
      [0,4,7],
      [7,13,0],
      [8,7,12],
      [12,11,8],
      [9,10,6],
      [13,6,10],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-3.653,-6.195],[2.327,-6.885]],
    margin: 0.44,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,3.83,0.634],[4.91,7.11,0.58],[8.01,10.22,0.58],[11.12,13.32,0.58]],
    depth: 0.41,
    arch: 0,
    crown: 13.96,
    sill: true,
    ledge: 4.35,
  },
  {
    line: [[3.647,6.244],[-2.342,6.846]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,3.76,0.634],[4.84,6.99,0.58],[7.89,10.04,0.58],[10.94,13.09,0.58]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "den-texstraat-41-amsterdam",
  name: "Den Texstraat 41 (Amsterdam)",
  description: "Den Texstraat 41 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-14_07-34-51_00873/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000003243?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
