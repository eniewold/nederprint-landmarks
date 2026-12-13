// Pand 12181348 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012181348",
  origin: [122858.42,486235.94],
  groundHeight: 43.13,
  groundSamplePoints: [[-0.979,3.136],[-2.522,2.654],[0.564,3.618],[-1.292,4.138]],
  groundNapM: 0.14,
  parts: [
  {
    vertices: [
      [2.506,2.811,-0.55],
      [3.658,-0.877,-0.55],
      [-2.514,-2.804,-0.55],
      [-3.665,0.884,-0.55],
      [-2.514,-2.804,2.942],
      [3.658,-0.877,2.981],
      [-3.665,0.884,3.148],
      [2.506,2.811,3.187],
    ],
    faces: [
      [3,1,2],
      [1,3,0],
      [4,2,1],
      [1,5,4],
      [4,3,2],
      [3,4,6],
      [3,6,0],
      [7,0,6],
      [0,7,5],
      [5,1,0],
      [6,4,5],
      [5,7,6],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[2.509,2.811],[-3.662,0.884]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,2.46,0.663]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[-2.511,-2.803],[3.66,-0.876]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,2.3,0.663]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12181348-amsterdam",
  name: "Pand 12181348 (Amsterdam)",
  description: "Pand 12181348 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-19_10-17-35_00074/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
