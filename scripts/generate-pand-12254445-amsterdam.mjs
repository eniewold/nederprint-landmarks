// Pand 12254445 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012254445",
  origin: [121908.55,486843.49],
  groundHeight: 43.985,
  groundSamplePoints: [[1.527,2.256],[0.333,3.066],[2.721,1.446],[2.116,3.125]],
  groundNapM: 0.995,
  parts: [
  {
    vertices: [
      [3.158,-0.494,-0.55],
      [1.617,-2.767,-0.55],
      [-3.161,0.473,-0.55],
      [-1.618,2.746,-0.55],
      [1.617,-2.767,3.193],
      [3.158,-0.494,3.135],
      [-1.618,2.746,3.095],
      [-3.161,0.473,3.153],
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
    line: [[3.158,-0.481],[-1.619,2.758]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,2.43,0.616]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12254445-amsterdam",
  name: "Pand 12254445 (Amsterdam)",
  description: "Pand 12254445 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-19_03-28-47_03720/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
