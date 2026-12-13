// Marnixstraat 86 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012173512",
  origin: [120424.86,488057.21],
  groundHeight: 44.185,
  groundSamplePoints: [[6.261,-2.455],[6.824,-1.017],[5.699,-3.894],[7.239,-2.838]],
  groundNapM: 1.195,
  parts: [
  {
    vertices: [
      [-3.865,4.812,-0.55],
      [6.128,0.915,-0.55],
      [3.878,-4.839,-0.55],
      [-6.156,-0.875,-0.55],
      [-4.897,2.25,-0.55],
      [5.944,0.443,-0.55],
      [4.07,-4.349,-0.55],
      [-4.897,2.25,16.21],
      [-6.156,-0.875,12.833],
      [6.128,0.915,12.871],
      [-3.865,4.812,13.114],
      [3.878,-4.839,12.679],
      [4.07,-4.349,13.206],
      [5.944,0.443,13.03],
      [5.944,0.443,13.439],
      [5.73,0.566,13.402],
      [3.299,-1.003,16.069],
    ],
    faces: [
      [5,0,1],
      [4,6,3],
      [6,2,3],
      [0,5,4],
      [6,4,5],
      [8,4,3],
      [4,8,7],
      [0,10,9],
      [9,1,0],
      [6,12,11],
      [11,2,6],
      [11,3,2],
      [3,11,8],
      [13,14,15],
      [1,9,5],
      [13,5,9],
      [14,13,9],
      [10,0,4],
      [4,7,10],
      [5,13,6],
      [12,6,13],
      [9,10,15],
      [15,14,9],
      [7,16,10],
      [15,10,16],
      [11,12,16],
      [7,8,16],
      [11,16,8],
      [15,16,13],
      [12,13,16],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[3.879,-4.84],[6.129,0.913]],
    margin: 0.44,
    bays: 2,
    entrance: 1,
    storeys: [[0.25,3.38,0.645],[4.46,6.54,0.58],[7.44,9.52,0.58],[10.42,12.5,0.58]],
    depth: 0.41,
    arch: 0,
    crown: 13.42,
    sill: true,
    ledge: 4.18,
  },
  {
    line: [[-3.864,4.81],[-6.156,-0.876]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,3.73,0.642],[4.81,6.95,0.58],[7.85,9.98,0.58],[10.88,13.01,0.58]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "marnixstraat-86-amsterdam",
  name: "Marnixstraat 86 (Amsterdam)",
  description: "Marnixstraat 86 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-16_03-46-32_00150/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004272?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
