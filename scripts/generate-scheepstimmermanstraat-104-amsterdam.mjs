// Scheepstimmermanstraat 104 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012132125",
  origin: [125279.71,487249.02],
  groundHeight: 44.272,
  groundSamplePoints: [[4.527,-3.269],[-3.157,-4.612]],
  groundNapM: 1.282,
  parts: [
  {
    vertices: [
      [3.886,-7.447,-0.55],
      [-1.138,-8.328,-0.55],
      [-3.898,7.436,-0.55],
      [1.128,8.303,-0.55],
      [2.128,2.596,-0.55],
      [-3.549,7.497,-0.55],
      [-3.549,7.497,9.748],
      [-3.549,7.497,6.976],
      [-3.898,7.436,9.747],
      [1.128,8.303,7.069],
      [-1.138,-8.328,9.949],
      [3.886,-7.447,9.957],
      [2.128,2.596,9.829],
      [2.128,2.596,6.999],
      [-1.664,1.954,6.925],
      [-1.664,1.954,9.822],
    ],
    faces: [
      [1,4,0],
      [4,1,2],
      [4,5,3],
      [5,4,2],
      [2,8,7],
      [7,5,2],
      [6,7,8],
      [5,7,3],
      [9,3,7],
      [8,2,1],
      [1,10,8],
      [10,1,0],
      [0,11,10],
      [14,15,13],
      [12,13,15],
      [13,12,11],
      [0,4,13],
      [13,11,0],
      [3,9,13],
      [13,4,3],
      [7,6,14],
      [15,14,6],
      [11,12,15],
      [6,8,15],
      [10,11,15],
      [10,15,8],
      [13,9,14],
      [7,14,9],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-1.137,-8.32],[3.887,-7.439]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,3.09,0.72],[4.28,6.27,0.65],[7.28,9.27,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 9.91,
    sill: false,
    ledge: 3.61,
  },
];

await canalBuilding(survey, facades, {
  slug: "scheepstimmermanstraat-104-amsterdam",
  name: "Scheepstimmermanstraat 104",
  description: "De gevel aan de waterzijde is circa 5,1 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 3 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2021/01/26/TMX7316010203-001983/pano_0001_001480/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
