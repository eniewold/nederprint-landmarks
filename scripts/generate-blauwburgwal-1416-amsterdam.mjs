// Blauwburgwal 14–16 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012179583",
  origin: [121179.93,487775.78],
  groundHeight: 43.742,
  groundSamplePoints: [[-2.601,-3.871],[-1.051,-4.907],[-4.151,-2.835],[-3.185,-4.744]],
  groundNapM: 0.752,
  parts: [
  {
    vertices: [
      [-1.195,4.767,-0.55],
      [4.919,0.727,-0.55],
      [1.414,-4.588,-0.55],
      [1.215,-4.455,-0.55],
      [1.029,-4.688,-0.55],
      [-4.949,-0.692,-0.55],
      [3.133,-1.982,-0.55],
      [-2.962,2.198,-0.55],
      [4.919,0.727,13.655],
      [-1.195,4.767,13.952],
      [3.133,-1.982,17.228],
      [-2.962,2.198,17.388],
      [-4.949,-0.692,13.299],
      [1.029,-4.688,13.245],
      [1.215,-4.455,13.591],
      [1.414,-4.588,13.589],
    ],
    faces: [
      [0,1,6],
      [6,2,3],
      [3,4,5],
      [6,7,0],
      [7,6,3],
      [7,3,5],
      [0,9,8],
      [8,1,0],
      [1,8,6],
      [10,6,8],
      [9,0,7],
      [7,11,9],
      [12,7,5],
      [7,12,11],
      [13,5,4],
      [5,13,12],
      [3,14,13],
      [13,4,3],
      [6,10,15],
      [15,2,6],
      [15,3,2],
      [3,15,14],
      [8,9,10],
      [11,10,9],
      [12,13,14],
      [10,11,14],
      [14,15,10],
      [12,14,11],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-4.951,-0.677],[1.249,-4.821]],
    margin: 0.24,
    bays: 4,
    entrance: 2,
    storeys: [[0.81,3.56,0.72],[4.19,6.43,0.65],[7.44,9.67,0.65],[10.68,12.92,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 13.84,
    sill: false,
    ledge: 3.8,
  },
];

await canalBuilding(survey, facades, {
  slug: "blauwburgwal-1416-amsterdam",
  name: "Blauwburgwal 14–16",
  description: "De gevel aan de waterzijde is circa 7,46 m breed met een uitstekende daklijst. Het model heeft 4 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2024/kempkes/Job_20241211_1256_Track20_Sphere_00007/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
