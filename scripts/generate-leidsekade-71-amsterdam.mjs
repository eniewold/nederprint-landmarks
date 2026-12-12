// Leidsekade 71 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012174366",
  origin: [120441.36,486507.28],
  groundHeight: 44.666,
  groundSamplePoints: [[2.208,-7.242],[0.853,-7.941],[3.564,-6.543],[2.69,-8.175]],
  groundNapM: 1.676,
  parts: [
  {
    vertices: [
      [4.301,-4.647,-0.55],
      [-1.12,-7.443,-0.55],
      [-4.232,3.422,-0.55],
      [-1.488,4.125,-0.55],
      [-2.37,7.204,-0.55],
      [0.682,7.986,-0.55],
      [4.139,-4.083,-0.55],
      [-1.332,-6.704,-0.55],
      [4.301,-4.647,5.311],
      [4.139,-4.083,5.784],
      [-1.332,-6.704,14.27],
      [-1.332,-6.704,5.959],
      [4.139,-4.083,14.292],
      [-2.37,7.204,14.338],
      [-1.488,4.125,14.324],
      [0.682,7.986,14.347],
      [-4.232,3.422,14.316],
      [-1.12,-7.443,5.34],
    ],
    faces: [
      [7,0,1],
      [3,7,2],
      [3,4,5],
      [0,7,6],
      [6,7,3],
      [6,3,5],
      [6,9,8],
      [8,0,6],
      [12,11,9],
      [11,12,10],
      [14,4,3],
      [4,14,13],
      [4,13,5],
      [15,5,13],
      [2,16,3],
      [14,3,16],
      [8,1,0],
      [1,8,17],
      [17,7,1],
      [7,17,11],
      [5,15,9],
      [9,6,5],
      [12,9,15],
      [11,2,7],
      [11,10,16],
      [2,11,16],
      [8,9,11],
      [11,17,8],
      [15,13,14],
      [10,12,14],
      [14,16,10],
      [15,14,12],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-1.121,-7.44],[4.3,-4.644]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,2.58,0.72],[3.77,5.07,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 5.71,
    sill: false,
    ledge: 3.1,
  },
];

await canalBuilding(survey, facades, {
  slug: "leidsekade-71-amsterdam",
  name: "Leidsekade 71",
  description: "De gevel aan de waterzijde is circa 6,1 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 2 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2023/03/27/TMX7316010203-003011/pano_0005_000052/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
