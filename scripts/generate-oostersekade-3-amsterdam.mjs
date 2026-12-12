// Oostersekade 3 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012182658",
  origin: [122263.29,487188.9],
  groundHeight: 44.639,
  groundSamplePoints: [[5.062,3.597],[6.169,2.645],[3.956,4.55],[5.748,4.393]],
  groundNapM: 1.649,
  parts: [
  {
    vertices: [
      [1.969,4.465,-0.55],
      [6.395,0.655,-0.55],
      [-1.189,-4.41,-0.55],
      [-2.784,-1.89,-0.55],
      [-5.066,-3.334,-0.55],
      [-6.578,-0.944,-0.55],
      [-3.237,-2.177,-0.55],
      [-4.596,0.31,-0.55],
      [6.395,0.655,12.582],
      [1.969,4.465,12.589],
      [-1.189,-4.41,12.422],
      [-6.578,-0.944,7.029],
      [-5.066,-3.334,6.996],
      [-4.596,0.31,7.152],
      [-4.596,0.31,12.453],
      [-2.875,-1.681,12.443],
      [-2.875,-1.681,7.142],
      [-3.348,-1.923,7.115],
      [-3.348,-1.923,12.434],
      [-2.784,-1.89,12.441],
      [-3.237,-2.177,12.432],
      [-3.237,-2.177,7.11],
    ],
    faces: [
      [6,4,5],
      [3,0,1],
      [1,2,3],
      [7,6,5],
      [0,3,7],
      [6,7,3],
      [0,9,8],
      [8,1,0],
      [10,2,1],
      [1,8,10],
      [12,5,4],
      [5,12,11],
      [13,14,9],
      [0,7,13],
      [13,9,0],
      [17,18,16],
      [15,16,18],
      [15,13,16],
      [13,15,14],
      [5,11,7],
      [13,7,11],
      [10,3,2],
      [3,10,19],
      [21,6,3],
      [21,19,20],
      [19,21,3],
      [12,4,6],
      [6,21,12],
      [20,17,21],
      [17,20,18],
      [11,12,17],
      [16,13,17],
      [21,17,12],
      [11,17,13],
      [9,14,15],
      [10,8,19],
      [18,20,19],
      [8,9,19],
      [15,18,19],
      [15,19,9],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[6.394,0.669],[1.969,4.48]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,3.38,0.72],[4.46,6.34,0.58],[7.24,9.12,0.58],[10.02,11.9,0.58]],
    depth: 0.36,
    arch: 0,
    crown: 12.54,
    sill: true,
    ledge: 3.9,
  },
];

await canalBuilding(survey, facades, {
  slug: "oostersekade-3-amsterdam",
  name: "Oostersekade 3",
  description: "De gevel aan de waterzijde is circa 5,84 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-19_03-28-47_03863/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
