// Nellie van Kolstraat 1 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012139076",
  origin: [115786.3,488216.18],
  groundHeight: 42.162,
  groundSamplePoints: [[0.198,5.207],[-1.801,5.168],[2.198,5.245],[0.178,6.257]],
  groundNapM: -0.828,
  courts: 0,
  parts: [
  {
    vertices: [
      [-3.778,3.779,-0.55],
      [4.221,3.932,-0.55],
      [4.323,-1.296,-0.55],
      [2.323,-1.334,-0.55],
      [2.381,-4.333,-0.55],
      [-3.618,-4.449,-0.55],
      [-3.677,-1.411,-0.55],
      [-3.677,-1.411,5.652],
      [-3.677,-1.411,3.099],
      [2.323,-1.334,2.925],
      [2.323,-1.334,5.677],
      [-3.618,-4.449,3.122],
      [2.381,-4.333,2.948],
      [4.221,3.932,5.828],
      [-3.778,3.779,5.794],
      [4.323,-1.296,5.685],
    ],
    faces: [
      [3,4,5],
      [3,0,1],
      [1,2,3],
      [3,5,6],
      [0,3,6],
      [10,8,9],
      [8,10,7],
      [8,6,5],
      [5,11,8],
      [12,5,4],
      [5,12,11],
      [3,9,4],
      [12,4,9],
      [0,14,1],
      [13,1,14],
      [8,0,6],
      [8,7,14],
      [0,8,14],
      [1,13,15],
      [15,2,1],
      [9,3,2],
      [9,15,10],
      [15,9,2],
      [8,11,9],
      [12,9,11],
      [14,7,10],
      [15,13,10],
      [14,10,13],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[4.224,3.934],[-3.775,3.78]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,2.6,0.72],[3.79,5.11,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 5.75,
    sill: false,
    ledge: 3.12,
  },
];

await canalBuilding(survey, facades, {
  slug: "nellie-van-kolstraat-1-amsterdam",
  name: "Nellie van Kolstraat 1",
  description: "De gevel aan de waterzijde is circa 8,0 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 2 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-10-02_12-53-35_00440/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
