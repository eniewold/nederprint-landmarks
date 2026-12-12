// Marnixstraat 333 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012170815",
  origin: [120198.46,487325.34],
  groundHeight: 43.256,
  groundSamplePoints: [[7.734,-1.482],[7.439,-3.037],[8.03,0.072]],
  groundNapM: 0.266,
  parts: [
  {
    vertices: [
      [5.818,-4.353,-0.55],
      [-6.992,-1.899,-0.55],
      [-5.808,4.319,-0.55],
      [7.001,1.866,-0.55],
      [4.818,-4.16,-0.55],
      [6.04,2.05,-0.55],
      [6.523,-0.647,-0.55],
      [6.501,-0.76,-0.55],
      [6.501,-0.76,18.854],
      [6.501,-0.76,16.205],
      [6.523,-0.647,16.206],
      [6.523,-0.647,18.853],
      [6.274,0.685,17.532],
      [6.274,0.685,18.846],
      [-6.992,-1.899,18.844],
      [4.818,-4.16,18.871],
      [7.001,1.866,16.237],
      [-5.808,4.319,18.811],
      [6.04,2.05,18.838],
      [5.818,-4.353,16.161],
      [5.04,-3.028,18.865],
      [5.938,1.533,18.841],
    ],
    faces: [
      [4,1,2],
      [5,3,6],
      [7,0,4],
      [4,2,5],
      [5,6,7],
      [7,4,5],
      [11,8,10],
      [7,6,9],
      [9,10,8],
      [10,9,6],
      [12,13,11],
      [11,10,12],
      [14,1,4],
      [4,15,14],
      [3,16,10],
      [10,6,3],
      [17,2,1],
      [1,14,17],
      [5,18,16],
      [16,3,5],
      [19,4,0],
      [4,19,15],
      [8,20,9],
      [7,9,19],
      [19,0,7],
      [2,17,5],
      [18,5,17],
      [12,21,13],
      [20,15,19],
      [19,9,20],
      [16,18,12],
      [12,10,16],
      [21,12,18],
      [8,11,13],
      [14,15,20],
      [18,17,21],
      [8,13,20],
      [14,20,17],
      [21,17,20],
      [21,20,13],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[5.817,-4.339],[6.999,1.879]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.25,3.6,0.72],[4.68,6.99,0.58],[7.89,10.21,0.58],[11.11,13.42,0.58],[14.32,16.63,0.58]],
    depth: 0.36,
    arch: 0.35,
    crown: 17.55,
    sill: true,
    ledge: 4.4,
  },
];

await canalBuilding(survey, facades, {
  slug: "marnixstraat-333-amsterdam",
  name: "Marnixstraat 333",
  description: "De gevel aan de waterzijde is circa 6,33 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 5 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2021/01/22/TMX7316010203-001974/pano_0000_000488/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
