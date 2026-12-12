// Geldersekade 120 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012170932",
  origin: [121853.54,487388.2],
  groundHeight: 44.67,
  groundSamplePoints: [[4.175,-1.815],[4.526,-0.701],[3.824,-2.929],[5.176,-2.13]],
  groundNapM: 1.68,
  parts: [
  {
    vertices: [
      [2.185,-3.637,-0.55],
      [-3.883,-0.53,-0.55],
      [-1.853,3.536,-0.55],
      [3.589,0.818,-0.55],
      [-0.598,2.909,-0.55],
      [-2.849,-1.06,-0.55],
      [3.589,0.818,11.236],
      [-0.598,2.909,11.358],
      [-1.853,3.536,12.995],
      [-3.883,-0.53,12.724],
      [-2.849,-1.06,11.365],
      [2.185,-3.637,11.218],
    ],
    faces: [
      [5,3,0],
      [2,5,1],
      [5,2,4],
      [3,5,4],
      [4,7,6],
      [6,3,4],
      [9,2,1],
      [2,9,8],
      [10,1,5],
      [1,10,9],
      [3,6,11],
      [11,0,3],
      [11,5,0],
      [5,11,10],
      [2,8,7],
      [7,4,2],
      [6,7,10],
      [10,11,6],
      [9,10,7],
      [7,8,9],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[2.185,-3.637],[3.589,0.819]],
    margin: 0.24,
    bays: 2,
    entrance: 0,
    storeys: [[0.53,4.09,0.72],[5.17,7.41,0.58],[8.31,10.56,0.58]],
    depth: 0.36,
    arch: 0.35,
    crown: 11.2,
    sill: true,
    ledge: 4.61,
  },
];

await canalBuilding(survey, facades, {
  slug: "geldersekade-120-amsterdam",
  name: "Geldersekade 120",
  description: "De gevel aan de waterzijde is circa 4,67 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 3 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2022/06/27/TMX7316010203-002629/pano_0001_000278/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
