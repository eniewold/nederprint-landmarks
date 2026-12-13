// Pand 12180962 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012180962",
  origin: [122735.04,486197.39],
  groundHeight: 43.308,
  groundSamplePoints: [[-0.916,3.109],[-2.497,2.615],[0.665,3.603],[-1.229,4.111]],
  groundNapM: 0.318,
  parts: [
  {
    vertices: [
      [-3.679,0.833,-0.55],
      [2.647,2.807,-0.55],
      [3.608,-0.867,-0.55],
      [-2.563,-2.794,-0.55],
      [2.647,2.807,2.89],
      [-3.679,0.833,2.985],
      [3.608,-0.867,2.852],
      [-2.563,-2.794,2.944],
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
    line: [[2.649,2.808],[-3.676,0.833]],
    margin: 0.44,
    bays: 3,
    entrance: -1,
    storeys: [[0.53,2.22,0.509]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[-2.561,-2.793],[3.61,-0.866]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,2.19,0.663]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12180962-amsterdam",
  name: "Pand 12180962 (Amsterdam)",
  description: "Pand 12180962 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 3 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-19_10-17-35_00107/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
