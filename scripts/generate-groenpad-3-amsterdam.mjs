// Groenpad 3 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012095748",
  origin: [115268.9,486022.5],
  groundHeight: 42.362,
  groundSamplePoints: [[1.425,-4.467],[2.949,-3.979],[-0.098,-4.955],[1.746,-5.467]],
  groundNapM: -0.628,
  courts: 0,
  parts: [
  {
    vertices: [
      [-4.07,2.221,-0.55],
      [2.026,4.168,-0.55],
      [4.06,-2.198,-0.55],
      [-2.035,-4.151,-0.55],
      [-3.061,-0.937,-0.55],
      [3.035,1.012,-0.55],
      [-4.07,2.221,2.851],
      [-3.061,-0.937,5.075],
      [-2.035,-4.151,2.778],
      [2.026,4.168,2.853],
      [4.06,-2.198,2.782],
      [3.035,1.012,5.076],
    ],
    faces: [
      [4,0,1],
      [4,5,2],
      [2,3,4],
      [5,4,1],
      [6,0,4],
      [4,7,6],
      [8,4,3],
      [4,8,7],
      [0,6,1],
      [9,1,6],
      [8,3,2],
      [2,10,8],
      [1,9,5],
      [11,5,9],
      [5,11,10],
      [10,2,5],
      [6,7,9],
      [11,9,7],
      [7,8,10],
      [10,11,7],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-2.034,-4.157],[4.061,-2.205]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,2.46,0.72]],
    depth: 0.36,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "groenpad-3-amsterdam",
  name: "Groenpad 3",
  description: "De gevel aan de waterzijde is circa 6,4 m breed. Het model heeft 2 vensterassen en 1 bouwlaag aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-09-09_08-44-18_00431/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
