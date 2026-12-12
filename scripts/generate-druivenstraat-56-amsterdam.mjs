// Druivenstraat 56 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012142487",
  origin: [121941.82,491665.1],
  groundHeight: 44.319,
  groundSamplePoints: [[3.746,-1.037],[3.263,-2.797],[4.228,0.722],[4.759,-1.315]],
  groundNapM: 1.329,
  parts: [
  {
    vertices: [
      [-3.425,-2.827,-0.55],
      [-1.477,4.209,-0.55],
      [3.41,2.853,-0.55],
      [1.48,-4.186,-0.55],
      [-1.477,4.209,7.301],
      [-3.425,-2.827,7.285],
      [3.41,2.853,7.307],
      [1.48,-4.186,7.292],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [5,1,0],
      [1,5,4],
      [1,4,2],
      [6,2,4],
      [5,0,3],
      [3,7,5],
      [2,6,7],
      [7,3,2],
      [4,5,6],
      [7,6,5],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[1.479,-4.2],[3.409,2.839]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,3.35,0.72],[4.54,6.61,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 7.25,
    sill: false,
    ledge: 3.87,
  },
];

await canalBuilding(survey, facades, {
  slug: "druivenstraat-56-amsterdam",
  name: "Druivenstraat 56",
  description: "De gevel aan de waterzijde is circa 7,3 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 2 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-09-02_12-37-27_00341/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
