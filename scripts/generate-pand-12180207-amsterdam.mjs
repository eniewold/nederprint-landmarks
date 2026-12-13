// Pand 12180207 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { cityBlock } from "./centrumgevels.mjs";

const survey = {
  id: "0363100012180207",
  origin: [121527.59,486939.47],
  groundHeight: 43.71,
  groundSamplePoints: [[1.254,2.376],[1.473,3.403],[0.538,2.529],[0.757,3.556]],
  groundNapM: 0.72,
  parts: [
  {
    vertices: [
      [1.173,-1.522,-0.55],
      [-1.69,-0.912,-0.55],
      [-1.18,1.503,-0.55],
      [1.685,0.892,-0.55],
      [-1.69,-0.912,11.793],
      [1.173,-1.522,11.79],
      [1.685,0.892,15.39],
      [-1.18,1.503,15.395],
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
      [2,7,6],
      [6,3,2],
      [5,7,4],
      [7,5,6],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[1.685,0.892],[-1.18,1.503]],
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
    line: [[-1.69,-0.912],[1.173,-1.522]],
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
  slug: "pand-12180207-amsterdam",
  name: "Pand 12180207 (Amsterdam)",
  description: "Dit smalle bouwdeel hoort bij de passage. De boognis en de twee bovenlagen volgen de rooilijn van de aangrenzende panddelen. De doorgang is als een diepe nis uitgevoerd. Het model heeft 2 uitgewerkte gevelvlakken.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/","https://www.amsterdam-monumentenstad.nl/database/grachtenboek_objecten.php?id=5385"],
});
