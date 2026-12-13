// Lijnbaansstraat 3 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012174344",
  origin: [120440.55,486988.88],
  groundHeight: 43.356,
  groundSamplePoints: [[-3.214,6.051],[-4.27,5.507],[-2.158,6.595],[-3.695,6.984]],
  groundNapM: 0.366,
  parts: [
  {
    vertices: [
      [4.7,-3.747,-0.55],
      [0.499,-5.965,-0.55],
      [-4.706,3.751,-0.55],
      [-0.484,5.927,-0.55],
      [0.499,-5.965,6.38],
      [4.7,-3.747,6.439],
      [-0.484,5.927,6.348],
      [-4.706,3.751,6.288],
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
    line: [[-0.484,5.939],[-4.707,3.763]],
    margin: 0.44,
    bays: 2,
    entrance: 0,
    storeys: [[0.53,2.86,0.514],[4.05,5.62,0.514]],
    depth: 0.41,
    arch: 0,
    crown: 6.26,
    sill: false,
    ledge: 3.38,
  },
];

await canalBuilding(survey, facades, {
  slug: "lijnbaansstraat-3-12174344-amsterdam",
  name: "Lijnbaansstraat 3 (Amsterdam)",
  description: "Lijnbaansstraat 3 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 2 raamassen.",
  references: ["https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004181?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
