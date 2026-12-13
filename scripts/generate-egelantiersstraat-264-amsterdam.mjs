// Egelantiersstraat 264 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012174436",
  origin: [120354.51,487678.21],
  groundHeight: 43.327,
  groundSamplePoints: [[0.443,-3.488],[2.661,-2.75],[-1.775,-4.227],[0.775,-4.485]],
  groundNapM: 0.337,
  parts: [
  {
    vertices: [
      [-4.416,-3.694,-0.55],
      [-3.08,1.466,-0.55],
      [3.05,3.507,-0.55],
      [4.357,-0.44,-0.55],
      [-3.638,-3.267,-0.55],
      [-3.655,-3.441,-0.55],
      [-3.638,-3.267,8.402],
      [4.357,-0.44,8.275],
      [-3.08,1.466,8.38],
      [-4.416,-3.694,8.414],
      [3.05,3.507,8.284],
      [-3.655,-3.441,8.402],
    ],
    faces: [
      [3,1,2],
      [1,3,4],
      [4,5,0],
      [1,4,0],
      [7,4,3],
      [4,7,6],
      [8,1,0],
      [0,9,8],
      [1,8,10],
      [10,2,1],
      [2,10,7],
      [7,3,2],
      [11,0,5],
      [0,11,9],
      [4,6,11],
      [11,5,4],
      [10,8,7],
      [6,7,8],
      [9,11,6],
      [9,6,8],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-4.419,-3.684],[4.453,-0.731]],
    margin: 0.44,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,2.54,0.667],[3.73,5.17,0.65],[6.18,7.62,0.65]],
    depth: 0.41,
    arch: 0,
    crown: 8.26,
    sill: false,
    ledge: 3.06,
  },
  {
    line: [[3.047,3.518],[-3.083,1.477]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,2.54,0.663],[3.73,5.17,0.65],[6.18,7.62,0.65]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "egelantiersstraat-264-amsterdam",
  name: "Egelantiersstraat 264 (Amsterdam)",
  description: "Egelantiersstraat 264 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 3 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_07-31-54_00801/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000002804?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
