// Pand bij Dijksgracht (170410) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012170410",
  origin: [123054.71,487554.21],
  groundHeight: 44.664,
  groundSamplePoints: [[1.724,6.624],[0.64,6.902],[2.808,6.346],[1.985,7.641]],
  groundNapM: 1.674,
  courts: 0,
  parts: [
  {
    vertices: [
      [3.559,4.77,-0.55],
      [0.788,-5.876,-0.55],
      [-3.555,-4.741,-0.55],
      [-0.777,5.882,-0.55],
      [0.788,-5.876,2.655],
      [3.559,4.77,2.636],
      [-0.777,5.882,2.528],
      [-3.555,-4.741,2.547],
    ],
    faces: [
      [3,1,2],
      [1,3,0],
      [0,5,1],
      [4,1,5],
      [3,6,0],
      [5,0,6],
      [7,2,1],
      [1,4,7],
      [6,3,2],
      [2,7,6],
      [4,5,6],
      [6,7,4],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[3.557,4.761],[-0.779,5.872]],
    margin: 0.24,
    bays: 2,
    entrance: 0,
    storeys: [[0.53,1.87,0.72]],
    depth: 0.36,
    arch: 0.35,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-bij-dijksgracht-170410-amsterdam",
  name: "Pand bij Dijksgracht (170410)",
  description: "De gevel aan de waterzijde is circa 4,48 m breed. Het model heeft 2 vensterassen en 1 bouwlaag aan deze zijde.",
  references: ["https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
