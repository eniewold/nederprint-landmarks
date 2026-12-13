// Korte Kolksteeg 5 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012179353",
  origin: [121383.56,487762.96],
  groundHeight: 44.014,
  groundSamplePoints: [[-3.933,2.066],[-3.253,2.771],[-4.613,1.361],[-4.688,2.795]],
  groundNapM: 1.024,
  parts: [
  {
    vertices: [
      [-1.601,2.524,-0.55],
      [3.521,0.733,-0.55],
      [2.575,-2.707,-0.55],
      [-4.321,-0.296,-0.55],
      [-0.595,-1.599,-0.55],
      [-2.627,1.459,-0.55],
      [3.137,-0.662,-0.55],
      [0.054,0.409,11.896],
      [-0.595,-1.599,10.148],
      [-0.595,-1.599,11.635],
      [3.137,-0.662,11.966],
      [-2.627,1.459,11.693],
      [-4.321,-0.296,9.749],
      [-1.601,2.524,10.009],
      [2.575,-2.707,11.706],
      [3.521,0.733,10.136],
    ],
    faces: [
      [4,3,5],
      [4,0,1],
      [6,2,4],
      [0,4,5],
      [1,6,4],
      [7,8,9],
      [12,5,3],
      [5,12,11],
      [13,0,5],
      [5,11,13],
      [6,10,14],
      [14,2,6],
      [8,4,2],
      [8,14,9],
      [14,8,2],
      [1,15,6],
      [10,6,15],
      [12,3,4],
      [4,8,12],
      [0,13,1],
      [15,1,13],
      [10,7,9],
      [9,14,10],
      [7,11,8],
      [12,8,11],
      [7,10,15],
      [13,11,7],
      [7,15,13],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[3.52,0.749],[-1.601,2.539]],
    margin: 0.44,
    bays: 2,
    entrance: 0,
    storeys: [[0.53,3.87,0.586],[4.95,7.03,0.58],[7.93,10.01,0.58]],
    depth: 0.41,
    arch: 0.35,
    crown: 10.65,
    sill: true,
    ledge: 4.39,
  },
  {
    line: [[-1.601,2.539],[-4.321,-0.281]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,3.74,0.72],[4.82,6.82,0.58],[7.72,9.71,0.58]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "korte-kolksteeg-5-amsterdam",
  name: "Korte Kolksteeg 5 (Amsterdam)",
  description: "Korte Kolksteeg 5 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-16_03-46-32_01113/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004075?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
