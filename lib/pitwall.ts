export const pitwall = {
  path: "/pitwall",
  repo: "https://github.com/suv0/pitwall",
  releases: "https://github.com/suv0/pitwall/releases/latest",
  demoVideo: "https://github.com/suv0/pitwall/blob/main/docs/demo.mp4",
  quickStart: "https://github.com/suv0/pitwall#quick-start-demo-one-command",
  setup: "https://github.com/suv0/pitwall#use-it-with-your-own-repo",
} as const;

export const foundedDetailPath = (id: string) =>
  id === "pitwall" ? pitwall.path : undefined;
