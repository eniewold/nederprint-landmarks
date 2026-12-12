// Pand bij Nieuwe Vaart (233909) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012233909",
  origin: [124541.85,486724.85],
  groundHeight: 44.409,
  groundSamplePoints: [[0.057,-6.579],[1.351,-6.565],[-1.238,-6.592],[0.067,-7.629]],
  groundNapM: 1.419,
  parts: [
  {
    vertices: [
      [2.632,-5.192,-0.55],
      [-2.547,-5.246,-0.55],
      [-2.646,5.207,-0.55],
      [2.553,5.252,-0.55],
      [0.262,-5.217,-0.55],
      [0.178,5.231,-0.55],
      [2.632,-5.192,2.543],
      [2.553,5.252,2.542],
      [0.178,5.231,3.916],
      [-2.646,5.207,2.321],
      [-2.547,-5.246,2.328],
      [0.262,-5.217,3.914],
    ],
    faces: [
      [4,1,2],
      [5,3,0],
      [5,4,2],
      [4,5,0],
      [3,7,0],
      [6,0,7],
      [5,8,7],
      [7,3,5],
      [9,2,1],
      [1,10,9],
      [2,9,5],
      [8,5,9],
      [10,1,4],
      [4,11,10],
      [6,4,0],
      [4,6,11],
      [8,9,11],
      [10,11,9],
      [7,8,6],
      [11,6,8],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-2.547,-5.256],[2.632,-5.202]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,2.16,0.72]],
    depth: 0.36,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-bij-nieuwe-vaart-233909-amsterdam",
  name: "Pand bij Nieuwe Vaart (233909)",
  description: "De gevel aan de waterzijde is circa 5,18 m breed. Het model heeft 2 vensterassen en 1 bouwlaag aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2016/05/17/TMX7315120208-000050/pano_0002_002911/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
