// Roetersstraat 12 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012181273",
  origin: [122528.4,486280.59],
  groundHeight: 44.352,
  groundSamplePoints: [[4.714,0.013],[4.367,-1.914],[5.061,1.94],[5.748,-0.173]],
  groundNapM: 1.362,
  parts: [
  {
    vertices: [
      [-3.836,1.662,-0.55],
      [4.076,4.11,-0.55],
      [2.688,-3.599,-0.55],
      [-4.549,-2.295,-0.55],
      [4.076,4.11,16.922],
      [-3.836,1.662,17.236],
      [2.688,-3.599,16.948],
      [-4.549,-2.295,17.249],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [0,5,4],
      [4,1,0],
      [1,4,2],
      [6,2,4],
      [5,0,3],
      [3,7,5],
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
    line: [[2.691,-3.602],[4.08,4.107]],
    margin: 0.24,
    bays: 5,
    entrance: 2,
    storeys: [[0.53,3.22,0.72],[4.41,6.62,0.65],[7.63,9.83,0.65],[10.84,13.05,0.65],[14.06,16.27,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 16.91,
    sill: false,
    ledge: 3.74,
  },
];

await canalBuilding(survey, facades, {
  slug: "roetersstraat-12-amsterdam",
  name: "Roetersstraat 12",
  description: "De gevel aan de waterzijde is circa 7,83 m breed met een uitstekende daklijst. Het model heeft 5 vensterassen en 5 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-19_04-38-42_02623/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
