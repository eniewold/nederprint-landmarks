// Nassaukade 57 · pand 152876 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012152876",
  origin: [120390.14,488254.36],
  groundHeight: 43.812,
  groundSamplePoints: [[7.253,1.402],[7.361,2.965],[7.145,-0.161],[8.3,1.33]],
  groundNapM: 0.822,
  parts: [
  {
    vertices: [
      [5.947,1.492,-0.55],
      [5.689,-1.63,-0.55],
      [-5.142,-4.532,-0.55],
      [-6.676,1.193,-0.55],
      [6.121,4.622,-0.55],
      [5.689,-1.63,16.917],
      [5.947,1.492,16.949],
      [-6.676,1.193,16.579],
      [-5.142,-4.532,16.58],
      [6.121,4.622,16.978],
    ],
    faces: [
      [3,1,2],
      [0,3,4],
      [1,3,0],
      [0,6,5],
      [5,1,0],
      [7,3,2],
      [2,8,7],
      [8,2,1],
      [1,5,8],
      [3,7,4],
      [9,4,7],
      [4,9,6],
      [6,0,4],
      [8,5,7],
      [9,7,6],
      [6,7,5],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[5.69,-1.631],[6.122,4.621]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,3.21,0.72],[4.4,6.6,0.65],[7.61,9.82,0.65],[10.83,13.03,0.65],[14.04,16.24,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 16.88,
    sill: false,
    ledge: 3.73,
  },
];

await canalBuilding(survey, facades, {
  slug: "nassaukade-57-12152876-amsterdam",
  name: "Nassaukade 57 · pand 152876",
  description: "De gevel aan de waterzijde is circa 6,27 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 5 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-17_11-17-15_01323/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
