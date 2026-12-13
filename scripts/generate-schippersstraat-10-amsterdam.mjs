// Schippersstraat 10 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012239268",
  origin: [122199.46,487398.94],
  groundHeight: 44.596,
  groundSamplePoints: [[6.572,-6.045],[7.354,-5.159],[5.791,-6.931],[7.36,-6.74]],
  groundNapM: 1.606,
  parts: [
  {
    vertices: [
      [3.997,-6.929,-0.55],
      [-7.134,3.378,-0.55],
      [-4.004,6.917,-0.55],
      [-2.316,5.369,-0.55],
      [7.123,-3.383,-0.55],
      [-2.739,5.758,-0.55],
      [-6.562,2.847,-0.55],
      [-4.004,6.917,9.274],
      [-7.134,3.378,9.275],
      [-6.562,2.847,9.297],
      [-4.278,4.15,12.368],
      [-4.278,4.15,9.321],
      [-6.562,2.847,12.37],
      [3.997,-6.929,12.427],
      [7.123,-3.383,12.418],
      [-2.316,5.369,12.367],
      [-2.739,5.758,9.323],
      [-2.739,5.758,12.365],
    ],
    faces: [
      [6,2,5],
      [0,3,4],
      [3,0,6],
      [2,6,1],
      [3,6,5],
      [7,2,1],
      [1,8,7],
      [8,1,6],
      [6,9,8],
      [9,12,11],
      [10,11,12],
      [4,14,0],
      [13,0,14],
      [3,15,4],
      [14,4,15],
      [16,17,15],
      [3,5,16],
      [16,15,3],
      [9,6,0],
      [9,13,12],
      [13,9,0],
      [17,16,11],
      [11,10,17],
      [2,7,5],
      [16,5,7],
      [14,15,13],
      [12,13,10],
      [17,10,15],
      [10,13,15],
      [9,11,8],
      [7,8,11],
      [16,7,11],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[3.997,-6.924],[7.123,-3.38]],
    margin: 0.44,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,2.91,0.511],[4.1,5.97,0.511],[6.98,8.86,0.511],[9.87,11.74,0.511]],
    depth: 0.41,
    arch: 0,
    crown: 12.38,
    sill: false,
    ledge: 3.43,
  },
  {
    line: [[-4.004,6.922],[-7.135,3.382]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,2.87,0.511],[4.06,5.83,0.511],[6.84,8.61,0.511]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "schippersstraat-10-amsterdam",
  name: "Schippersstraat 10 (Amsterdam)",
  description: "Schippersstraat 10 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 2 raamassen.",
  references: ["https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004491?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
