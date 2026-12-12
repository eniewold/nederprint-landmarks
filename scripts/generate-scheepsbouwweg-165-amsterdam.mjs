// Scheepsbouwweg 165 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012249179",
  origin: [121823.45,491161.46],
  groundHeight: 44.238,
  groundSamplePoints: [[7.515,-2.085],[7.817,-0.996],[7.214,-3.174],[6.504,-1.805]],
  groundNapM: 1.248,
  parts: [
  {
    vertices: [
      [-4.595,3.632,-0.55],
      [5.806,0.75,-0.55],
      [4.599,-3.606,-0.55],
      [-5.802,-0.718,-0.55],
      [-1.791,2.855,-0.55],
      [-3.811,-1.272,-0.55],
      [4.599,-3.606,7.015],
      [5.806,0.75,6.873],
      [-3.811,-1.272,6.913],
      [-3.811,-1.272,3.54],
      [-1.791,2.855,6.781],
      [-1.791,2.855,3.535],
      [-4.595,3.632,3.568],
      [-5.802,-0.718,3.563],
    ],
    faces: [
      [4,1,2],
      [0,5,3],
      [5,0,4],
      [5,4,2],
      [1,7,2],
      [6,2,7],
      [9,5,2],
      [9,6,8],
      [6,9,2],
      [10,11,9],
      [9,8,10],
      [13,0,3],
      [0,13,12],
      [9,3,5],
      [3,9,13],
      [11,10,7],
      [1,4,11],
      [11,7,1],
      [0,12,11],
      [11,4,0],
      [8,6,10],
      [7,10,6],
      [13,9,12],
      [11,12,9],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[4.599,-3.622],[5.806,0.734]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,3.16,0.72],[4.35,6.22,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 6.86,
    sill: false,
    ledge: 3.68,
  },
];

await canalBuilding(survey, facades, {
  slug: "scheepsbouwweg-165-amsterdam",
  name: "Scheepsbouwweg 165",
  description: "De gevel aan de waterzijde is circa 4,52 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 2 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2024/360geo/recording_2024-10-03_11-26-22_00387/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
