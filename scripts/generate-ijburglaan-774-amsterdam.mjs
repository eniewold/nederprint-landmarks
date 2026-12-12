// IJburglaan 774 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012151043",
  origin: [128182.51,485393.15],
  groundHeight: 43.911,
  groundSamplePoints: [[-4.608,-5.245],[-5.646,-4.331],[-3.569,-6.159],[-5.302,-6.034]],
  groundNapM: 0.921,
  parts: [
  {
    vertices: [
      [-1.638,-6.064,-0.55],
      [-5.792,-2.408,-0.55],
      [1.629,6.049,-0.55],
      [5.787,2.399,-0.55],
      [1.635,-2.333,-0.55],
      [-2.056,1.85,-0.55],
      [-2.056,1.85,13.827],
      [-2.056,1.85,10.916],
      [1.635,-2.333,10.806],
      [1.635,-2.333,13.799],
      [-5.792,-2.408,10.915],
      [1.629,6.049,13.796],
      [5.787,2.399,13.764],
      [-1.638,-6.064,10.806],
    ],
    faces: [
      [4,0,1],
      [3,5,2],
      [5,3,4],
      [5,4,1],
      [9,7,8],
      [7,9,6],
      [10,5,1],
      [5,10,7],
      [7,2,5],
      [7,6,11],
      [2,7,11],
      [2,11,12],
      [12,3,2],
      [3,12,8],
      [8,4,3],
      [9,8,12],
      [13,1,0],
      [1,13,10],
      [8,13,4],
      [0,4,13],
      [11,6,12],
      [9,12,6],
      [7,10,8],
      [13,8,10],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-5.793,-2.404],[-1.639,-6.06]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,3.38,0.72],[4.57,6.85,0.65],[7.86,10.15,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 10.79,
    sill: false,
    ledge: 3.9,
  },
];

await canalBuilding(survey, facades, {
  slug: "ijburglaan-774-amsterdam",
  name: "IJburglaan 774",
  description: "De gevel aan de waterzijde is circa 5,53 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 3 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2021/02/04/TMX7316010203-001992/pano_0001_000494/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
