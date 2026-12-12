// Johan Coltermanpad 4 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012239338",
  origin: [115403.85,488173.15],
  groundHeight: 42.317,
  groundSamplePoints: [[-0.124,7.604],[1.299,7.632],[-1.546,7.575],[-0.145,8.653]],
  groundNapM: -0.673,
  parts: [
  {
    vertices: [
      [-2.938,6.201,-0.55],
      [2.752,6.316,-0.55],
      [2.947,-6.198,-0.55],
      [-2.731,-6.309,-0.55],
      [2.864,-0.857,-0.55],
      [-2.823,-0.739,-0.55],
      [2.91,-3.804,-0.55],
      [-2.778,-3.504,-0.55],
      [2.752,6.316,8.928],
      [-2.938,6.201,8.952],
      [-2.823,-0.739,5.959],
      [-2.823,-0.739,8.883],
      [-2.778,-3.504,3.059],
      [-2.731,-6.309,3.157],
      [-2.778,-3.504,6.005],
      [2.947,-6.198,3.149],
      [2.91,-3.804,3.065],
      [2.864,-0.857,5.972],
      [2.864,-0.857,8.857],
      [2.91,-3.804,6.02],
    ],
    faces: [
      [5,1,4],
      [3,6,2],
      [6,3,7],
      [1,5,0],
      [6,7,4],
      [7,5,4],
      [0,9,8],
      [8,1,0],
      [10,0,5],
      [10,11,9],
      [0,10,9],
      [12,7,3],
      [3,13,12],
      [12,5,7],
      [12,14,10],
      [5,12,10],
      [15,3,2],
      [3,15,13],
      [6,16,2],
      [15,2,16],
      [18,10,17],
      [10,18,11],
      [14,12,16],
      [16,19,14],
      [1,8,17],
      [17,4,1],
      [18,17,8],
      [4,17,16],
      [16,6,4],
      [19,16,17],
      [13,15,16],
      [16,12,13],
      [9,11,8],
      [18,8,11],
      [10,14,17],
      [19,17,14],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[2.748,6.311],[-2.941,6.197]],
    margin: 0.24,
    bays: 4,
    entrance: 2,
    storeys: [[0.81,3.03,0.72],[3.84,5.5,0.65],[6.39,8.05,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 8.89,
    sill: false,
    ledge: 3.27,
  },
];

await canalBuilding(survey, facades, {
  slug: "johan-coltermanpad-4-amsterdam",
  name: "Johan Coltermanpad 4",
  description: "De gevel aan de waterzijde is circa 5,69 m breed met een uitstekende daklijst. Het model heeft 4 vensterassen en 3 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2020/08/20/TMX7316010203-001883/pano_0001_003845/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
