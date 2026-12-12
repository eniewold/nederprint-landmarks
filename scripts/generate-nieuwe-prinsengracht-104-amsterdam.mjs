// Nieuwe Prinsengracht 104 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012181186",
  origin: [122486.05,486323.54],
  groundHeight: 44.016,
  groundSamplePoints: [[-2.398,8.17],[-3.595,7.818],[-1.201,8.523],[-2.694,9.177]],
  groundNapM: 1.026,
  parts: [
  {
    vertices: [
      [-4.414,6.173,-0.55],
      [0.374,7.583,-0.55],
      [4.411,-6.17,-0.55],
      [-0.378,-7.577,-0.55],
      [0.374,7.583,18.74],
      [-4.414,6.173,18.789],
      [4.411,-6.17,18.377],
      [-0.378,-7.577,18.426],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [0,5,4],
      [4,1,0],
      [1,4,6],
      [6,2,1],
      [7,0,3],
      [0,7,5],
      [6,3,2],
      [3,6,7],
      [4,5,6],
      [7,6,5],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[0.378,7.58],[-4.411,6.17]],
    margin: 0.24,
    bays: 2,
    entrance: 0,
    storeys: [[0.53,3.4,0.72],[4.48,6.48,0.58],[7.38,9.37,0.58],[10.27,12.27,0.58],[13.17,15.17,0.58],[16.07,18.06,0.58]],
    depth: 0.36,
    arch: 0.35,
    crown: 18.7,
    sill: true,
    ledge: 3.92,
  },
];

await canalBuilding(survey, facades, {
  slug: "nieuwe-prinsengracht-104-amsterdam",
  name: "Nieuwe Prinsengracht 104",
  description: "De gevel aan de waterzijde is circa 4,99 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 6 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-19_04-38-42_02526/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
