// Kraijenhoffstraat 16 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012185492",
  origin: [123813.58,486874.14],
  groundHeight: 43.956,
  groundSamplePoints: [[-4.23,4.25],[-6.109,2.382],[-2.35,6.118],[-4.97,4.995]],
  groundNapM: 0.966,
  parts: [
  {
    vertices: [
      [-6.974,-0.497,-0.55],
      [-6.817,-0.341,-0.55],
      [-6.879,-0.278,-0.55],
      [0.482,7.039,-0.55],
      [7.032,0.452,-0.55],
      [-0.485,-7.022,-0.55],
      [-6.879,-0.278,10.225],
      [-6.817,-0.341,10.225],
      [-6.974,-0.497,10.225],
      [-0.485,-7.022,10.198],
      [7.032,0.452,10.199],
      [0.482,7.039,10.226],
    ],
    faces: [
      [1,2,3],
      [1,4,5],
      [5,0,1],
      [4,1,3],
      [9,5,4],
      [4,10,9],
      [2,6,3],
      [11,3,6],
      [6,2,1],
      [1,7,6],
      [9,0,5],
      [0,9,8],
      [3,11,10],
      [10,4,3],
      [0,8,7],
      [7,1,0],
      [11,6,7],
      [9,10,7],
      [7,8,9],
      [11,7,10],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[0.481,7.029],[-7.037,-0.444]],
    margin: 0.44,
    bays: 4,
    entrance: 2,
    storeys: [[0.81,3.46,0.613],[4.65,6.73,0.613],[7.74,9.82,0.613]],
    depth: 0.41,
    arch: 0,
    crown: 10.18,
    sill: false,
    ledge: 3.7,
  },
  {
    line: [[-0.486,-7.031],[7.032,0.442]],
    margin: 0.44,
    bays: 4,
    entrance: -1,
    storeys: [[0.53,3.17,0.613],[4.36,6.44,0.613],[7.45,9.52,0.613]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "kraijenhoffstraat-16-amsterdam",
  name: "Kraijenhoffstraat 16 (Amsterdam)",
  description: "Kraijenhoffstraat 16 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 4 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-10-01_07-53-31_00140/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004056?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
