// Ernest Staesstraat 25–27 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012140254",
  origin: [117732.11,487732.48],
  groundHeight: 43.745,
  groundSamplePoints: [[-2.158,-8.176],[-4.505,-7.561],[0.19,-8.791],[-2.424,-9.192]],
  groundNapM: 0.755,
  parts: [
  {
    vertices: [
      [-2.883,8.125,-0.55],
      [6.503,5.65,-0.55],
      [2.88,-8.091,-0.55],
      [-6.51,-5.63,-0.55],
      [6.503,5.65,14.563],
      [-2.883,8.125,14.538],
      [2.88,-8.091,14.55],
      [-6.51,-5.63,14.526],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [0,5,1],
      [4,1,5],
      [1,4,6],
      [6,2,1],
      [7,0,3],
      [0,7,5],
      [7,3,2],
      [2,6,7],
      [4,5,6],
      [7,6,5],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-6.51,-5.64],[2.879,-8.1]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,2.73,0.72],[3.92,5.65,0.65],[6.66,8.38,0.65],[9.39,11.12,0.65],[12.13,13.85,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 14.49,
    sill: false,
    ledge: 3.25,
  },
];

await canalBuilding(survey, facades, {
  slug: "ernest-staesstraat-2527-amsterdam",
  name: "Ernest Staesstraat 25–27",
  description: "De gevel aan de waterzijde is circa 9,71 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 5 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2021/03/29/TMX7316010203-002067/pano_0000_000420/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
