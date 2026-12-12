// Plaatselijke correcties op de gemeten gevel- en dakvlakken aan het Damrak.
// De maten en correctievormen staan per pand in de bijbehorende generator.
import { Manifold } from "./efteling-kit.mjs";

function triples(a) {
  return Array.from({ length: a.length / 3 }, (_, i) => Array.from(a.slice(3 * i, 3 * i + 3)));
}

export function reviseShell({ vertices, triangles }, correct) {
  const shell = Manifold.ofMesh({
    numProp: 3,
    vertProperties: Float32Array.from(vertices.flat()),
    triVerts: Uint32Array.from(triangles.flat()),
  });
  const corrected = correct(shell);
  if (corrected.status() !== "NoError") throw new Error(corrected.status());
  const { vertProperties, triVerts } = corrected.getMesh();
  return { vertices: triples(vertProperties), triangles: triples(triVerts) };
}
