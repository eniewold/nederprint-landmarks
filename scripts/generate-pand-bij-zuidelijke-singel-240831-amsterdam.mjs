// Pand bij Zuidelijke Singel (240831) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012240831",
  origin: [121849.33,491030.6],
  groundHeight: 44.704,
  groundSamplePoints: [[2.595,-0.686],[2.692,-0.321]],
  groundNapM: 1.714,
  sourceNote: " Laag bijgebouw met een vereenvoudigde toegang.",
  courts: 0,
  parts: [
  {
    vertices: [
      [1.096,-1.052,-0.55],
      [-1.475,-0.367,-0.55],
      [-1.085,1.093,-0.55],
      [1.486,0.408,-0.55],
      [-1.475,-0.367,2.424],
      [1.096,-1.052,2.362],
      [1.486,0.408,2.37],
      [-1.085,1.093,2.431],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [5,1,0],
      [1,5,4],
      [3,6,5],
      [5,0,3],
      [4,2,1],
      [2,4,7],
      [2,7,6],
      [6,3,2],
      [4,5,7],
      [6,7,5],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-1.086,1.078],[-1.475,-0.382]],
    margin: 0.12,
    bays: 1,
    entrance: 0,
    storeys: [[0.1,1.95,0.76]],
    depth: 0.14,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-bij-zuidelijke-singel-240831-amsterdam",
  name: "Pand bij Zuidelijke Singel (240831)",
  description: "De gevel aan de waterzijde is circa 1,51 m breed. Het model heeft 1 vensteras en 1 bouwlaag aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-09-15_12-05-19_01395/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
