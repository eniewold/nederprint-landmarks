// Marnixstraat 235 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012173526",
  origin: [120313.19,487708.17],
  groundHeight: 44.313,
  groundSamplePoints: [[-4.047,1.593],[-5.0,-0.845],[-3.094,4.031],[-5.025,1.976]],
  groundNapM: 1.323,
  parts: [
  {
    vertices: [
      [0.892,-5.981,-0.55],
      [-4.692,-3.785,-0.55],
      [-0.879,5.967,-0.55],
      [4.694,3.741,-0.55],
      [2.065,4.791,-0.55],
      [-1.762,-4.937,-0.55],
      [4.694,3.741,12.517],
      [2.065,4.791,15.114],
      [-4.692,-3.785,12.398],
      [-1.762,-4.937,15.118],
      [0.892,-5.981,12.502],
      [-0.879,5.967,12.376],
    ],
    faces: [
      [5,3,0],
      [4,1,2],
      [3,5,4],
      [1,4,5],
      [4,7,6],
      [6,3,4],
      [8,1,5],
      [5,9,8],
      [3,6,10],
      [10,0,3],
      [11,2,1],
      [1,8,11],
      [10,5,0],
      [5,10,9],
      [2,11,4],
      [7,4,11],
      [6,7,9],
      [9,10,6],
      [8,9,7],
      [7,11,8],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-0.883,5.977],[-4.696,-3.774]],
    margin: 0.44,
    bays: 5,
    entrance: 2,
    storeys: [[0.7,3.18,0.51],[3.93,5.9,0.51],[6.91,8.89,0.51],[9.9,11.87,0.51]],
    depth: 0.41,
    arch: 0,
    crown: 12.79,
    sill: false,
    ledge: 3.54,
  },
];

await canalBuilding(survey, facades, {
  slug: "marnixstraat-235-amsterdam",
  name: "Marnixstraat 235 (Amsterdam)",
  description: "Marnixstraat 235 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 5 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-17_08-04-10_02163/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004272?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
