// Krom Boomssloot 2 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012182876",
  origin: [121993.65,487287.64],
  groundHeight: 44.618,
  groundSamplePoints: [[4.038,-2.847],[4.413,-1.657],[3.663,-4.037],[5.039,-3.162]],
  groundNapM: 1.628,
  parts: [
  {
    vertices: [
      [1.999,-4.821,-0.55],
      [-4.173,0.992,-0.55],
      [-1.103,4.272,-0.55],
      [3.499,-0.062,-0.55],
      [-4.173,0.992,12.502],
      [1.999,-4.821,12.606],
      [3.499,-0.062,12.559],
      [-1.103,4.272,12.482],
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
    line: [[2.0,-4.821],[3.5,-0.061]],
    margin: 0.24,
    bays: 2,
    entrance: 0,
    storeys: [[0.53,3.38,0.72],[4.46,6.33,0.58],[7.23,9.11,0.58],[10.01,11.89,0.58]],
    depth: 0.36,
    arch: 0.35,
    crown: 12.53,
    sill: true,
    ledge: 3.9,
  },
];

await canalBuilding(survey, facades, {
  slug: "krom-boomssloot-2-amsterdam",
  name: "Krom Boomssloot 2",
  description: "De gevel aan de waterzijde is circa 4,99 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_04-36-25_00917/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
