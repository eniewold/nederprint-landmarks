// Pand bij Oudezijds Kolk (571535) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012571535",
  origin: [121877.57,487659.76],
  groundHeight: 45.274,
  groundSamplePoints: [[-2.861,3.071],[-1.831,4.09],[-3.891,2.052],[-3.599,3.817]],
  groundNapM: 2.284,
  parts: [
  {
    vertices: [
      [0.149,4.151,-0.55],
      [3.92,-0.099,-0.55],
      [-0.039,-4.137,-0.55],
      [-3.972,0.075,-0.55],
      [0.952,3.246,-0.55],
      [-3.063,-0.898,-0.55],
      [-0.039,-4.137,11.302],
      [3.92,-0.099,11.253],
      [-3.063,-0.898,11.463],
      [0.149,4.151,12.479],
      [-3.972,0.075,12.636],
      [0.952,3.246,11.415],
    ],
    faces: [
      [5,1,2],
      [4,3,0],
      [1,5,4],
      [3,4,5],
      [1,7,2],
      [6,2,7],
      [6,5,2],
      [5,6,8],
      [3,10,9],
      [9,0,3],
      [8,3,5],
      [3,8,10],
      [0,9,11],
      [11,4,0],
      [4,11,7],
      [7,1,4],
      [10,8,11],
      [11,9,10],
      [8,6,7],
      [7,11,8],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[0.149,4.149],[-3.971,0.073]],
    margin: 0.24,
    bays: 4,
    entrance: 0,
    storeys: [[0.81,4.72,0.72],[5.24,7.83,0.58],[8.73,11.33,0.58]],
    depth: 0.36,
    arch: 0,
    crown: 12.25,
    sill: true,
    ledge: 4.96,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-bij-oudezijds-kolk-571535-amsterdam",
  name: "Pand bij Oudezijds Kolk (571535)",
  description: "De gevel aan de waterzijde is circa 5,8 m breed met een uitstekende daklijst. Het model heeft 4 vensterassen en 3 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2024/kempkes/Job_20250114_1026_Track08_Sphere_00114/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
