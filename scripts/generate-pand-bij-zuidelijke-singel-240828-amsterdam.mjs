// Pand bij Zuidelijke Singel (240828) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012240828",
  origin: [121860.54,491071.08],
  groundHeight: 44.675,
  groundSamplePoints: [[2.588,-0.695],[2.685,-0.33]],
  groundNapM: 1.685,
  courts: 0,
  parts: [
  {
    vertices: [
      [-1.092,1.083,-0.55],
      [1.479,0.399,-0.55],
      [1.089,-1.062,-0.55],
      [-1.482,-0.377,-0.55],
      [1.479,0.399,2.405],
      [-1.092,1.083,2.464],
      [1.089,-1.062,2.497],
      [-1.482,-0.377,2.555],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [0,5,4],
      [4,1,0],
      [1,4,2],
      [6,2,4],
      [5,0,3],
      [3,7,5],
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
    line: [[-1.129,-0.471],[0.736,-0.968]],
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
  slug: "pand-bij-zuidelijke-singel-240828-amsterdam",
  name: "Pand bij Zuidelijke Singel (240828)",
  description: "De gevel aan de waterzijde is circa 1,93 m breed. Het model heeft 1 vensteras en 1 bouwlaag aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-09-15_12-05-19_01404/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
