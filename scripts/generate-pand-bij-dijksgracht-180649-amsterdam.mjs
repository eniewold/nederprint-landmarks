// Pand bij Dijksgracht (180649) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012180649",
  origin: [123073.05,487567.31],
  groundHeight: 44.39,
  groundSamplePoints: [[1.29,4.97],[5.614,3.872],[-3.035,6.068],[1.548,5.988]],
  groundNapM: 1.4,
  parts: [
  {
    vertices: [
      [-7.689,5.868,-0.55],
      [9.608,1.475,-0.55],
      [7.647,-5.852,-0.55],
      [-9.555,-1.479,-0.55],
      [9.608,1.475,4.885],
      [-7.689,5.868,4.856],
      [7.647,-5.852,4.962],
      [-9.555,-1.479,4.933],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [0,5,1],
      [4,1,5],
      [1,4,2],
      [6,2,4],
      [5,0,3],
      [3,7,5],
      [7,3,2],
      [2,6,7],
      [4,5,6],
      [7,6,5],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[9.606,1.466],[-7.691,5.858]],
    margin: 0.24,
    bays: 6,
    entrance: 3,
    storeys: [[0.53,4.19,0.72]],
    depth: 0.36,
    arch: 0,
    crown: 4.83,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-bij-dijksgracht-180649-amsterdam",
  name: "Pand bij Dijksgracht (180649)",
  description: "De gevel aan de waterzijde is circa 17,85 m breed met een uitstekende daklijst. Het model heeft 6 vensterassen en 1 bouwlaag aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2021/01/26/TMX7316010203-001982/pano_0000_000552/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
