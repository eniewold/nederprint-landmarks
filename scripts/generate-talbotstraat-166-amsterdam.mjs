// Talbotstraat 166 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012246417",
  origin: [128382.33,485711.31],
  groundHeight: 46.31,
  groundSamplePoints: [[-5.27,-0.035],[-6.06,0.657]],
  groundNapM: 3.32,
  parts: [
  {
    vertices: [
      [2.598,6.892,-0.55],
      [6.511,3.457,-0.55],
      [-2.549,-6.861,-0.55],
      [-6.538,-3.536,-0.55],
      [6.511,3.457,9.582],
      [2.598,6.892,9.568],
      [-2.549,-6.861,9.595],
      [-6.538,-3.536,9.581],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [0,5,1],
      [4,1,5],
      [1,4,2],
      [6,2,4],
      [5,0,3],
      [3,7,5],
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
    line: [[-6.539,-3.532],[-2.55,-6.857]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,2.97,0.72],[4.16,6.03,0.65],[7.04,8.9,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 9.54,
    sill: false,
    ledge: 3.49,
  },
];

await canalBuilding(survey, facades, {
  slug: "talbotstraat-166-amsterdam",
  name: "Talbotstraat 166",
  description: "De gevel aan de waterzijde is circa 5,19 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 3 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2021/02/04/TMX7316010203-001992/pano_0001_000559/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
