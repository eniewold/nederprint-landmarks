// Eva Besnyöstraat 595 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012124137",
  origin: [129339.75,484651.4],
  groundHeight: 44.064,
  groundSamplePoints: [[6.685,-3.986],[7.475,-4.678]],
  groundNapM: 1.074,
  parts: [
  {
    vertices: [
      [5.815,-2.682,-0.55],
      [3.148,-5.726,-0.55],
      [3.278,-5.823,-0.55],
      [2.96,-6.187,-0.55],
      [-6.501,1.807,-0.55],
      [-2.707,6.139,-0.55],
      [6.575,-2.065,-0.55],
      [5.946,-2.778,-0.55],
      [3.148,-5.726,7.857],
      [5.815,-2.682,7.908],
      [-6.501,1.807,7.637],
      [2.96,-6.187,7.854],
      [-2.707,6.139,7.71],
      [3.278,-5.823,7.86],
      [5.946,-2.778,7.911],
      [6.575,-2.065,7.923],
    ],
    faces: [
      [1,2,3],
      [0,4,5],
      [0,6,7],
      [4,1,3],
      [6,0,5],
      [4,0,1],
      [0,9,8],
      [8,1,0],
      [10,4,3],
      [3,11,10],
      [10,5,4],
      [5,10,12],
      [2,13,11],
      [11,3,2],
      [1,8,2],
      [13,2,8],
      [9,0,7],
      [7,14,9],
      [6,15,14],
      [14,7,6],
      [5,12,6],
      [15,6,12],
      [9,14,15],
      [11,13,8],
      [12,10,9],
      [9,15,12],
      [11,8,10],
      [8,9,10],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[6.574,-2.065],[-2.708,6.137]],
    margin: 0.24,
    bays: 4,
    entrance: 2,
    storeys: [[0.53,3.58,0.72],[4.77,7.06,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 7.7,
    sill: false,
    ledge: 4.1,
  },
];

await canalBuilding(survey, facades, {
  slug: "eva-besnyostraat-595-amsterdam",
  name: "Eva Besnyöstraat 595",
  description: "De gevel aan de waterzijde is circa 12,39 m breed met een uitstekende daklijst. Het model heeft 4 vensterassen en 2 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-09-25_12-28-12_02799/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
