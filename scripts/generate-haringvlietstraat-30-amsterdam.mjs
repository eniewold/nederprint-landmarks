// Haringvlietstraat 30 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012151253",
  origin: [120860.75,484258.59],
  groundHeight: 43.827,
  groundSamplePoints: [[-6.603,2.048],[-6.412,4.169],[-6.793,-0.073],[-7.648,2.142]],
  groundNapM: 0.837,
  parts: [
  {
    vertices: [
      [-2.436,-6.614,-0.55],
      [-2.068,-2.64,-0.55],
      [-5.189,-2.352,-0.55],
      [-5.185,-2.286,-0.55],
      [-5.636,-2.235,-0.55],
      [-4.88,6.175,-0.55],
      [5.068,5.272,-0.55],
      [3.926,-7.204,-0.55],
      [4.278,-3.358,-0.55],
      [3.926,-7.204,2.387],
      [4.278,-3.358,2.365],
      [-2.436,-6.614,2.309],
      [-5.636,-2.235,8.679],
      [-5.185,-2.286,2.248],
      [-5.185,-2.286,8.679],
      [-4.88,6.175,8.637],
      [-2.068,-2.64,2.286],
      [-5.189,-2.352,2.248],
      [4.278,-3.358,8.681],
      [5.068,5.272,8.638],
    ],
    faces: [
      [8,7,0],
      [1,2,3],
      [3,4,5],
      [1,6,8],
      [8,0,1],
      [1,3,5],
      [6,1,5],
      [8,10,7],
      [9,7,10],
      [11,0,7],
      [7,9,11],
      [13,4,3],
      [13,14,12],
      [4,13,12],
      [15,5,4],
      [4,12,15],
      [16,1,0],
      [0,11,16],
      [13,3,2],
      [2,17,13],
      [17,2,1],
      [1,16,17],
      [14,13,10],
      [10,18,14],
      [5,15,6],
      [19,6,15],
      [6,19,10],
      [10,8,6],
      [18,10,19],
      [11,9,10],
      [13,17,16],
      [16,11,10],
      [10,13,16],
      [15,12,14],
      [18,19,14],
      [15,14,19],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-4.877,6.17],[-5.639,-2.315]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,2.65,0.72],[3.84,5.4,0.65],[6.41,7.96,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 8.6,
    sill: false,
    ledge: 3.17,
  },
];

await canalBuilding(survey, facades, {
  slug: "haringvlietstraat-30-amsterdam",
  name: "Haringvlietstraat 30",
  description: "De gevel aan de waterzijde is circa 8,52 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 3 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2021/01/18/TMX7316010203-001967/pano_0000_000053/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
