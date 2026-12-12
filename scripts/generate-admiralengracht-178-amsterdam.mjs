// Admiralengracht 178 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012127963",
  origin: [118900.6,487138.37],
  groundHeight: 44.157,
  groundSamplePoints: [[-6.348,-1.062],[-6.613,0.429],[-6.083,-2.554],[-7.382,-1.246]],
  groundNapM: 1.167,
  parts: [
  {
    vertices: [
      [5.83,-1.985,-0.55],
      [-4.489,-3.818,-0.55],
      [-5.548,2.151,-0.55],
      [0.942,3.302,-0.55],
      [0.925,3.399,-0.55],
      [2.934,3.755,-0.55],
      [4.209,2.865,-0.55],
      [4.426,1.642,-0.55],
      [5.163,1.774,-0.55],
      [-4.489,-3.818,12.793],
      [5.83,-1.985,12.641],
      [0.925,3.399,12.68],
      [0.942,3.302,12.68],
      [2.934,3.755,12.65],
      [-5.548,2.151,12.776],
      [5.163,1.774,12.63],
      [4.426,1.642,12.641],
      [4.209,2.865,12.638],
    ],
    faces: [
      [3,1,2],
      [3,4,5],
      [5,6,7],
      [7,8,0],
      [1,3,0],
      [3,5,7],
      [7,0,3],
      [10,1,0],
      [1,10,9],
      [3,11,4],
      [11,3,12],
      [4,11,13],
      [13,5,4],
      [2,14,12],
      [12,3,2],
      [14,2,1],
      [1,9,14],
      [8,15,0],
      [10,0,15],
      [7,16,15],
      [15,8,7],
      [5,13,17],
      [17,6,5],
      [6,17,7],
      [16,7,17],
      [10,15,16],
      [14,9,12],
      [13,11,12],
      [16,17,13],
      [9,10,12],
      [16,13,12],
      [16,12,10],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-5.548,2.157],[-4.489,-3.81]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,3.0,0.72],[4.19,6.15,0.65],[7.16,9.12,0.65],[10.13,12.1,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 12.74,
    sill: false,
    ledge: 3.52,
  },
];

await canalBuilding(survey, facades, {
  slug: "admiralengracht-178-amsterdam",
  name: "Admiralengracht 178",
  description: "De gevel aan de waterzijde is circa 6,06 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2024/kempkes/Job_20241211_0838_Track68_Sphere_00004/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
