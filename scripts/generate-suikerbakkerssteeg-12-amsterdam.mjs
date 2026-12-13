// Suikerbakkerssteeg 12 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012253736",
  origin: [121409.71,487627.98],
  groundHeight: 44.255,
  groundSamplePoints: [[-0.724,4.836],[-2.429,4.495],[0.98,5.177],[-0.93,5.865]],
  groundNapM: 1.265,
  parts: [
  {
    vertices: [
      [2.949,4.181,-0.55],
      [3.789,-2.901,-0.55],
      [-2.844,-4.228,-0.55],
      [-3.868,2.817,-0.55],
      [-2.844,-4.228,9.11],
      [3.789,-2.901,9.129],
      [-3.868,2.817,9.412],
      [2.949,4.181,9.431],
    ],
    faces: [
      [3,1,2],
      [1,3,0],
      [4,2,1],
      [1,5,4],
      [4,3,2],
      [3,4,6],
      [3,6,0],
      [7,0,6],
      [0,7,5],
      [5,1,0],
      [6,4,5],
      [5,7,6],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[2.949,4.194],[-3.868,2.83]],
    margin: 0.44,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,3.33,0.536],[4.41,6.12,0.536],[7.02,8.73,0.536]],
    depth: 0.41,
    arch: 0.35,
    crown: 9.37,
    sill: true,
    ledge: 3.85,
  },
];

await canalBuilding(survey, facades, {
  slug: "suikerbakkerssteeg-12-amsterdam",
  name: "Suikerbakkerssteeg 12 (Amsterdam)",
  description: "Suikerbakkerssteeg 12 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 3 raamassen.",
  references: ["https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000005060?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
