// Scheepstimmermanstraat 8 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012096071",
  origin: [125054.45,487209.41],
  groundHeight: 44.463,
  groundSamplePoints: [[-2.709,-4.541],[4.09,-3.342]],
  groundNapM: 1.473,
  parts: [
  {
    vertices: [
      [-3.462,7.505,-0.55],
      [0.679,8.236,-0.55],
      [3.456,-7.524,-0.55],
      [-0.684,-8.253,-0.55],
      [-2.391,1.432,-0.55],
      [1.718,2.336,-0.55],
      [-3.462,7.505,9.915],
      [-2.391,1.432,9.774],
      [1.718,2.336,10.171],
      [1.718,2.336,9.719],
      [-2.391,1.432,10.133],
      [-0.684,-8.253,9.707],
      [0.679,8.236,9.855],
      [3.456,-7.524,9.738],
    ],
    faces: [
      [5,0,1],
      [4,2,3],
      [0,5,4],
      [2,4,5],
      [7,0,4],
      [0,7,6],
      [7,10,8],
      [8,9,7],
      [11,4,3],
      [7,11,10],
      [4,11,7],
      [0,6,12],
      [12,1,0],
      [1,12,9],
      [9,5,1],
      [11,3,2],
      [2,13,11],
      [9,8,13],
      [2,5,9],
      [9,13,2],
      [6,7,9],
      [9,12,6],
      [10,11,13],
      [13,8,10],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-0.685,-8.246],[3.455,-7.516]],
    margin: 0.24,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,3.02,0.72],[4.21,6.13,0.65],[7.14,9.06,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 9.7,
    sill: false,
    ledge: 3.54,
  },
];

await canalBuilding(survey, facades, {
  slug: "scheepstimmermanstraat-8-amsterdam",
  name: "Scheepstimmermanstraat 8",
  description: "De gevel aan de waterzijde is circa 4,2 m breed met een uitstekende daklijst. Het model heeft 1 vensteras en 3 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2021/01/26/TMX7316010203-001983/pano_0001_001502/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
