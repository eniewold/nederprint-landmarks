// Bickersgracht 44 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012175940",
  origin: [121071.45,488684.74],
  groundHeight: 44.634,
  groundSamplePoints: [[-5.122,0.423],[-5.215,-0.711],[-5.029,1.556],[-6.168,0.508]],
  groundNapM: 1.644,
  parts: [
  {
    vertices: [
      [3.59,-2.583,-0.55],
      [-3.962,-1.951,-0.55],
      [-3.591,2.581,-0.55],
      [3.969,1.941,-0.55],
      [-3.962,-1.951,12.685],
      [3.59,-2.583,12.733],
      [3.969,1.941,12.702],
      [-3.591,2.581,12.654],
    ],
    faces: [
      [3,1,2],
      [1,3,0],
      [4,1,0],
      [0,5,4],
      [3,6,0],
      [5,0,6],
      [7,2,1],
      [1,4,7],
      [2,7,3],
      [6,3,7],
      [4,5,6],
      [6,7,4],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-3.591,2.579],[-3.962,-1.954]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.81,3.25,0.72],[4.44,6.38,0.65],[7.25,9.19,0.65],[9.77,11.7,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 12.62,
    sill: false,
    ledge: 3.49,
  },
];

await canalBuilding(survey, facades, {
  slug: "bickersgracht-44-amsterdam",
  name: "Bickersgracht 44",
  description: "De gevel aan de waterzijde is circa 4,55 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2022/06/27/TMX7316010203-002633/pano_0005_000017/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
