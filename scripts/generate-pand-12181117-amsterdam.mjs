// Pand 12181117 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Kadaster, 3D Basisvoorziening, 3D Tiles Gebouwen (PDOK), CC BY 4.0, https://creativecommons.org/licenses/by/4.0/. Dakgeometrie bewerkt en gevels gereconstrueerd.
import { rokinBuilding } from "./rokin-zuid.mjs";

const survey = {
  id: "0363100012181117",
  origin: [122370.46,486878.62],
  groundHeight: 45.219,
  groundSamplePoints: [[-1.407,2.191],[-0.197,2.967],[-2.617,1.415],[-1.974,3.075]],
  groundNapM: 2.229,
  source: "PDOK",
  sourceUrl: "https://data.overheid.nl/dataset/83442-3d-basisvoorziening--3d-tiles-gebouwen",
  attribution: "Kadaster, 3D Basisvoorziening, 3D Tiles Gebouwen (PDOK), CC BY 4.0, https://creativecommons.org/licenses/by/4.0/. Dakgeometrie bewerkt en gevels gereconstrueerd.",
  parts: [
  {
    vertices: [
      [1.6969,2.6219,1.957],
      [-3.144,-0.4909,1.9615],
      [-1.792,-2.5851,1.9581],
      [-1.792,-2.5851,-0.55],
      [-3.144,-0.4909,-0.55],
      [1.6969,2.6219,-0.55],
      [3.0384,0.5171,1.9641],
      [3.0384,0.5171,-0.55],
    ],
    faces: [
      [0,1,2],
      [3,4,5],
      [6,0,2],
      [3,5,7],
      [5,4,0],
      [0,4,1],
      [4,3,1],
      [1,3,2],
      [3,7,2],
      [2,7,6],
      [7,5,6],
      [6,5,0],
    ]
  }
  ],
};

const building = rokinBuilding(survey);
await building.save("pand-12181117-amsterdam", "Pand 12181117 (Amsterdam)", "Pand 12181117 in Amsterdam. Bouwvolume met het gemeten dakprofiel.", []);
