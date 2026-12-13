// Eerste Weteringdwarsstraat 45 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012177291",
  origin: [121044.82,486127.73],
  groundHeight: 43.788,
  groundSamplePoints: [[-1.09,-4.787],[-0.062,-5.012],[-2.117,-4.562],[-1.314,-5.812]],
  groundNapM: 0.798,
  parts: [
  {
    vertices: [
      [-1.239,3.932,-0.55],
      [2.858,2.979,-0.55],
      [1.254,-3.923,-0.55],
      [-2.857,-3.022,-0.55],
      [-2.571,-1.794,-0.55],
      [1.571,-2.559,-0.55],
      [-1.239,3.932,12.339],
      [-2.571,-1.794,12.242],
      [2.858,2.979,12.489],
      [1.571,-2.559,12.395],
      [-2.857,-3.022,9.888],
      [1.254,-3.923,9.782],
    ],
    faces: [
      [5,0,1],
      [4,5,2],
      [2,3,4],
      [0,5,4],
      [7,0,4],
      [0,7,6],
      [0,6,1],
      [8,1,6],
      [1,8,9],
      [9,5,1],
      [10,4,3],
      [4,10,7],
      [11,3,2],
      [3,11,10],
      [5,9,11],
      [11,2,5],
      [6,7,9],
      [9,8,6],
      [11,9,7],
      [7,10,11],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-2.856,-3.018],[1.254,-3.918]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.64,4.02,0.72],[4.72,6.83,0.58],[7.73,9.84,0.58]],
    depth: 0.41,
    arch: 0,
    crown: 10.76,
    sill: true,
    ledge: 4.44,
  },
];

await canalBuilding(survey, facades, {
  slug: "eerste-weteringdwarsstraat-45-amsterdam",
  name: "Eerste Weteringdwarsstraat 45 (Amsterdam)",
  description: "Eerste Weteringdwarsstraat 45 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-14_05-25-22_00366/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000002565?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
