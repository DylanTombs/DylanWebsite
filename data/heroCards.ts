export interface HeroCard {
  readonly name: string;
  readonly href: string;
  readonly still: string;
  /** A silent looping mp4. */
  readonly clip?: string;
  /** Centre of the card, measured from the middle of the collage. */
  readonly at: readonly [x: number, y: number];
  readonly size: readonly [width: number, height: number];
  /** CSS object-position, for pictures that aren't centred. */
  readonly focus?: string;
  /** For pictures whose background is grey rather than black. */
  readonly deepen?: boolean;
}

const simulation = (
  file: string,
  name: string,
  at: HeroCard["at"],
  size: HeroCard["size"],
): HeroCard => ({
  name,
  at,
  size,
  href: "#simulations",
  still: `/hero/posters/${file}.jpg`,
  clip: `/hero/${file}.mp4`,
});

/**
 * A tilted oval of cards packed edge to edge. Positions and sizes are
 * percentages of the collage's width. Later cards sit on top of earlier ones.
 */
export const heroCards: readonly HeroCard[] = [
  simulation("mandelbrot", "Mandelbrot zoom", [-27.2, -16.5], [11.4, 14.5]),
  {
    name: "DeepLearnHS",
    href: "#deeplearnhs",
    still: "/hero/deeplearnhs.jpg",
    at: [-10.7, -13.4],
    size: [21.6, 14.1],
  },
  simulation("epicycles", "Fourier epicycles", [7.4, -9.1], [10.6, 13]),
  simulation("surface", "Vibrating membrane", [19.7, -4.2], [14.1, 9.7]),
  simulation("pattern", "Slime mould", [-36.3, -11.3], [17.4, 13]),
  {
    name: "IBM",
    href: "#work-experience",
    still: "/hero/ibm.jpg",
    at: [33.3, 2.2],
    size: [15.4, 13.2],
    // Lifts the logo clear of the card in front.
    focus: "50% 100%",
  },
  simulation("galaxies", "Galaxy fly-by", [-30.9, -5], [14.5, 18.7]),
  {
    name: "Julia set",
    href: "#simulations",
    still: "/hero/julia-set.jpg",
    at: [-17.6, 2.9],
    size: [16.1, 19.8],
  },
  {
    name: "Self-maintaining MCP",
    href: "#self-mcp",
    still: "/hero/self-mcp.jpg",
    at: [0.6, 9.9],
    size: [20.2, 13.6],
    focus: "50% 5%",
    deepen: true,
  },
  simulation("particles", "Aizawa attractor", [18.6, 14], [13.6, 19.6]),
  simulation("lorenz", "Lorenz attractor", [35.2, 14.6], [19.6, 18.3]),
];
