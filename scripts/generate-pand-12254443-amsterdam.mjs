// Pand 12254443 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012254443",
  origin: [121918.16,486836.97],
  groundHeight: 43.967,
  groundSamplePoints: [[1.539,2.251],[0.308,3.086],[2.77,1.416],[2.128,3.12]],
  groundNapM: 0.977,
  parts: [
  {
    vertices: [
      [3.244,-0.549,-0.55],
      [1.668,-2.799,-0.55],
      [-3.223,0.516,-0.55],
      [-1.681,2.791,-0.55],
      [1.668,-2.799,3.164],
      [3.244,-0.549,3.132],
      [-1.681,2.791,3.12],
      [-3.223,0.516,3.153],
    ],
    faces: [
      [3,1,2],
      [1,3,0],
      [0,5,1],
      [4,1,5],
      [3,6,0],
      [5,0,6],
      [7,2,1],
      [1,4,7],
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
    line: [[3.243,-0.536],[-1.681,2.803]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,2.45,0.629]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12254443-amsterdam",
  name: "Pand 12254443 (Amsterdam)",
  description: "Pand 12254443 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-19_03-28-47_03718/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
