// Jacob van Lennepkade 380–382 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012082005",
  origin: [119084.08,486190.97],
  groundHeight: 44.194,
  groundSamplePoints: [[2.986,-6.71],[5.319,-5.813],[0.653,-7.608],[3.363,-7.69]],
  groundNapM: 1.204,
  parts: [
  {
    vertices: [
      [-2.164,-7.254,-0.55],
      [-6.702,4.568,-0.55],
      [0.767,7.438,-0.55],
      [2.737,2.302,-0.55],
      [4.604,3.02,-0.55],
      [7.168,-3.662,-0.55],
      [-6.702,4.568,14.81],
      [-2.164,-7.254,15.069],
      [4.604,3.02,14.868],
      [2.737,2.302,14.879],
      [7.168,-3.662,15.014],
      [0.767,7.438,14.766],
    ],
    faces: [
      [3,1,2],
      [3,4,5],
      [1,3,0],
      [3,5,0],
      [6,1,0],
      [0,7,6],
      [3,9,8],
      [8,4,3],
      [4,8,5],
      [10,5,8],
      [10,0,5],
      [0,10,7],
      [2,11,3],
      [9,3,11],
      [1,6,11],
      [11,2,1],
      [10,8,9],
      [6,7,9],
      [9,11,6],
      [10,9,7],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-2.165,-7.246],[7.168,-3.655]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,2.83,0.72],[4.02,5.84,0.65],[6.85,8.68,0.65],[9.69,11.51,0.65],[12.52,14.34,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 14.98,
    sill: false,
    ledge: 3.35,
  },
];

await canalBuilding(survey, facades, {
  slug: "jacob-van-lennepkade-380382-amsterdam",
  name: "Jacob van Lennepkade 380–382",
  description: "De gevel aan de waterzijde is circa 10,0 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 5 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-31_07-49-05_01539/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
