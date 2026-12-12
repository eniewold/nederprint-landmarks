// Seranggracht 15 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012110777",
  origin: [124071.12,487855.09],
  groundHeight: 43.5,
  groundSamplePoints: [[-6.694,1.952],[-7.024,0.82],[-6.365,3.084],[-7.702,2.246]],
  groundNapM: 0.51,
  parts: [
  {
    vertices: [
      [4.734,-3.852,-0.55],
      [-6.056,-0.688,-0.55],
      [-4.739,3.84,-0.55],
      [6.057,0.703,-0.55],
      [3.181,1.538,-0.55],
      [1.603,-2.934,-0.55],
      [1.603,-2.934,17.248],
      [1.603,-2.934,14.402],
      [3.181,1.538,14.641],
      [3.181,1.538,17.193],
      [4.734,-3.852,14.087],
      [-4.739,3.84,17.244],
      [-6.056,-0.688,17.297],
      [6.057,0.703,14.352],
    ],
    faces: [
      [4,3,0],
      [2,5,1],
      [5,2,4],
      [5,4,0],
      [8,9,6],
      [6,7,8],
      [10,5,0],
      [5,10,7],
      [11,2,1],
      [1,12,11],
      [7,1,5],
      [7,6,12],
      [1,7,12],
      [3,13,10],
      [10,0,3],
      [4,8,13],
      [13,3,4],
      [2,11,8],
      [8,4,2],
      [9,8,11],
      [7,10,8],
      [13,8,10],
      [12,6,11],
      [9,11,6],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-4.739,3.839],[-6.057,-0.689]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,2.72,0.72],[3.91,5.63,0.65],[6.64,8.37,0.65],[9.38,11.1,0.65],[12.11,13.84,0.65],[14.85,16.57,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 17.21,
    sill: false,
    ledge: 3.24,
  },
];

await canalBuilding(survey, facades, {
  slug: "seranggracht-15-amsterdam",
  name: "Seranggracht 15",
  description: "De gevel aan de waterzijde is circa 4,72 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 6 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-16_08-26-12_02980/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
