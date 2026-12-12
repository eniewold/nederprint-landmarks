// Zandhoek 22 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012180354",
  origin: [121169.6,489010.98],
  groundHeight: 43.995,
  groundSamplePoints: [[-1.311,3.518],[-1.212,4.563]],
  groundNapM: 1.005,
  parts: [
  {
    vertices: [
      [3.459,1.712,-0.55],
      [3.069,-2.317,-0.55],
      [-3.46,-1.697,-0.55],
      [-3.072,2.333,-0.55],
      [-3.254,0.443,-0.55],
      [3.274,-0.199,-0.55],
      [-3.072,2.333,2.487],
      [-3.254,0.443,4.933],
      [3.459,1.712,2.4],
      [-3.46,-1.697,2.11],
      [3.069,-2.317,2.083],
      [3.274,-0.199,4.875],
    ],
    faces: [
      [4,3,0],
      [5,1,2],
      [5,4,0],
      [4,5,2],
      [6,3,4],
      [4,7,6],
      [3,6,8],
      [8,0,3],
      [9,4,2],
      [4,9,7],
      [10,2,1],
      [2,10,9],
      [0,8,5],
      [11,5,8],
      [5,11,10],
      [10,1,5],
      [6,7,11],
      [11,8,6],
      [10,11,7],
      [7,9,10],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[3.459,1.709],[-3.071,2.329]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,2.42,0.72]],
    depth: 0.36,
    arch: 0.35,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "zandhoek-22-amsterdam",
  name: "Zandhoek 22",
  description: "De gevel aan de waterzijde is circa 6,56 m breed. Het model heeft 3 vensterassen en 1 bouwlaag aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-17_11-17-15_00569/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
