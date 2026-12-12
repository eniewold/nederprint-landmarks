// Jan Luijkenstraat 2 · pand 187967 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012187967",
  origin: [120769.35,486007.59],
  groundHeight: 43.838,
  groundSamplePoints: [[2.144,2.57],[2.834,1.994],[1.455,3.146],[2.818,3.376]],
  groundNapM: 0.848,
  parts: [
  {
    vertices: [
      [0.096,-2.693,-0.55],
      [-2.662,-0.39,-0.55],
      [-0.099,2.682,-0.55],
      [2.658,0.378,-0.55],
      [0.096,-2.693,2.809],
      [-2.662,-0.39,2.803],
      [2.658,0.378,2.807],
      [-0.099,2.682,2.801],
    ],
    faces: [
      [3,1,2],
      [1,3,0],
      [5,1,0],
      [0,4,5],
      [3,6,0],
      [4,0,6],
      [7,2,1],
      [1,5,7],
      [2,7,3],
      [6,3,7],
      [5,4,6],
      [6,7,5],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[2.658,0.382],[-0.1,2.686]],
    margin: 0.24,
    bays: 2,
    entrance: 0,
    storeys: [[0.53,2.12,0.72]],
    depth: 0.36,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "jan-luijkenstraat-2-12187967-amsterdam",
  name: "Jan Luijkenstraat 2 · pand 187967",
  description: "De gevel aan de waterzijde is circa 3,59 m breed. Het model heeft 2 vensterassen en 1 bouwlaag aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-09-29_08-09-56_01346/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
