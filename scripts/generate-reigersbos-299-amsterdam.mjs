// Reigersbos 299 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012197804",
  origin: [126992.4,478593.51],
  groundHeight: 41.235,
  groundSamplePoints: [[-3.212,0.182],[-3.257,-0.646],[-3.166,1.011],[-4.26,0.24]],
  groundNapM: -1.755,
  parts: [
  {
    vertices: [
      [1.785,-1.753,-0.55],
      [-1.954,-1.55,-0.55],
      [-1.773,1.767,-0.55],
      [1.96,1.548,-0.55],
      [-1.954,-1.55,4.158],
      [1.785,-1.753,4.156],
      [1.96,1.548,4.185],
      [-1.773,1.767,4.187],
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
    line: [[1.96,1.549],[-1.773,1.766]],
    margin: 0.24,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,3.5,0.72]],
    depth: 0.36,
    arch: 0,
    crown: 4.14,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "reigersbos-299-amsterdam",
  name: "Reigersbos 299",
  description: "De gevel aan de waterzijde is circa 3,74 m breed met een uitstekende daklijst. Het model heeft 1 vensteras en 1 bouwlaag aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-09-12_13-25-57_00176/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
