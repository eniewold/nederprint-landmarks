// Sint Jansstraat 5–7 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012180392",
  origin: [121504.84,487374.37],
  groundHeight: 44.661,
  groundSamplePoints: [[-2.356,-4.647],[-1.566,-5.053],[-3.146,-4.242],[-2.836,-5.581]],
  groundNapM: 1.671,
  parts: [
  {
    vertices: [
      [-0.163,-4.27,-0.55],
      [-3.323,-2.647,-0.55],
      [0.147,4.241,-0.55],
      [3.321,2.644,-0.55],
      [0.738,-2.482,-0.55],
      [-2.544,-1.101,-0.55],
      [3.321,2.644,14.843],
      [0.147,4.241,14.781],
      [-2.544,-1.101,12.033],
      [-3.323,-2.647,11.948],
      [-2.544,-1.101,14.867],
      [-0.409,-1.583,14.896],
      [-0.409,-1.583,12.039],
      [0.738,-2.482,12.011],
      [0.738,-2.482,14.925],
      [-0.163,-4.27,11.913],
    ],
    faces: [
      [2,3,4],
      [5,0,1],
      [5,2,4],
      [0,5,4],
      [2,7,3],
      [6,3,7],
      [9,5,1],
      [5,9,8],
      [8,2,5],
      [8,10,7],
      [2,8,7],
      [11,12,13],
      [13,14,11],
      [3,6,13],
      [13,4,3],
      [14,13,6],
      [15,1,0],
      [1,15,9],
      [10,8,12],
      [12,11,10],
      [4,13,15],
      [15,0,4],
      [6,7,11],
      [11,14,6],
      [10,11,7],
      [8,9,12],
      [13,12,15],
      [15,12,9],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-3.32,-2.635],[-0.159,-4.258]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,2.79,0.72],[3.98,5.74,0.65],[6.75,8.5,0.65],[9.51,11.27,0.65]],
    depth: 0.41,
    arch: 0,
    crown: 11.91,
    sill: false,
    ledge: 3.31,
  },
];

await canalBuilding(survey, facades, {
  slug: "sint-jansstraat-57-amsterdam",
  name: "Sint Jansstraat 5–7 (Amsterdam)",
  description: "Sint Jansstraat 5–7 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000005014?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
