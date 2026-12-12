// Nicolaas Witsenkade 42 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012178259",
  origin: [121653.42,485707.23],
  groundHeight: 43.979,
  groundSamplePoints: [[-0.401,-6.762],[1.031,-6.86],[-1.833,-6.664],[-0.473,-7.809]],
  groundNapM: 0.989,
  parts: [
  {
    vertices: [
      [2.555,-5.623,-0.55],
      [0.091,-5.472,-0.55],
      [-3.172,-5.231,-0.55],
      [-2.489,5.63,-0.55],
      [3.085,5.285,-0.55],
      [2.817,-0.245,-0.55],
      [-2.837,0.098,-0.55],
      [-2.837,0.098,17.033],
      [-3.172,-5.231,11.669],
      [3.085,5.285,11.135],
      [-2.489,5.63,11.128],
      [0.091,-5.472,11.626],
      [2.555,-5.623,11.625],
      [2.817,-0.245,17.033],
      [1.457,3.879,12.735],
      [1.457,3.879,10.735],
      [-0.303,3.714,10.746],
      [-0.303,3.714,13.024],
      [-0.094,4.769,11.889],
      [-0.094,4.769,10.879],
      [0.869,4.811,10.867],
      [0.869,4.811,11.782],
    ],
    faces: [
      [1,5,0],
      [6,1,2],
      [4,6,3],
      [6,4,5],
      [6,5,1],
      [8,6,2],
      [6,8,7],
      [3,10,4],
      [9,4,10],
      [12,1,0],
      [1,12,11],
      [11,2,1],
      [2,11,8],
      [5,13,12],
      [12,0,5],
      [10,3,6],
      [6,7,10],
      [16,17,14],
      [14,15,16],
      [21,19,20],
      [19,21,18],
      [19,18,16],
      [17,16,18],
      [21,20,15],
      [15,14,21],
      [4,9,5],
      [13,5,9],
      [19,16,20],
      [15,20,16],
      [11,7,8],
      [13,11,12],
      [11,13,7],
      [10,7,17],
      [21,9,10],
      [9,21,14],
      [18,21,10],
      [13,9,14],
      [17,18,10],
      [13,14,17],
      [13,17,7],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-3.173,-5.219],[2.555,-5.611]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,3.26,0.72],[4.34,6.12,0.58],[7.02,8.81,0.58],[9.71,11.5,0.58]],
    depth: 0.36,
    arch: 0,
    crown: 12.14,
    sill: true,
    ledge: 3.78,
  },
];

await canalBuilding(survey, facades, {
  slug: "nicolaas-witsenkade-42-amsterdam",
  name: "Nicolaas Witsenkade 42",
  description: "De gevel aan de waterzijde is circa 5,74 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-14_07-34-51_01132/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
