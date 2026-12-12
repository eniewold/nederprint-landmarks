// Pand bij Zuidelijke Singel (240797) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012240797",
  origin: [121877.09,491131.41],
  groundHeight: 44.65,
  groundSamplePoints: [[2.592,-0.686],[2.688,-0.321]],
  groundNapM: 1.66,
  courts: 0,
  parts: [
  {
    vertices: [
      [1.095,-1.058,-0.55],
      [-1.47,-0.381,-0.55],
      [-1.086,1.079,-0.55],
      [1.48,0.404,-0.55],
      [-1.47,-0.381,2.431],
      [1.095,-1.058,2.409],
      [1.48,0.404,2.418],
      [-1.086,1.079,2.439],
    ],
    faces: [
      [3,1,2],
      [1,3,0],
      [5,1,0],
      [1,5,4],
      [3,6,5],
      [5,0,3],
      [4,2,1],
      [2,4,7],
      [2,7,6],
      [6,3,2],
      [4,5,6],
      [6,7,4],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[1.13,0.496],[-0.736,0.987]],
    margin: 0.15,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,1.74,0.72]],
    depth: 0.12,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-bij-zuidelijke-singel-240797-amsterdam",
  name: "Pand bij Zuidelijke Singel (240797)",
  description: "De gevel aan de waterzijde is circa 1,93 m breed. Het model heeft 1 vensteras en 1 bouwlaag aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-09-15_12-05-19_01416/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
