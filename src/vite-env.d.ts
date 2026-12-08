/* eslint-disable */
/// <reference types="vite/client" />

declare module "matter-js" {
  export const Engine: any;
  export const Render: any;
  export const Runner: any;
  export const Bodies: any;
  export const Body: any;
  export const Composite: any;
  export const Constraint: any;
  export const Mouse: any;
  export const MouseConstraint: any;
  export const Events: any;
  export const Sleeping: any;
  const Matter: any;
  export default Matter;
}

declare namespace Matter {
  export type Body = any;
  export type Constraint = any;
  export type Engine = any;
  export type Composite = any;
}

declare module "maplibre-gl" {
  export const setWorkerUrl: any;
  export const Map: any;
  export const Marker: any;
  export const Popup: any;
  export type StyleSpecification = any;
  export type Map = any;
  const maplibregl: any;
  export default maplibregl;
}

interface Window {
  __getVisualEditScript?: () => string;
  __webildEditorInitialized?: boolean;
}
