// Plantage Muidergracht 85 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012164971",
  origin: [122644.09,486501.35],
  groundHeight: 43.384,
  groundSamplePoints: [[-21.454,-19.778],[-21.018,-20.024],[-21.889,-19.532],[-21.97,-20.693]],
  groundNapM: 0.394,
  parts: [
  {
    vertices: [
      [-3.69,13.093,-0.55],
      [15.104,2.27,-0.55],
      [7.82,-10.651,-0.55],
      [-9.359,-0.758,-0.55],
      [-19.922,-19.096,-0.55],
      [-21.663,-18.113,-0.55],
      [15.104,2.27,7.14],
      [-3.69,13.093,7.09],
      [-21.663,-18.113,7.05],
      [-19.922,-19.096,7.054],
      [-9.359,-0.758,7.078],
      [7.82,-10.651,7.124],
    ],
    faces: [
      [3,1,2],
      [3,4,5],
      [1,3,0],
      [3,5,0],
      [0,7,1],
      [6,1,7],
      [8,5,4],
      [4,9,8],
      [3,10,9],
      [9,4,3],
      [10,3,2],
      [2,11,10],
      [1,6,11],
      [11,2,1],
      [8,0,5],
      [0,8,7],
      [11,6,10],
      [8,9,10],
      [7,10,6],
      [7,8,10],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-21.661,-18.111],[-19.919,-19.095]],
    margin: 0.38,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,3.23,0.72],[4.42,6.37,0.65]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[-9.357,-0.756],[7.822,-10.65]],
    margin: 0.44,
    bays: 9,
    entrance: -1,
    storeys: [[0.53,3.25,0.553],[4.44,6.41,0.553]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[7.822,-10.65],[15.107,2.271]],
    margin: 0.44,
    bays: 7,
    entrance: -1,
    storeys: [[0.53,3.27,0.528],[4.46,6.45,0.528]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "plantage-muidergracht-85-amsterdam",
  name: "Plantage Muidergracht 85 (Amsterdam)",
  description: "Plantage Muidergracht 85 in Amsterdam. 3 uitgewerkte gevels. De eerste gevel heeft 1 raamas.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-19_04-38-42_01569/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004540?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
