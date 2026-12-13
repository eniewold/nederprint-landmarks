// Nicolaas Witsenstraat 2 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012171228",
  origin: [121550.1,485798.65],
  groundHeight: 44.144,
  groundSamplePoints: [[4.53,-0.275],[4.81,2.415],[4.25,-2.965],[5.574,-0.383]],
  groundNapM: 1.154,
  parts: [
  {
    vertices: [
      [2.628,-5.513,-0.55],
      [-4.014,-4.845,-0.55],
      [-3.315,2.121,-0.55],
      [-2.319,2.02,-0.55],
      [-1.938,5.819,-0.55],
      [3.747,5.248,-0.55],
      [-2.034,-5.044,-0.55],
      [-0.786,5.704,-0.55],
      [-2.319,2.02,14.74],
      [-3.315,2.121,11.936],
      [-1.938,5.819,14.577],
      [-4.014,-4.845,12.237],
      [-2.034,-5.044,17.819],
      [-0.786,5.704,17.822],
      [2.628,-5.513,18.111],
      [3.747,5.248,18.107],
    ],
    faces: [
      [3,1,2],
      [3,4,7],
      [3,5,0],
      [1,3,6],
      [5,3,7],
      [6,3,0],
      [2,9,3],
      [8,3,9],
      [10,4,3],
      [3,8,10],
      [11,1,6],
      [6,12,11],
      [9,2,1],
      [1,11,9],
      [4,10,7],
      [13,7,10],
      [5,15,0],
      [14,0,15],
      [7,13,5],
      [15,5,13],
      [12,6,0],
      [0,14,12],
      [14,15,13],
      [13,12,14],
      [8,13,10],
      [8,9,11],
      [13,8,12],
      [8,11,12],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[2.627,-5.515],[3.747,5.245]],
    margin: 0.44,
    bays: 5,
    entrance: 0,
    storeys: [[0.53,4.01,0.527],[5.09,7.49,0.527],[8.39,10.8,0.527],[11.7,14.11,0.527],[15.01,17.41,0.527]],
    depth: 0.41,
    arch: 0,
    crown: 18.05,
    sill: false,
    ledge: 4.53,
  },
];

await canalBuilding(survey, facades, {
  slug: "nicolaas-witsenstraat-2-amsterdam",
  name: "Nicolaas Witsenstraat 2 (Amsterdam)",
  description: "Nicolaas Witsenstraat 2 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 5 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-14_07-34-51_00979/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000003862?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
