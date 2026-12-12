// Morellenstraat 14 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012118405",
  origin: [121912.43,491608.55],
  groundHeight: 44.35,
  groundSamplePoints: [[4.818,-1.328],[4.486,-2.533],[5.15,-0.123],[5.83,-1.607]],
  groundNapM: 1.36,
  courts: 0,
  parts: [
  {
    vertices: [
      [-2.857,3.396,-0.55],
      [4.182,1.456,-0.55],
      [2.852,-3.364,-0.55],
      [-4.187,-1.423,-0.55],
      [4.182,1.456,7.082],
      [-2.857,3.396,7.076],
      [2.852,-3.364,7.086],
      [-4.187,-1.423,7.08],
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
    line: [[2.852,-3.379],[4.181,1.441]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,3.25,0.72],[4.44,6.4,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 7.04,
    sill: false,
    ledge: 3.77,
  },
];

await canalBuilding(survey, facades, {
  slug: "morellenstraat-14-amsterdam",
  name: "Morellenstraat 14",
  description: "De gevel aan de waterzijde is circa 5,0 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 2 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2017/07/05/TMX7316010203-000353/pano_0000_000272/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
