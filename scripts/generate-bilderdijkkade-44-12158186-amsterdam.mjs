// Bilderdijkkade 44 · pand 158186 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012158186",
  origin: [119692.45,486912.99],
  groundHeight: 44.238,
  groundSamplePoints: [[8.053,3.222],[7.501,4.567],[8.606,1.877],[9.025,3.621]],
  groundNapM: 1.248,
  parts: [
  {
    vertices: [
      [5.701,5.398,-0.55],
      [7.91,0.017,-0.55],
      [-5.508,-5.516,-0.55],
      [-7.824,0.188,-0.55],
      [6.819,-0.433,-0.55],
      [6.269,4.014,-0.55],
      [6.819,-0.433,15.951],
      [7.91,0.017,13.289],
      [-5.508,-5.516,15.683],
      [6.269,4.014,15.96],
      [6.269,4.014,13.211],
      [5.701,5.398,15.954],
      [-7.824,0.188,15.662],
      [5.537,2.636,15.939],
    ],
    faces: [
      [3,4,2],
      [5,3,0],
      [4,5,1],
      [3,5,4],
      [7,4,1],
      [4,7,6],
      [8,2,4],
      [4,6,8],
      [0,11,10],
      [10,5,0],
      [9,10,11],
      [5,10,1],
      [7,1,10],
      [3,12,0],
      [11,0,12],
      [12,3,2],
      [2,8,12],
      [9,13,10],
      [8,6,13],
      [11,12,13],
      [13,9,11],
      [8,13,12],
      [6,7,13],
      [10,13,7],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[7.909,0.019],[5.7,5.4]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.3,3.2,0.72],[4.33,6.72,0.65],[7.73,10.11,0.65],[11.12,13.51,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 14.43,
    sill: false,
    ledge: 3.94,
  },
];

await canalBuilding(survey, facades, {
  slug: "bilderdijkkade-44-12158186-amsterdam",
  name: "Bilderdijkkade 44 · pand 158186",
  description: "De gevel aan de waterzijde is circa 5,82 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-31_10-03-10_00928/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
