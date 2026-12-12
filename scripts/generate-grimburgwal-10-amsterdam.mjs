// Grimburgwal 10 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012179526",
  origin: [121377.06,486930.95],
  groundHeight: 43.707,
  groundSamplePoints: [[-0.217,2.558],[0.315,2.611]],
  groundNapM: 0.717,
  parts: [
  {
    vertices: [
      [0.777,-1.107,-0.55],
      [-1.714,-1.388,-0.55],
      [-1.154,1.1,-0.55],
      [-0.554,1.11,-0.55],
      [0.976,1.309,-0.55],
      [1.956,0.55,-0.55],
      [-0.554,1.11,5.008],
      [-1.154,1.1,5.427],
      [-1.714,-1.388,5.277],
      [0.976,1.309,3.979],
      [0.777,-1.107,3.591],
      [1.956,0.55,3.126],
    ],
    faces: [
      [3,1,2],
      [0,4,5],
      [1,3,0],
      [4,0,3],
      [2,7,6],
      [6,3,2],
      [8,2,1],
      [2,8,7],
      [3,6,9],
      [9,4,3],
      [5,11,0],
      [10,0,11],
      [4,9,11],
      [11,5,4],
      [10,1,0],
      [1,10,8],
      [6,7,8],
      [11,9,10],
      [8,10,6],
      [6,10,9],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-1.71,-1.378],[1.96,0.56]],
    margin: 0.24,
    bays: 2,
    entrance: 0,
    storeys: [[0.53,3.19,0.72]],
    depth: 0.36,
    arch: 0,
    crown: 3.83,
    sill: true,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "grimburgwal-10-amsterdam",
  name: "Grimburgwal 10",
  description: "De gevel aan de waterzijde is circa 4,15 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 1 bouwlaag aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2017/07/06/TMX7316010203-000354/pano_0001_000265/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
