// Plantage Middenlaan 86 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012170229",
  origin: [123026.1,486354.08],
  groundHeight: 43.456,
  groundSamplePoints: [[-3.546,-6.083],[-4.959,-5.26],[-2.134,-6.906],[-4.075,-6.99]],
  groundNapM: 0.466,
  parts: [
  {
    vertices: [
      [-0.045,-6.564,-0.55],
      [-5.693,-3.271,-0.55],
      [0.04,6.57,-0.55],
      [5.402,3.413,-0.55],
      [5.45,3.499,-0.55],
      [5.728,3.34,-0.55],
      [-2.825,-4.943,-0.55],
      [3.124,4.754,-0.55],
      [-2.825,-4.943,20.072],
      [-0.045,-6.564,18.885],
      [5.728,3.34,18.734],
      [5.45,3.499,18.852],
      [-5.693,-3.271,18.674],
      [0.04,6.57,18.548],
      [5.402,3.413,18.853],
      [3.124,4.754,19.828],
      [3.124,4.754,20.055],
      [0.295,0.444,19.997],
    ],
    faces: [
      [6,1,2],
      [3,4,5],
      [3,0,6],
      [6,2,7],
      [0,3,5],
      [6,7,3],
      [9,6,0],
      [6,9,8],
      [4,11,10],
      [10,5,4],
      [5,10,0],
      [9,0,10],
      [12,1,6],
      [6,8,12],
      [13,2,1],
      [1,12,13],
      [7,15,14],
      [14,3,7],
      [11,4,3],
      [3,14,11],
      [16,17,15],
      [2,13,7],
      [15,7,13],
      [16,15,13],
      [10,11,14],
      [8,9,17],
      [15,17,14],
      [9,10,17],
      [14,17,10],
      [12,8,17],
      [16,13,17],
      [12,17,13],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[5.73,3.34],[0.043,6.571]],
    margin: 0.44,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,3.44,0.668],[4.52,6.54,0.58],[7.44,9.47,0.58],[10.37,12.4,0.58],[13.3,15.32,0.58],[16.22,18.25,0.58]],
    depth: 0.41,
    arch: 0.35,
    crown: 18.89,
    sill: true,
    ledge: 3.96,
  },
  {
    line: [[-5.691,-3.27],[-0.042,-6.563]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,3.47,0.668],[4.55,6.6,0.58],[7.5,9.55,0.58],[10.45,12.49,0.58],[13.39,15.44,0.58],[16.34,18.39,0.58]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "plantage-middenlaan-86-amsterdam",
  name: "Plantage Middenlaan 86 (Amsterdam)",
  description: "Plantage Middenlaan 86 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-19_04-38-42_01424/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004539?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
