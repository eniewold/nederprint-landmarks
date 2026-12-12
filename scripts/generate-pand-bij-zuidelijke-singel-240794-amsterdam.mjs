// Pand bij Zuidelijke Singel (240794) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012240794",
  origin: [121884.51,491158.41],
  groundHeight: 44.671,
  groundSamplePoints: [[2.543,-0.689],[2.444,-1.054]],
  groundNapM: 1.681,
  courts: 0,
  parts: [
  {
    vertices: [
      [1.438,0.41,-0.55],
      [1.043,-1.049,-0.55],
      [-1.442,-0.375,-0.55],
      [-1.047,1.084,-0.55],
      [1.043,-1.049,2.457],
      [1.438,0.41,2.438],
      [-1.047,1.084,2.461],
      [-1.442,-0.375,2.48],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [0,5,1],
      [4,1,5],
      [3,6,5],
      [5,0,3],
      [4,2,1],
      [2,4,7],
      [6,3,2],
      [2,7,6],
      [4,5,7],
      [6,7,5],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-1.127,-0.46],[0.728,-0.964]],
    margin: 0.15,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,1.78,0.72]],
    depth: 0.12,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-bij-zuidelijke-singel-240794-amsterdam",
  name: "Pand bij Zuidelijke Singel (240794)",
  description: "De gevel aan de waterzijde is circa 1,92 m breed. Het model heeft 1 vensteras en 1 bouwlaag aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-09-15_12-05-19_01422/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
