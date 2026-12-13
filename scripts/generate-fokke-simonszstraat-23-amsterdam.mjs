// Fokke Simonszstraat 23 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012179831",
  origin: [121301.36,485960.46],
  groundHeight: 43.421,
  groundSamplePoints: [[-0.866,-6.659],[0.272,-6.829],[-2.004,-6.49],[-1.021,-7.698]],
  groundNapM: 0.431,
  parts: [
  {
    vertices: [
      [-2.941,-4.971,-0.55],
      [-1.184,6.838,-0.55],
      [0.775,6.546,-0.55],
      [0.426,4.211,-0.55],
      [3.018,3.825,-0.55],
      [1.609,-5.649,-0.55],
      [-2.215,-0.088,-0.55],
      [-1.467,4.94,-0.55],
      [0.457,4.415,-0.55],
      [2.307,-0.956,-0.55],
      [0.457,4.415,12.205],
      [0.775,6.546,12.12],
      [3.018,3.825,14.272],
      [0.426,4.211,14.321],
      [0.457,4.415,14.271],
      [-1.184,6.838,12.072],
      [-1.467,4.94,12.147],
      [-2.215,-0.088,15.463],
      [-2.941,-4.971,14.349],
      [1.609,-5.649,14.354],
      [2.307,-0.956,15.424],
      [-1.467,4.94,14.252],
    ],
    faces: [
      [2,7,1],
      [7,2,8],
      [3,4,9],
      [9,5,0],
      [7,3,6],
      [7,8,3],
      [6,9,0],
      [9,6,3],
      [2,11,8],
      [10,8,11],
      [3,13,12],
      [12,4,3],
      [10,14,13],
      [3,8,10],
      [10,13,3],
      [1,15,2],
      [11,2,15],
      [15,1,7],
      [7,16,15],
      [18,6,0],
      [6,18,17],
      [18,0,5],
      [5,19,18],
      [9,20,19],
      [19,5,9],
      [4,12,9],
      [20,9,12],
      [16,7,6],
      [16,17,21],
      [17,16,6],
      [16,21,10],
      [14,10,21],
      [17,18,20],
      [19,20,18],
      [11,15,16],
      [16,10,11],
      [20,12,13],
      [21,17,13],
      [13,14,21],
      [20,13,17],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-2.942,-4.985],[1.608,-5.663]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.81,4.26,0.72],[4.78,7.09,0.58],[7.99,10.3,0.58],[11.2,13.51,0.58]],
    depth: 0.41,
    arch: 0.35,
    crown: 14.43,
    sill: true,
    ledge: 4.5,
  },
];

await canalBuilding(survey, facades, {
  slug: "fokke-simonszstraat-23-amsterdam",
  name: "Fokke Simonszstraat 23 (Amsterdam)",
  description: "Fokke Simonszstraat 23 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-14_05-25-22_00838/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000002892?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
