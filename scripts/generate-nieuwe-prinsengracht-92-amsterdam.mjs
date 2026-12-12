// Nieuwe Prinsengracht 92 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012181196",
  origin: [122457.2,486315.05],
  groundHeight: 43.89,
  groundSamplePoints: [[-2.384,8.156],[-1.178,8.506],[-3.591,7.806],[-2.677,9.164]],
  groundNapM: 0.9,
  parts: [
  {
    vertices: [
      [4.423,-6.143,-0.55],
      [-0.398,-7.559,-0.55],
      [-4.424,6.161,-0.55],
      [0.401,7.562,-0.55],
      [-0.398,-7.559,15.616],
      [4.423,-6.143,15.602],
      [0.401,7.562,16.32],
      [-4.424,6.161,16.335],
    ],
    faces: [
      [3,1,2],
      [1,3,0],
      [5,1,0],
      [1,5,4],
      [3,6,5],
      [5,0,3],
      [4,2,1],
      [2,4,7],
      [2,7,6],
      [6,3,2],
      [4,5,6],
      [6,7,4],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[0.405,7.56],[-4.421,6.159]],
    margin: 0.24,
    bays: 2,
    entrance: 0,
    storeys: [[0.53,3.56,0.72],[4.64,6.71,0.58],[7.61,9.68,0.58],[10.58,12.66,0.58],[13.56,15.63,0.58]],
    depth: 0.36,
    arch: 0.35,
    crown: 16.27,
    sill: true,
    ledge: 4.08,
  },
];

await canalBuilding(survey, facades, {
  slug: "nieuwe-prinsengracht-92-amsterdam",
  name: "Nieuwe Prinsengracht 92",
  description: "De gevel aan de waterzijde is circa 5,03 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 5 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-19_04-38-42_02520/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
