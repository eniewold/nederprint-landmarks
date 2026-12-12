// Rini Ottehof 30 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012245953",
  origin: [129341.28,484517.38],
  groundHeight: 44.51,
  groundSamplePoints: [[-5.725,5.031],[-6.654,3.973],[-4.796,6.09],[-6.515,5.724]],
  groundNapM: 1.52,
  parts: [
  {
    vertices: [
      [-6.568,2.025,-0.55],
      [-2.852,6.259,-0.55],
      [6.562,-2.034,-0.55],
      [2.856,-6.25,-0.55],
      [4.811,-0.491,-0.55],
      [1.082,-4.692,-0.55],
      [-2.852,6.259,9.022],
      [-6.568,2.025,9.074],
      [1.082,-4.692,3.033],
      [1.082,-4.692,9.081],
      [2.856,-6.25,3.165],
      [6.562,-2.034,3.214],
      [4.811,-0.491,3.084],
      [4.811,-0.491,9.029],
    ],
    faces: [
      [5,1,4],
      [4,2,3],
      [1,5,0],
      [4,3,5],
      [6,1,0],
      [0,7,6],
      [8,0,5],
      [8,9,7],
      [0,8,7],
      [8,5,3],
      [3,10,8],
      [2,11,10],
      [10,3,2],
      [4,12,2],
      [11,2,12],
      [12,13,8],
      [9,8,13],
      [1,6,12],
      [12,4,1],
      [13,12,6],
      [10,11,12],
      [12,8,10],
      [7,9,6],
      [13,6,9],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-2.853,6.258],[-6.568,2.024]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,2.78,0.72],[3.97,5.66,0.65],[6.67,8.35,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 8.99,
    sill: false,
    ledge: 3.3,
  },
];

await canalBuilding(survey, facades, {
  slug: "rini-ottehof-30-amsterdam",
  name: "Rini Ottehof 30",
  description: "De gevel aan de waterzijde is circa 5,63 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 3 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2020/09/10/TMX7316010203-001921/pano_0001_000166/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
