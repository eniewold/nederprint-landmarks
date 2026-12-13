// Pand 12177828 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { cityBlock } from "./centrumgevels.mjs";

const survey = {
  id: "0363100012177828",
  origin: [121562.81,486931.82],
  groundHeight: 44.446,
  groundSamplePoints: [[-0.571,-2.664],[0.19,-2.83],[-1.332,-2.499],[-0.794,-3.69]],
  groundNapM: 1.456,
  parts: [
  {
    vertices: [
      [1.234,-1.686,-0.55],
      [-1.81,-1.025,-0.55],
      [-1.242,1.654,-0.55],
      [1.805,1.005,-0.55],
      [-1.81,-1.025,10.732],
      [1.234,-1.686,10.719],
      [1.805,1.005,14.695],
      [-1.242,1.654,14.69],
    ],
    faces: [
      [3,1,2],
      [1,3,0],
      [5,1,0],
      [1,5,4],
      [3,6,5],
      [5,0,3],
      [4,2,1],
      [2,4,7],
      [2,7,3],
      [6,3,7],
      [5,7,4],
      [7,5,6],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[1.805,1.005],[-1.242,1.654]],
    bays: 1,
    margin: 0.42,
    entrance: 0,
    storeys: [[0.19,4.2,0.67,1,0.8],[5.22,7.96,0.67,1,0],[8.98,11.31,0.67,1,0]],
    depth: 0.48,
    bands: [4.97,11.71],
    sill: true,
    pilasters: 0,
  },
  {
    line: [[-1.81,-1.025],[1.234,-1.686]],
    bays: 1,
    margin: 0.42,
    entrance: 0,
    storeys: [[0.19,4.2,0.67,1,0.8],[5.22,7.96,0.67,1,0],[8.98,11.31,0.67,1,0]],
    depth: 0.48,
    bands: [4.97,11.71],
    sill: true,
    pilasters: 0,
  },
];

// Dit smalle bouwdeel hoort bij de passage. De boognis en de twee bovenlagen volgen de rooilijn van de aangrenzende panddelen. De doorgang is als een diepe nis uitgevoerd.
const roof = [
];

await cityBlock(survey, facades, roof, {
  slug: "pand-12177828-amsterdam",
  name: "Pand 12177828 (Amsterdam)",
  description: "Dit smalle bouwdeel hoort bij de passage. De boognis en de twee bovenlagen volgen de rooilijn van de aangrenzende panddelen. De doorgang is als een diepe nis uitgevoerd. Het model heeft 2 uitgewerkte gevelvlakken.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/","https://www.amsterdam-monumentenstad.nl/database/grachtenboek_objecten.php?id=5385"],
});
