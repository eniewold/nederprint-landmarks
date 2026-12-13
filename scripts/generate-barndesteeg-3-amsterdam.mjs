// Barndesteeg 3 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012178731",
  origin: [121718.32,487296.0],
  groundHeight: 43.679,
  groundSamplePoints: [[-1.684,-2.963],[-2.764,-2.342],[-0.604,-3.584],[-2.207,-3.874]],
  groundNapM: 0.689,
  parts: [
  {
    vertices: [
      [1.15,-3.036,-0.55],
      [-3.17,-0.552,-0.55],
      [-1.11,3.065,-0.55],
      [3.171,0.513,-0.55],
      [-3.17,-0.552,6.234],
      [1.15,-3.036,6.235],
      [3.171,0.513,5.987],
      [-1.11,3.065,5.982],
    ],
    faces: [
      [3,1,2],
      [1,3,0],
      [4,1,0],
      [0,5,4],
      [3,6,0],
      [5,0,6],
      [7,2,1],
      [1,4,7],
      [2,7,3],
      [6,3,7],
      [4,5,6],
      [6,7,4],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-3.171,-0.551],[1.149,-3.035]],
    margin: 0.44,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,2.81,0.542],[4.0,5.54,0.542]],
    depth: 0.41,
    arch: 0,
    crown: 6.18,
    sill: false,
    ledge: 3.33,
  },
];

await canalBuilding(survey, facades, {
  slug: "barndesteeg-3-amsterdam",
  name: "Barndesteeg 3 (Amsterdam)",
  description: "Barndesteeg 3 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2020/04/21/TMX7316010203-001662/pano_0000_000275/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000002478?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
