// Nieuwe Kerkstraat 118 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012183008",
  origin: [122321.6,486385.06],
  groundHeight: 44.405,
  groundSamplePoints: [[-3.242,10.852],[-0.745,11.575],[-5.739,10.129],[-3.534,11.861]],
  groundNapM: 1.415,
  parts: [
  {
    vertices: [
      [7.767,-8.187,-0.55],
      [-1.998,-11.052,-0.55],
      [-7.864,8.112,-0.55],
      [2.125,11.004,-0.55],
      [-1.998,-11.052,12.395],
      [7.767,-8.187,12.219],
      [2.125,11.004,11.952],
      [-7.864,8.112,12.131],
    ],
    faces: [
      [3,1,2],
      [1,3,0],
      [5,1,0],
      [1,5,4],
      [3,6,0],
      [5,0,6],
      [7,2,1],
      [1,4,7],
      [2,7,6],
      [6,3,2],
      [4,5,6],
      [6,7,4],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[2.128,11.001],[-7.861,8.11]],
    margin: 0.44,
    bays: 4,
    entrance: 2,
    storeys: [[0.53,2.81,0.605],[4.0,5.76,0.605],[6.77,8.54,0.605],[9.55,11.31,0.605]],
    depth: 0.41,
    arch: 0,
    crown: 11.95,
    sill: false,
    ledge: 3.33,
  },
  {
    line: [[7.77,-8.19],[2.128,11.001]],
    margin: 0.44,
    bays: 7,
    entrance: -1,
    storeys: [[0.53,2.81,0.656],[4.0,5.77,0.65],[6.78,8.55,0.65],[9.56,11.33,0.65]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "nieuwe-kerkstraat-118-amsterdam",
  name: "Nieuwe Kerkstraat 118 (Amsterdam)",
  description: "Nieuwe Kerkstraat 118 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 4 raamassen.",
  references: ["https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000003911?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
