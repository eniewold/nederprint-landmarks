// Pand bij Zuidelijke Singel (240860) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012240860",
  origin: [121829.41,490958.83],
  groundHeight: 44.711,
  groundSamplePoints: [[2.578,-0.713],[2.679,-0.35]],
  groundNapM: 1.721,
  sourceNote: " Laag bijgebouw met een vereenvoudigde toegang.",
  courts: 0,
  parts: [
  {
    vertices: [
      [-1.074,1.095,-0.55],
      [1.48,0.392,-0.55],
      [1.076,-1.063,-0.55],
      [-1.475,-0.36,-0.55],
      [1.48,0.392,2.356],
      [-1.074,1.095,2.432],
      [1.076,-1.063,2.328],
      [-1.475,-0.36,2.404],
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
    line: [[-1.476,-0.375],[1.075,-1.078]],
    margin: 0.12,
    bays: 1,
    entrance: 0,
    storeys: [[0.1,1.95,0.6991438915919259]],
    depth: 0.14,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-bij-zuidelijke-singel-240860-amsterdam",
  name: "Pand bij Zuidelijke Singel (240860)",
  description: "De gevel aan de waterzijde is circa 2,65 m breed. Het model heeft 1 vensteras en 1 bouwlaag aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2024/360geo/recording_2024-10-03_11-26-22_02764/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
