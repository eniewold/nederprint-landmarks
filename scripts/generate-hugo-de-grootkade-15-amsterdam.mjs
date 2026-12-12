// Hugo de Grootkade 15 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012157123",
  origin: [119894.57,487290.04],
  groundHeight: 44.859,
  groundSamplePoints: [[-2.399,7.355],[-0.977,7.819],[-3.821,6.891],[-2.725,8.353]],
  groundNapM: 1.869,
  parts: [
  {
    vertices: [
      [-4.824,5.142,-0.55],
      [0.864,6.996,-0.55],
      [4.822,-5.142,-0.55],
      [-0.864,-6.998,-0.55],
      [-4.824,5.142,16.84],
      [-1.362,-5.473,-0.55],
      [4.307,-3.561,-0.55],
      [-1.362,-5.473,16.852],
      [0.864,6.996,16.805],
      [4.307,-3.561,16.817],
      [-0.864,-6.998,14.208],
      [4.822,-5.142,14.074],
    ],
    faces: [
      [6,0,1],
      [5,6,2],
      [2,3,5],
      [0,6,5],
      [4,0,5],
      [5,7,4],
      [0,4,8],
      [8,1,0],
      [1,8,6],
      [9,6,8],
      [10,5,3],
      [5,10,7],
      [11,3,2],
      [3,11,10],
      [6,9,11],
      [11,2,6],
      [4,7,9],
      [9,8,4],
      [10,9,7],
      [9,10,11],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[0.863,6.999],[-4.824,5.144]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,3.19,0.72],[4.38,6.56,0.65],[7.57,9.75,0.65],[10.76,12.94,0.65],[13.95,16.13,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 16.77,
    sill: false,
    ledge: 3.71,
  },
];

await canalBuilding(survey, facades, {
  slug: "hugo-de-grootkade-15-amsterdam",
  name: "Hugo de Grootkade 15",
  description: "De gevel aan de waterzijde is circa 5,98 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 5 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2024/kempkes/Job_20241211_0838_Track39_Sphere_00042/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
