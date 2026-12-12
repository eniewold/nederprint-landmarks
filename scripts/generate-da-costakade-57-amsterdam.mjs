// Da Costakade 57 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012152562",
  origin: [119948.48,487145.99],
  groundHeight: 44.583,
  groundSamplePoints: [[-8.556,1.636],[-8.948,0.324],[-8.164,2.948],[-9.562,1.937]],
  groundNapM: 1.593,
  parts: [
  {
    vertices: [
      [-6.478,3.871,-0.55],
      [7.717,1.471,-0.55],
      [6.812,-3.888,-0.55],
      [-8.046,-1.376,-0.55],
      [5.188,1.898,-0.55],
      [4.316,-3.466,-0.55],
      [7.717,1.471,13.262],
      [5.188,1.898,13.415],
      [4.316,-3.466,16.819],
      [4.316,-3.466,13.449],
      [5.188,1.898,16.846],
      [-6.478,3.871,16.519],
      [-8.046,-1.376,16.472],
      [6.812,-3.888,13.298],
    ],
    faces: [
      [5,1,2],
      [5,3,0],
      [1,5,4],
      [4,5,0],
      [4,7,6],
      [6,1,4],
      [7,10,9],
      [8,9,10],
      [12,0,3],
      [0,12,11],
      [9,3,5],
      [9,8,12],
      [3,9,12],
      [1,6,2],
      [13,2,6],
      [13,5,2],
      [5,13,9],
      [0,11,7],
      [7,4,0],
      [10,7,11],
      [6,7,9],
      [9,13,6],
      [12,8,11],
      [10,11,8],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-6.479,3.873],[-8.047,-1.374]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,3.13,0.72],[4.32,6.43,0.65],[7.44,9.56,0.65],[10.57,12.69,0.65],[13.7,15.82,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 16.46,
    sill: false,
    ledge: 3.65,
  },
];

await canalBuilding(survey, facades, {
  slug: "da-costakade-57-amsterdam",
  name: "Da Costakade 57",
  description: "De gevel aan de waterzijde is circa 5,48 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 5 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_10-58-37_00720/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
