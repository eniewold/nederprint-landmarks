// Pand 12254458 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012254458",
  origin: [121884.76,486859.69],
  groundHeight: 43.974,
  groundSamplePoints: [[1.532,2.252],[0.341,3.059],[2.724,1.445],[2.121,3.121]],
  groundNapM: 0.984,
  parts: [
  {
    vertices: [
      [3.159,-0.493,-0.55],
      [1.614,-2.769,-0.55],
      [-3.151,0.461,-0.55],
      [-1.608,2.736,-0.55],
      [1.614,-2.769,3.163],
      [3.159,-0.493,3.124],
      [-1.608,2.736,3.096],
      [-3.151,0.461,3.134],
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
    line: [[3.158,-0.48],[-1.608,2.748]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,2.43,0.614]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12254458-amsterdam",
  name: "Pand 12254458 (Amsterdam)",
  description: "Pand 12254458 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-19_03-28-47_03726/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
