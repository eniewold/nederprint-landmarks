// Pand bij Kattensloot (208954) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012208954",
  origin: [120099.45,488159.06],
  groundHeight: 43.343,
  groundSamplePoints: [[-0.886,2.971],[-2.346,2.531],[0.574,3.411],[-1.189,3.976]],
  groundNapM: 0.353,
  parts: [
  {
    vertices: [
      [-3.418,0.799,-0.55],
      [2.423,2.56,-0.55],
      [3.394,-0.802,-0.55],
      [-2.408,-2.551,-0.55],
      [2.423,2.56,2.883],
      [-3.418,0.799,2.96],
      [3.394,-0.802,2.926],
      [-2.408,-2.551,3.002],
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
    line: [[2.424,2.558],[-3.417,0.798]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,2.22,0.72]],
    depth: 0.36,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-bij-kattensloot-208954-amsterdam",
  name: "Pand bij Kattensloot (208954)",
  description: "De gevel aan de waterzijde is circa 6,1 m breed. Het model heeft 3 vensterassen en 1 bouwlaag aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2024/360geo/recording_2024-09-11_10-02-32_00626/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
