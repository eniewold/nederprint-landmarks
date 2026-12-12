// Da Costakade 87 · pand 166335 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012166335",
  origin: [119947.61,487017.89],
  groundHeight: 44.061,
  groundSamplePoints: [[-7.898,-2.966],[-7.488,-4.348],[-8.308,-1.583],[-8.905,-3.264]],
  groundNapM: 1.071,
  parts: [
  {
    vertices: [
      [-7.423,0.182,-0.55],
      [5.537,5.274,-0.55],
      [7.649,-0.069,-0.55],
      [-5.783,-5.349,-0.55],
      [-6.646,-2.44,-0.55],
      [-4.979,1.141,-0.55],
      [-5.603,-2.792,15.627],
      [-5.603,-2.792,16.313],
      [-5.469,-1.948,16.307],
      [-4.979,1.141,16.286],
      [-4.979,1.141,18.792],
      [-6.646,-2.44,13.828],
      [-6.646,-2.44,16.329],
      [7.649,-0.069,16.076],
      [5.537,5.274,16.09],
      [-5.783,-5.349,16.326],
      [-7.423,0.182,13.674],
    ],
    faces: [
      [5,3,4],
      [4,0,5],
      [5,1,2],
      [3,5,2],
      [6,7,8],
      [10,8,9],
      [11,12,6],
      [7,6,12],
      [1,14,13],
      [13,2,1],
      [11,4,3],
      [11,15,12],
      [15,11,3],
      [5,9,14],
      [14,1,5],
      [13,3,2],
      [3,13,15],
      [16,0,4],
      [4,11,16],
      [0,16,5],
      [9,5,16],
      [10,9,16],
      [7,12,15],
      [9,8,13],
      [13,14,9],
      [7,15,13],
      [7,13,8],
      [8,16,11],
      [11,6,8],
      [16,8,10],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-7.424,0.183],[-5.784,-5.347]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.4,3.38,0.72],[4.41,6.87,0.65],[7.88,10.34,0.65],[11.35,13.81,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 14.73,
    sill: false,
    ledge: 4.02,
  },
];

await canalBuilding(survey, facades, {
  slug: "da-costakade-87-12166335-amsterdam",
  name: "Da Costakade 87 · pand 166335",
  description: "De gevel aan de waterzijde is circa 5,77 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_10-58-37_00973/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
