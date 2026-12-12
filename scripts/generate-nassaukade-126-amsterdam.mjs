// Nassaukade 126 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012162387",
  origin: [120101.82,487441.79],
  groundHeight: 44.636,
  groundSamplePoints: [[8.865,0.236],[8.827,1.87],[8.902,-1.397],[9.914,0.261]],
  groundNapM: 1.646,
  parts: [
  {
    vertices: [
      [-7.59,3.044,-0.55],
      [7.444,3.463,-0.55],
      [7.595,-3.071,-0.55],
      [-7.439,-3.488,-0.55],
      [-4.358,3.134,-0.55],
      [-4.009,-3.392,-0.55],
      [-4.358,3.134,18.292],
      [-7.59,3.044,17.956],
      [7.444,3.463,18.639],
      [-4.358,3.134,18.693],
      [-7.439,-3.488,17.948],
      [-4.009,-3.392,18.305],
      [-4.009,-3.392,18.621],
      [7.595,-3.071,18.569],
    ],
    faces: [
      [3,0,4],
      [5,1,2],
      [5,3,4],
      [1,5,4],
      [0,7,4],
      [6,4,7],
      [6,9,8],
      [1,4,6],
      [6,8,1],
      [10,3,5],
      [5,11,10],
      [12,6,11],
      [6,12,9],
      [1,8,13],
      [13,2,1],
      [10,0,3],
      [0,10,7],
      [11,5,2],
      [11,13,12],
      [13,11,2],
      [11,6,10],
      [7,10,6],
      [8,9,12],
      [12,13,8],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[7.59,-3.061],[7.44,3.472]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,3.37,0.72],[4.45,6.42,0.58],[7.32,9.29,0.58],[10.19,12.16,0.58],[13.06,15.03,0.58],[15.93,17.9,0.58]],
    depth: 0.36,
    arch: 0.35,
    crown: 18.54,
    sill: true,
    ledge: 3.89,
  },
];

await canalBuilding(survey, facades, {
  slug: "nassaukade-126-amsterdam",
  name: "Nassaukade 126",
  description: "De gevel aan de waterzijde is circa 6,53 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 6 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-18_08-56-14_01075/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
