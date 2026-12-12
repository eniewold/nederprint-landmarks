// Marnixkade 73 · pand 173501 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012173501",
  origin: [120382.58,488000.96],
  groundHeight: 44.219,
  groundSamplePoints: [[-6.795,0.873],[-7.068,0.173],[-6.521,1.572],[-7.772,1.255]],
  groundNapM: 1.229,
  parts: [
  {
    vertices: [
      [4.059,-4.916,-0.55],
      [-6.085,-1.016,-0.55],
      [-4.991,1.78,-0.55],
      [-5.272,2.432,-0.55],
      [-4.572,4.192,-0.55],
      [-3.92,4.47,-0.55],
      [-3.791,4.801,-0.55],
      [5.009,1.501,-0.55],
      [5.92,-0.29,-0.55],
      [-3.92,4.47,15.537],
      [-4.572,4.192,15.543],
      [-5.272,2.432,15.542],
      [-3.791,4.801,15.538],
      [5.009,1.501,15.431],
      [-4.991,1.78,15.536],
      [-6.085,-1.016,15.534],
      [4.059,-4.916,15.41],
      [5.92,-0.29,15.413],
    ],
    faces: [
      [0,1,2],
      [5,3,4],
      [5,6,7],
      [7,8,0],
      [3,5,2],
      [2,5,7],
      [2,7,0],
      [4,10,9],
      [9,5,4],
      [11,4,3],
      [4,11,10],
      [9,6,5],
      [6,9,12],
      [6,12,13],
      [13,7,6],
      [14,3,2],
      [3,14,11],
      [16,1,0],
      [1,16,15],
      [15,2,1],
      [2,15,14],
      [7,13,17],
      [17,8,7],
      [8,17,16],
      [16,0,8],
      [14,15,16],
      [10,11,9],
      [13,12,9],
      [16,17,13],
      [14,9,11],
      [13,9,14],
      [16,13,14],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-4.13,3.975],[-6.07,-0.981]],
    margin: 0.24,
    bays: 2,
    entrance: 0,
    storeys: [[0.53,2.93,0.72],[4.12,6.05,0.65],[7.06,8.98,0.65],[9.99,11.92,0.65],[12.93,14.85,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 15.49,
    sill: false,
    ledge: 3.45,
    step: 0.83,
  },
];

await canalBuilding(survey, facades, {
  slug: "marnixkade-73-12173501-amsterdam",
  name: "Marnixkade 73 · pand 173501",
  description: "De gevel aan de waterzijde is circa 5,32 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 5 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_04-36-25_02400/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
