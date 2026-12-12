// Zoutkeetsplein 82 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012215364",
  origin: [120809.94,489095.21],
  groundHeight: 44.337,
  groundSamplePoints: [[2.006,-0.595],[1.763,-1.407]],
  groundNapM: 1.347,
  courts: 0,
  parts: [
  {
    vertices: [
      [1.199,1.42,-0.55],
      [0.227,-1.83,-0.55],
      [-1.204,-1.418,-0.55],
      [-0.232,1.832,-0.55],
      [0.227,-1.83,2.489],
      [1.199,1.42,2.492],
      [-0.232,1.832,2.486],
      [-1.204,-1.418,2.484],
    ],
    faces: [
      [3,1,2],
      [1,3,0],
      [0,5,4],
      [4,1,0],
      [3,6,0],
      [5,0,6],
      [7,2,1],
      [1,4,7],
      [7,3,2],
      [3,7,6],
      [4,5,6],
      [6,7,4],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-0.233,1.829],[-1.205,-1.421]],
    margin: 0.24,
    bays: 2,
    entrance: 0,
    storeys: [[0.53,1.81,0.72]],
    depth: 0.36,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "zoutkeetsplein-82-amsterdam",
  name: "Zoutkeetsplein 82",
  description: "De gevel aan de waterzijde is circa 3,39 m breed. Het model heeft 2 vensterassen en 1 bouwlaag aan deze zijde.",
  references: ["https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
