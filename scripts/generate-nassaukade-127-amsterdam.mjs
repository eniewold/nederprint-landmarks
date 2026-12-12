// Nassaukade 127 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012158661",
  origin: [120102.01,487435.23],
  groundHeight: 44.693,
  groundSamplePoints: [[8.904,0.279],[8.826,1.921],[8.981,-1.363],[9.952,0.329]],
  groundNapM: 1.703,
  parts: [
  {
    vertices: [
      [7.715,-3.077,-0.55],
      [-7.477,-3.503,-0.55],
      [-7.629,3.072,-0.55],
      [7.405,3.489,-0.55],
      [-7.477,-3.503,17.924],
      [7.715,-3.077,17.749],
      [7.405,3.489,17.808],
      [-7.629,3.072,17.982],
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
    line: [[7.71,-3.068],[7.4,3.499]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,3.92,0.72],[5.0,7.35,0.58],[8.25,10.59,0.58],[11.49,13.84,0.58],[14.74,17.09,0.58]],
    depth: 0.36,
    arch: 0.35,
    crown: 17.73,
    sill: true,
    ledge: 4.44,
  },
];

await canalBuilding(survey, facades, {
  slug: "nassaukade-127-amsterdam",
  name: "Nassaukade 127",
  description: "De gevel aan de waterzijde is circa 6,57 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 5 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-18_08-56-14_01076/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
