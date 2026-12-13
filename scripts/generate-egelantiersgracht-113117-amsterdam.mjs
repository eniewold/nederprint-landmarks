// Egelantiersgracht 113–117 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012169970",
  origin: [120492.11,487636.38],
  groundHeight: 43.492,
  groundSamplePoints: [[-3.707,-1.274],[-4.325,0.523],[-3.089,-3.07],[-4.699,-1.615]],
  groundNapM: 0.502,
  parts: [
  {
    vertices: [
      [1.167,4.427,-0.55],
      [3.686,-2.741,-0.55],
      [-1.179,-4.433,-0.55],
      [-0.944,-3.749,-0.55],
      [-3.484,2.81,-0.55],
      [3.498,-2.204,-0.55],
      [-1.109,-3.324,-0.55],
      [-1.206,3.602,-0.55],
      [-1.206,3.602,12.23],
      [-3.484,2.81,9.34],
      [-1.179,-4.433,8.968],
      [3.686,-2.741,9.06],
      [-1.109,-3.324,9.502],
      [3.498,-2.204,9.597],
      [-0.944,-3.749,9.513],
      [-1.109,-3.324,9.943],
      [-0.706,-3.056,10.065],
      [1.167,4.427,9.402],
      [0.242,-0.298,12.263],
    ],
    faces: [
      [3,5,1],
      [1,2,3],
      [7,6,4],
      [5,7,0],
      [6,5,3],
      [7,5,6],
      [4,9,7],
      [8,7,9],
      [10,2,1],
      [1,11,10],
      [9,4,6],
      [6,12,9],
      [5,13,11],
      [11,1,5],
      [10,3,2],
      [3,10,14],
      [12,6,3],
      [12,14,15],
      [14,12,3],
      [15,16,12],
      [7,8,17],
      [17,0,7],
      [0,17,5],
      [13,5,17],
      [17,8,18],
      [18,13,17],
      [11,13,16],
      [14,10,11],
      [16,15,14],
      [18,16,13],
      [16,14,11],
      [9,18,8],
      [16,9,12],
      [9,16,18],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-3.666,2.758],[-1.194,-4.427]],
    margin: 0.44,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,3.42,0.58],[4.5,6.27,0.58],[7.17,8.94,0.58]],
    depth: 0.41,
    arch: 0.35,
    crown: 9.58,
    sill: true,
    ledge: 3.94,
  },
];

await canalBuilding(survey, facades, {
  slug: "egelantiersgracht-113117-amsterdam",
  name: "Egelantiersgracht 113–117 (Amsterdam)",
  description: "Egelantiersgracht 113–117 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 3 raamassen.",
  references: ["https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000002803?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
