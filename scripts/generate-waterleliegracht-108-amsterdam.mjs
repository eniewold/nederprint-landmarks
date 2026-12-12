// Waterleliegracht 108 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012220647",
  origin: [119779.32,488571.31],
  groundHeight: 43.655,
  groundSamplePoints: [[-0.891,3.875],[-0.078,4.063],[-1.703,3.688],[-1.127,4.899]],
  groundNapM: 0.665,
  parts: [
  {
    vertices: [
      [2.208,-2.14,-0.55],
      [-1.09,-2.683,-0.55],
      [-2.211,2.184,-0.55],
      [1.039,2.934,-0.55],
      [-2.211,2.184,3.515],
      [-1.09,-2.683,3.512],
      [1.039,2.934,3.488],
      [2.208,-2.14,3.485],
    ],
    faces: [
      [3,1,2],
      [1,3,0],
      [5,2,1],
      [2,5,4],
      [2,4,6],
      [6,3,2],
      [3,6,7],
      [7,0,3],
      [7,1,0],
      [1,7,5],
      [6,4,5],
      [5,7,6],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[1.038,2.935],[-2.212,2.185]],
    margin: 0.24,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,2.81,0.72]],
    depth: 0.36,
    arch: 0,
    crown: 3.45,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "waterleliegracht-108-amsterdam",
  name: "Waterleliegracht 108",
  description: "De gevel aan de waterzijde is circa 3,34 m breed met een uitstekende daklijst. Het model heeft 1 vensteras en 1 bouwlaag aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-18_07-44-47_02997/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
