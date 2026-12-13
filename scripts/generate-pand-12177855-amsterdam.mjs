// Pand 12177855 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { cityBlock } from "./centrumgevels.mjs";

const survey = {
  id: "0363100012177855",
  origin: [121553.82,486933.75],
  groundHeight: 44.337,
  groundSamplePoints: [[-0.573,-2.64],[0.178,-2.803],[-1.323,-2.476],[-0.796,-3.666]],
  groundNapM: 1.347,
  parts: [
  {
    vertices: [
      [-1.729,-0.921,-0.55],
      [-1.229,1.638,-0.55],
      [1.774,0.998,-0.55],
      [1.211,-1.657,-0.55],
      [-1.748,-1.014,-0.55],
      [1.211,-1.657,10.789],
      [1.774,0.998,14.797],
      [-1.729,-0.921,10.877],
      [-1.748,-1.014,10.737],
      [-1.229,1.638,14.726],
    ],
    faces: [
      [0,1,2],
      [0,3,4],
      [3,0,2],
      [2,6,5],
      [5,3,2],
      [8,0,4],
      [0,8,7],
      [8,4,3],
      [3,5,8],
      [1,9,2],
      [6,2,9],
      [7,1,0],
      [1,7,9],
      [7,8,5],
      [5,6,9],
      [9,7,5],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-1.748,-1.014],[1.211,-1.657]],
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
    line: [[1.774,0.998],[-1.229,1.638]],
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
  slug: "pand-12177855-amsterdam",
  name: "Pand 12177855 (Amsterdam)",
  description: "Dit smalle bouwdeel hoort bij de passage. De boognis en de twee bovenlagen volgen de rooilijn van de aangrenzende panddelen. De doorgang is als een diepe nis uitgevoerd. Het model heeft 2 uitgewerkte gevelvlakken.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/","https://www.amsterdam-monumentenstad.nl/database/grachtenboek_objecten.php?id=5385"],
});
