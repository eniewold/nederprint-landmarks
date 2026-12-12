// Lindengracht 1 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012177425",
  origin: [120991.13,488187.14],
  groundHeight: 43.889,
  groundSamplePoints: [[-1.415,6.628],[-2.362,6.418],[-0.469,6.838],[-1.643,7.653]],
  groundNapM: 0.899,
  parts: [
  {
    vertices: [
      [0.031,-7.465,-0.55],
      [-3.017,4.901,-0.55],
      [0.769,5.741,-0.55],
      [2.595,-1.664,-0.55],
      [1.006,-3.439,-0.55],
      [2.466,-4.746,-0.55],
      [1.006,-3.439,3.484],
      [2.595,-1.664,3.487],
      [-3.017,4.901,3.408],
      [0.031,-7.465,3.498],
      [0.769,5.741,3.433],
      [2.466,-4.746,3.502],
    ],
    faces: [
      [3,1,2],
      [1,3,4],
      [4,5,0],
      [1,4,0],
      [3,7,6],
      [6,4,3],
      [8,1,0],
      [0,9,8],
      [1,8,2],
      [10,2,8],
      [2,10,3],
      [7,3,10],
      [5,11,9],
      [9,0,5],
      [4,6,5],
      [11,5,6],
      [10,8,7],
      [6,7,8],
      [9,11,6],
      [9,6,8],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[0.77,5.73],[-3.016,4.89]],
    margin: 0.24,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,2.74,0.72]],
    depth: 0.36,
    arch: 0,
    crown: 3.38,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "lindengracht-1-amsterdam",
  name: "Lindengracht 1",
  description: "De gevel aan de waterzijde is circa 3,88 m breed met een uitstekende daklijst. Het model heeft 1 vensteras en 1 bouwlaag aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_06-23-16_01582/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
