// Polygoongracht 2 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012089426",
  origin: [128710.76,485358.12],
  groundHeight: 43.22,
  groundSamplePoints: [[-0.173,5.702],[5.683,0.542]],
  groundNapM: 0.23,
  parts: [
  {
    vertices: [
      [-7.42,-4.581,-0.55],
      [1.143,5.169,-0.55],
      [3.593,7.936,-0.55],
      [7.421,4.557,-0.55],
      [4.976,1.804,-0.55],
      [-3.588,-7.946,-0.55],
      [-3.348,0.055,-0.55],
      [0.381,-3.426,-0.55],
      [7.421,4.557,11.397],
      [3.593,7.936,11.378],
      [4.976,1.804,11.4],
      [-3.588,-7.946,5.412],
      [0.381,-3.426,5.496],
      [1.143,5.169,11.381],
      [0.381,-3.426,11.407],
      [-7.42,-4.581,5.448],
      [-3.348,0.055,5.534],
      [-3.348,0.055,11.387],
    ],
    faces: [
      [4,1,2],
      [2,3,4],
      [7,5,0],
      [1,4,6],
      [6,4,7],
      [6,7,0],
      [2,9,3],
      [8,3,9],
      [3,8,4],
      [10,4,8],
      [7,12,11],
      [11,5,7],
      [9,2,1],
      [1,13,9],
      [4,10,12],
      [12,7,4],
      [14,12,10],
      [11,0,5],
      [0,11,15],
      [16,1,6],
      [16,17,13],
      [1,16,13],
      [15,6,0],
      [6,15,16],
      [14,16,12],
      [16,14,17],
      [9,13,10],
      [10,8,9],
      [17,14,10],
      [17,10,13],
      [15,11,12],
      [12,16,15],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[7.422,4.56],[3.593,7.939]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,2.65,0.72],[3.84,5.46,0.65],[6.47,8.08,0.65],[9.09,10.7,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 11.34,
    sill: false,
    ledge: 3.17,
  },
];

await canalBuilding(survey, facades, {
  slug: "polygoongracht-2-amsterdam",
  name: "Polygoongracht 2",
  description: "De gevel aan de waterzijde is circa 5,11 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2021/02/04/TMX7316010203-001992/pano_0001_000607/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
