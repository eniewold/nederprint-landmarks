// Morellenstraat 18 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012089386",
  origin: [121917.75,491627.83],
  groundHeight: 44.308,
  groundSamplePoints: [[4.816,-1.328],[4.483,-2.533],[5.149,-0.122],[5.828,-1.607]],
  groundNapM: 1.318,
  courts: 0,
  parts: [
  {
    vertices: [
      [-2.858,3.397,-0.55],
      [4.18,1.457,-0.55],
      [2.849,-3.364,-0.55],
      [-4.188,-1.423,-0.55],
      [4.18,1.457,7.13],
      [-2.858,3.397,7.101],
      [2.849,-3.364,7.139],
      [-4.188,-1.423,7.111],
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
    line: [[2.849,-3.379],[4.18,1.442]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,3.27,0.72],[4.46,6.45,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 7.09,
    sill: false,
    ledge: 3.79,
  },
];

await canalBuilding(survey, facades, {
  slug: "morellenstraat-18-amsterdam",
  name: "Morellenstraat 18",
  description: "De gevel aan de waterzijde is circa 5,0 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 2 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2017/07/05/TMX7316010203-000353/pano_0000_000339/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
