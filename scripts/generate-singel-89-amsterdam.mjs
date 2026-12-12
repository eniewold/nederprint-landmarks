// Singel 89 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012169146",
  origin: [121250.4,487699.07],
  groundHeight: 44.173,
  groundSamplePoints: [[-3.591,2.072],[-4.067,1.323],[-3.115,2.822],[-4.478,2.635]],
  groundNapM: 1.183,
  parts: [
  {
    vertices: [
      [-3.364,-0.06,-0.55],
      [-1.498,2.831,-0.55],
      [3.324,0.199,-0.55],
      [1.627,-2.91,-0.55],
      [-3.403,-0.165,-0.55],
      [3.133,-0.149,-0.55],
      [2.459,-1.384,-0.55],
      [-2.441,1.369,-0.55],
      [3.324,0.199,15.434],
      [-1.498,2.831,15.331],
      [-3.403,-0.165,15.105],
      [1.627,-2.91,15.259],
      [-2.441,1.369,15.801],
      [-3.364,-0.06,15.147],
      [2.459,-1.384,14.07],
      [2.459,-1.384,15.925],
      [2.1,-1.182,15.916],
      [2.1,-1.182,14.07],
      [2.909,-0.02,14.088],
      [2.909,-0.02,15.535],
      [3.133,-0.149,15.542],
      [3.133,-0.149,14.088],
    ],
    faces: [
      [1,2,5],
      [0,3,4],
      [6,7,5],
      [7,1,5],
      [7,3,0],
      [3,7,6],
      [1,9,2],
      [8,2,9],
      [10,4,3],
      [3,11,10],
      [9,1,7],
      [7,12,9],
      [10,0,4],
      [0,10,13],
      [13,7,0],
      [7,13,12],
      [14,15,11],
      [3,6,14],
      [14,11,3],
      [18,19,17],
      [16,17,19],
      [17,16,14],
      [15,14,16],
      [2,8,21],
      [21,5,2],
      [20,21,8],
      [19,18,21],
      [21,20,19],
      [5,21,14],
      [14,6,5],
      [13,10,16],
      [12,13,16],
      [15,16,11],
      [11,16,10],
      [12,16,9],
      [8,9,19],
      [19,20,8],
      [19,9,16],
      [18,17,14],
      [14,21,18],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-1.5,2.847],[-3.404,-0.15]],
    margin: 0.24,
    bays: 2,
    entrance: 0,
    storeys: [[0.53,3.33,0.72],[4.41,6.32,0.58],[7.22,9.13,0.58],[10.03,11.94,0.58],[12.84,14.75,0.58]],
    depth: 0.36,
    arch: 0,
    crown: 15.39,
    sill: true,
    ledge: 3.85,
  },
];

await canalBuilding(survey, facades, {
  slug: "singel-89-amsterdam",
  name: "Singel 89",
  description: "De gevel aan de waterzijde is circa 3,55 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 5 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-16_04-42-37_00395/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
