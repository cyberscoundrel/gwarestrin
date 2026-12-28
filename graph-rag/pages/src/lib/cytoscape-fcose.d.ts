// Cytoscape's fcose layout ships no types
declare module "cytoscape-fcose" {
  import type { Ext } from "cytoscape";
  const register: Ext;
  export default register;
}
