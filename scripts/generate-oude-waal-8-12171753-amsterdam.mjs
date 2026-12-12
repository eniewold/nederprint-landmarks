// Oude Waal 8 · pand 171753 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012171753",
  origin: [122044.21,487372.21],
  groundHeight: 44.629,
  groundSamplePoints: [[5.278,5.357],[6.079,4.623],[4.477,6.091],[5.987,6.131]],
  groundNapM: 1.639,
  parts: [
  {
    vertices: [
      [5.969,2.893,-0.55],
      [-1.707,-4.91,-0.55],
      [-3.169,-3.58,-0.55],
      [-4.84,-5.414,-0.55],
      [-6.512,-3.892,-0.55],
      [2.763,5.828,-0.55],
      [2.809,5.759,-0.55],
      [-4.401,-1.679,-0.55],
      [-1.534,-4.735,-0.55],
      [2.809,5.759,14.186],
      [2.763,5.828,14.164],
      [5.969,2.893,15.349],
      [-6.512,-3.892,11.95],
      [-4.84,-5.414,11.941],
      [-3.169,-3.58,11.95],
      [-4.401,-1.679,14.252],
      [-4.401,-1.679,11.961],
      [-1.534,-4.735,11.943],
      [-1.534,-4.735,15.396],
      [-1.707,-4.91,11.942],
    ],
    faces: [
      [2,4,7],
      [7,5,6],
      [7,0,8],
      [8,1,2],
      [4,2,3],
      [0,7,6],
      [8,2,7],
      [5,10,6],
      [9,6,10],
      [6,9,0],
      [11,0,9],
      [13,4,3],
      [4,13,12],
      [2,14,13],
      [13,3,2],
      [15,16,17],
      [17,18,15],
      [16,5,7],
      [16,15,10],
      [5,16,10],
      [19,2,1],
      [2,19,14],
      [8,17,19],
      [19,1,8],
      [12,7,4],
      [7,12,16],
      [0,11,17],
      [17,8,0],
      [18,17,11],
      [19,17,14],
      [12,13,14],
      [16,14,17],
      [16,12,14],
      [10,15,9],
      [18,11,15],
      [9,15,11],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[5.969,2.894],[2.764,5.829]],
    margin: 0.24,
    bays: 2,
    entrance: 0,
    storeys: [[0.53,3.96,0.72],[5.04,7.34,0.58],[8.24,10.54,0.58],[11.44,13.74,0.58]],
    depth: 0.36,
    arch: 0.35,
    crown: 14.38,
    sill: true,
    ledge: 4.48,
  },
];

await canalBuilding(survey, facades, {
  slug: "oude-waal-8-12171753-amsterdam",
  name: "Oude Waal 8 · pand 171753",
  description: "De gevel aan de waterzijde is circa 4,35 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-30_05-16-46_01992/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
