// Marnixstraat 273 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012174930",
  origin: [120265.66,487579.15],
  groundHeight: 43.696,
  groundSamplePoints: [[6.895,-2.727],[6.415,-3.943],[7.375,-1.512],[7.871,-3.113]],
  groundNapM: 0.706,
  parts: [
  {
    vertices: [
      [4.683,-4.672,-0.55],
      [-6.589,-0.205,-0.55],
      [-4.662,4.656,-0.55],
      [6.603,0.191,-0.55],
      [4.797,-4.384,-0.55],
      [-5.557,2.4,-0.55],
      [6.429,0.26,-0.55],
      [4.906,-4.108,-0.55],
      [-5.557,2.4,15.949],
      [-6.589,-0.205,12.547],
      [4.683,-4.672,12.571],
      [6.603,0.191,13.299],
      [6.429,0.26,13.491],
      [-4.662,4.656,13.445],
      [4.906,-4.108,13.308],
      [4.797,-4.384,12.947],
      [3.289,-1.097,15.977],
    ],
    faces: [
      [4,0,1],
      [6,5,2],
      [7,6,3],
      [1,7,4],
      [7,1,5],
      [7,5,6],
      [9,5,1],
      [5,9,8],
      [9,1,0],
      [0,10,9],
      [6,12,11],
      [11,3,6],
      [2,13,6],
      [12,6,13],
      [3,11,7],
      [14,7,11],
      [7,14,15],
      [15,4,7],
      [13,2,5],
      [5,8,13],
      [4,15,10],
      [10,0,4],
      [11,12,14],
      [16,14,12],
      [16,12,13],
      [13,8,16],
      [16,15,14],
      [9,16,8],
      [16,9,10],
      [16,10,15],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[4.679,-4.663],[6.599,0.2]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,3.78,0.72],[4.86,7.03,0.58],[7.93,10.09,0.58],[10.99,13.16,0.58]],
    depth: 0.36,
    arch: 0,
    crown: 13.8,
    sill: true,
    ledge: 4.3,
  },
];

await canalBuilding(survey, facades, {
  slug: "marnixstraat-273-amsterdam",
  name: "Marnixstraat 273",
  description: "De gevel aan de waterzijde is circa 5,23 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2024/kempkes/Job_20241217_0841_Track14_Sphere_00006/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
