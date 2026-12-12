// Pand bij Zuidelijke Singel (240795) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012240795",
  origin: [121884.11,491156.95],
  groundHeight: 44.629,
  groundSamplePoints: [[2.547,-0.688],[2.448,-1.053]],
  groundNapM: 1.639,
  courts: 0,
  parts: [
  {
    vertices: [
      [-1.042,1.085,-0.55],
      [1.443,0.411,-0.55],
      [1.047,-1.048,-0.55],
      [-1.438,-0.374,-0.55],
      [1.443,0.411,2.511],
      [-1.042,1.085,2.515],
      [1.047,-1.048,2.499],
      [-1.438,-0.374,2.504],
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
    line: [[-1.123,-0.459],[0.732,-0.963]],
    margin: 0.15,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,1.82,0.72]],
    depth: 0.12,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-bij-zuidelijke-singel-240795-amsterdam",
  name: "Pand bij Zuidelijke Singel (240795)",
  description: "De gevel aan de waterzijde is circa 1,92 m breed. Het model heeft 1 vensteras en 1 bouwlaag aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-09-15_12-05-19_01422/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
