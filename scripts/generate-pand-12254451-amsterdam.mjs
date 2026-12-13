// Pand 12254451 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012254451",
  origin: [121899.76,486871.36],
  groundHeight: 43.963,
  groundSamplePoints: [[1.53,2.251],[0.296,3.085],[2.765,1.416],[2.118,3.121]],
  groundNapM: 0.973,
  parts: [
  {
    vertices: [
      [3.245,-0.55,-0.55],
      [1.681,-2.819,-0.55],
      [-3.235,0.51,-0.55],
      [-1.694,2.789,-0.55],
      [1.681,-2.819,3.182],
      [3.245,-0.55,3.159],
      [-1.694,2.789,3.171],
      [-3.235,0.51,3.194],
    ],
    faces: [
      [3,1,2],
      [1,3,0],
      [0,5,1],
      [4,1,5],
      [3,6,5],
      [5,0,3],
      [4,2,1],
      [2,4,7],
      [6,3,2],
      [2,7,6],
      [4,5,6],
      [6,7,4],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[3.244,-0.537],[-1.695,2.801]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,2.49,0.63]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12254451-amsterdam",
  name: "Pand 12254451 (Amsterdam)",
  description: "Pand 12254451 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-19_03-28-47_03750/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
