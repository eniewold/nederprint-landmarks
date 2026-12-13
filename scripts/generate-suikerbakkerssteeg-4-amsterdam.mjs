// Suikerbakkerssteeg 4 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012179236",
  origin: [121391.89,487626.15],
  groundHeight: 43.783,
  groundSamplePoints: [[-0.435,3.406],[-1.868,3.246],[0.999,3.566],[0.883,4.61]],
  groundNapM: 0.793,
  parts: [
  {
    vertices: [
      [3.252,-1.725,-0.55],
      [-2.692,-2.389,-0.55],
      [-3.151,1.731,-0.55],
      [2.584,2.37,-0.55],
      [2.76,1.29,-0.55],
      [-3.0,0.372,-0.55],
      [-3.0,0.372,9.554],
      [-2.692,-2.389,7.419],
      [-3.151,1.731,7.305],
      [2.584,2.37,7.766],
      [2.76,1.29,9.571],
      [3.252,-1.725,7.222],
    ],
    faces: [
      [4,0,1],
      [3,5,2],
      [5,3,4],
      [5,4,1],
      [7,5,1],
      [5,7,6],
      [8,2,5],
      [5,6,8],
      [2,8,3],
      [9,3,8],
      [3,9,4],
      [10,4,9],
      [11,1,0],
      [1,11,7],
      [4,10,11],
      [11,0,4],
      [8,6,9],
      [10,9,6],
      [6,7,10],
      [11,10,7],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[2.583,2.385],[-3.152,1.744]],
    margin: 0.44,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,4.4,0.616],[5.48,7.56,0.58]],
    depth: 0.41,
    arch: 0,
    crown: 8.2,
    sill: true,
    ledge: 4.92,
  },
];

await canalBuilding(survey, facades, {
  slug: "suikerbakkerssteeg-4-amsterdam",
  name: "Suikerbakkerssteeg 4 (Amsterdam)",
  description: "Suikerbakkerssteeg 4 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 2 raamassen.",
  references: ["https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000005060?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
