// Jacob Catskade 60 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012161573",
  origin: [120230.1,488310.77],
  groundHeight: 43.542,
  groundSamplePoints: [[2.065,-5.377],[3.232,-4.929],[0.898,-5.825],[2.441,-6.357]],
  groundNapM: 0.552,
  parts: [
  {
    vertices: [
      [3.915,-3.22,-0.55],
      [-0.753,-5.011,-0.55],
      [-3.911,3.213,-0.55],
      [0.757,5.006,-0.55],
      [-0.753,-5.011,15.275],
      [3.915,-3.22,15.305],
      [0.757,5.006,14.968],
      [-3.911,3.213,14.937],
    ],
    faces: [
      [3,1,2],
      [1,3,0],
      [4,1,0],
      [0,5,4],
      [3,6,0],
      [5,0,6],
      [7,2,1],
      [1,4,7],
      [2,7,3],
      [6,3,7],
      [4,5,6],
      [6,7,4],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-0.753,-5.012],[3.915,-3.221]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,4.2,0.72],[5.28,7.78,0.58],[8.68,11.19,0.58],[12.09,14.59,0.58]],
    depth: 0.36,
    arch: 0,
    crown: 15.23,
    sill: true,
    ledge: 4.72,
  },
];

await canalBuilding(survey, facades, {
  slug: "jacob-catskade-60-amsterdam",
  name: "Jacob Catskade 60",
  description: "De gevel aan de waterzijde is circa 5,0 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-18_07-44-47_02075/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
