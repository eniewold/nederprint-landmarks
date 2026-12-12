// Bickersgracht 55 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012176032",
  origin: [121058.14,488724.65],
  groundHeight: 43.581,
  groundSamplePoints: [[-6.831,0.626],[-6.332,6.101],[-7.331,-4.849]],
  groundNapM: 0.591,
  parts: [
  {
    vertices: [
      [4.465,-11.525,-0.55],
      [-6.486,-10.443,-0.55],
      [-4.489,11.456,-0.55],
      [6.492,10.514,-0.55],
      [-6.486,-10.443,4.636],
      [4.465,-11.525,4.578],
      [6.492,10.514,4.556],
      [-4.489,11.456,4.614],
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
    line: [[-4.488,11.453],[-6.486,-10.446]],
    margin: 0.24,
    bays: 7,
    entrance: 3,
    storeys: [[0.53,3.94,0.72]],
    depth: 0.36,
    arch: 0,
    crown: 4.58,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "bickersgracht-55-amsterdam",
  name: "Bickersgracht 55",
  description: "De gevel aan de waterzijde is circa 21,99 m breed met een uitstekende daklijst. Het model heeft 7 vensterassen en 1 bouwlaag aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2021/01/21/TMX7316010203-001973/pano_0000_000200/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
