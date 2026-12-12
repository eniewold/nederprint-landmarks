// Zeeburgerpad 41–42 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012145195",
  origin: [124268.22,486667.57],
  groundHeight: 43.545,
  groundSamplePoints: [[18.797,5.696],[-18.848,5.444]],
  groundNapM: 0.555,
  parts: [
  {
    vertices: [
      [17.59,-10.948,-0.55],
      [-17.37,-11.292,-0.55],
      [-17.542,11.05,-0.55],
      [17.399,11.242,-0.55],
      [-17.37,-11.292,4.026],
      [17.59,-10.948,3.915],
      [17.399,11.242,3.427],
      [-17.542,11.05,3.535],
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
    line: [[17.399,11.232],[-17.541,11.04]],
    margin: 0.24,
    bays: 12,
    entrance: 6,
    storeys: [[0.53,2.78,0.72]],
    depth: 0.36,
    arch: 0,
    crown: 3.42,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "zeeburgerpad-4142-amsterdam",
  name: "Zeeburgerpad 41–42",
  description: "De gevel aan de waterzijde is circa 34,94 m breed met een uitstekende daklijst. Het model heeft 12 vensterassen en 1 bouwlaag aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2021/01/26/TMX7316010203-001983/pano_0001_000213/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
