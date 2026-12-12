// Jacob Catskade 17 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012165966",
  origin: [120337.35,488268.77],
  groundHeight: 43.519,
  groundSamplePoints: [[-2.675,7.074],[-4.049,6.547],[-1.3,7.6],[-3.05,8.054]],
  groundNapM: 0.529,
  parts: [
  {
    vertices: [
      [-4.94,4.761,-0.55],
      [0.557,6.867,-0.55],
      [4.969,-4.709,-0.55],
      [-0.637,-6.847,-0.55],
      [0.557,6.867,16.165],
      [-4.94,4.761,16.152],
      [4.969,-4.709,15.296],
      [-0.637,-6.847,15.283],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [0,5,1],
      [4,1,5],
      [1,4,6],
      [6,2,1],
      [7,0,3],
      [0,7,5],
      [7,3,2],
      [2,6,7],
      [4,5,6],
      [7,6,5],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[0.557,6.866],[-4.94,4.76]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,3.06,0.72],[4.25,6.29,0.65],[7.3,9.35,0.65],[10.36,12.4,0.65],[13.41,15.46,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 16.1,
    sill: false,
    ledge: 3.58,
  },
];

await canalBuilding(survey, facades, {
  slug: "jacob-catskade-17-amsterdam",
  name: "Jacob Catskade 17",
  description: "De gevel aan de waterzijde is circa 5,89 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 5 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-18_08-56-14_00321/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
