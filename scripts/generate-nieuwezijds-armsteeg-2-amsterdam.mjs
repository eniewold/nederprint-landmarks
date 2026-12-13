// Nieuwezijds Armsteeg 2 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012178411",
  origin: [121580.75,487811.07],
  groundHeight: 44.382,
  groundSamplePoints: [[0.079,-4.395],[-0.723,-4.241],[0.882,-4.551],[-0.12,-5.426]],
  groundNapM: 1.392,
  parts: [
  {
    vertices: [
      [1.94,-3.395,-0.55],
      [-1.27,-2.774,-0.55],
      [-1.956,2.946,-0.55],
      [1.139,3.197,-0.55],
      [-1.667,0.535,-0.55],
      [1.456,0.592,-0.55],
      [1.723,-1.604,-0.55],
      [-1.478,-1.037,-0.55],
      [-1.956,2.946,12.995],
      [-1.667,0.535,15.834],
      [-1.667,0.535,16.004],
      [0.258,0.515,16.082],
      [1.139,3.197,13.065],
      [-1.27,-2.774,13.088],
      [1.94,-3.395,13.115],
      [-1.478,-1.037,15.965],
      [1.723,-1.604,16.079],
      [1.456,0.592,16.133],
    ],
    faces: [
      [4,2,3],
      [7,6,1],
      [6,0,1],
      [5,4,3],
      [6,7,5],
      [4,5,7],
      [8,2,4],
      [4,9,8],
      [10,11,9],
      [2,8,3],
      [12,3,8],
      [13,1,0],
      [0,14,13],
      [13,7,1],
      [7,13,15],
      [9,4,7],
      [9,15,10],
      [15,9,7],
      [6,16,14],
      [14,0,6],
      [5,17,16],
      [16,6,5],
      [3,12,5],
      [17,5,12],
      [13,16,15],
      [16,13,14],
      [15,16,11],
      [11,10,15],
      [17,11,16],
      [9,11,8],
      [12,8,11],
      [17,12,11],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-1.27,-2.76],[1.94,-3.38]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,3.32,0.72],[4.51,6.78,0.65],[7.79,10.07,0.65],[11.08,13.35,0.65]],
    depth: 0.41,
    arch: 0,
    crown: 13.99,
    sill: false,
    ledge: 3.84,
  },
];

await canalBuilding(survey, facades, {
  slug: "nieuwezijds-armsteeg-2-amsterdam",
  name: "Nieuwezijds Armsteeg 2 (Amsterdam)",
  description: "Nieuwezijds Armsteeg 2 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004688?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
