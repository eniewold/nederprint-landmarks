// Eerste Looiersdwarsstraat 8 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012170007",
  origin: [120510.9,486929.97],
  groundHeight: 43.614,
  groundSamplePoints: [[5.974,2.842],[6.395,1.853],[5.553,3.831],[6.94,3.253]],
  groundNapM: 0.624,
  parts: [
  {
    vertices: [
      [-5.666,-0.603,-0.55],
      [-4.845,-0.187,-0.55],
      [-4.89,-0.047,-0.55],
      [3.89,4.28,-0.55],
      [5.574,0.323,-0.55],
      [-3.686,-4.24,-0.55],
      [3.002,3.842,-0.55],
      [5.436,0.649,-0.55],
      [-3.686,-4.24,12.377],
      [5.574,0.323,12.589],
      [3.002,3.842,12.521],
      [-4.89,-0.047,12.34],
      [3.89,4.28,10.438],
      [-5.666,-0.603,12.323],
      [5.436,0.649,12.586],
      [5.436,0.649,9.592],
      [3.282,2.929,12.53],
      [-4.845,-0.187,12.341],
    ],
    faces: [
      [1,2,6],
      [6,3,7],
      [7,4,5],
      [5,0,1],
      [1,6,7],
      [7,5,1],
      [8,5,4],
      [4,9,8],
      [2,11,6],
      [10,6,11],
      [6,10,12],
      [12,3,6],
      [13,0,5],
      [5,8,13],
      [15,16,14],
      [3,12,15],
      [15,7,3],
      [15,14,9],
      [4,7,15],
      [15,9,4],
      [11,2,1],
      [1,17,11],
      [0,13,1],
      [17,1,13],
      [10,16,12],
      [15,12,16],
      [10,11,16],
      [9,14,16],
      [13,8,17],
      [17,16,11],
      [9,16,8],
      [16,17,8],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[5.574,0.335],[3.89,4.291]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,4.16,0.72],[5.24,7.55,0.58],[8.45,10.76,0.58]],
    depth: 0.41,
    arch: 0,
    crown: 11.4,
    sill: true,
    ledge: 4.68,
  },
];

await canalBuilding(survey, facades, {
  slug: "eerste-looiersdwarsstraat-8-amsterdam",
  name: "Eerste Looiersdwarsstraat 8 (Amsterdam)",
  description: "Eerste Looiersdwarsstraat 8 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_10-00-02_00515/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000002552?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
