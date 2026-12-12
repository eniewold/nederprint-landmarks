// Schippersgracht 15 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012181567",
  origin: [122593.22,487070.8],
  groundHeight: 45.369,
  groundSamplePoints: [[3.841,-3.594],[2.94,-4.507],[4.741,-2.682],[4.588,-4.331]],
  groundNapM: 2.379,
  parts: [
  {
    vertices: [
      [4.681,-0.81,-0.55],
      [1.081,-4.461,-0.55],
      [-4.615,0.83,-0.55],
      [-1.207,4.503,-0.55],
      [2.913,-2.603,-0.55],
      [1.86,-3.67,-0.55],
      [-3.757,1.755,-0.55],
      [-2.898,2.681,-0.55],
      [1.86,-3.67,8.118],
      [2.913,-2.603,10.494],
      [-4.615,0.83,8.339],
      [1.081,-4.461,8.316],
      [-3.757,1.755,8.114],
      [4.681,-0.81,6.246],
      [-1.207,4.503,5.914],
      [-2.898,2.681,10.116],
    ],
    faces: [
      [1,6,5],
      [6,1,2],
      [3,4,7],
      [4,3,0],
      [7,5,6],
      [5,7,4],
      [4,9,8],
      [8,5,4],
      [11,2,1],
      [2,11,10],
      [12,6,2],
      [2,10,12],
      [3,14,0],
      [13,0,14],
      [14,3,7],
      [7,15,14],
      [5,8,1],
      [11,1,8],
      [12,7,6],
      [7,12,15],
      [0,13,4],
      [9,4,13],
      [10,11,12],
      [8,12,11],
      [15,12,8],
      [8,9,15],
      [14,15,9],
      [9,13,14],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[1.079,-4.471],[4.68,-0.821]],
    margin: 0.24,
    bays: 2,
    entrance: 0,
    storeys: [[0.53,4.26,0.72],[5.34,7.28,0.58]],
    depth: 0.36,
    arch: 0.35,
    crown: 7.92,
    sill: true,
    ledge: 4.78,
    top: {"center":2.56,"width":4.05,"peak":10.42,"eave":7.77,"form":"tuit","depth":0.17},
  },
];

await canalBuilding(survey, facades, {
  slug: "schippersgracht-15-amsterdam",
  name: "Schippersgracht 15",
  description: "De gevel aan de waterzijde is circa 5,13 m breed met tuitgevel. Het model heeft 2 vensterassen en 2 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-19_06-21-49_01570/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
