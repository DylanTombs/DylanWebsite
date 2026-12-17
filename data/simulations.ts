export interface Simulation {
  readonly name: string;
  /** Shown before the clip plays, and instead of it when motion is reduced. */
  readonly still: string;
  readonly clip?: string;
}

const clip = (file: string, name: string): Simulation => ({
  name,
  still: `/hero/posters/${file}.jpg`,
  clip: `/hero/${file}.mp4`,
});

/** Nine, to fill the mosaic. The first and last are the large tiles. */
export const simulations: readonly Simulation[] = [
  clip("lorenz", "Lorenz attractor"),
  clip("epicycles", "Fourier epicycles"),
  clip("galaxies", "Galaxy fly-by"),
  clip("pattern", "Slime mould"),
  clip("double-pendulum", "Double pendulums"),
  clip("surface", "Vibrating membrane"),
  clip("particles", "Aizawa attractor"),
  { name: "Julia set", still: "/hero/julia-set.jpg" },
  clip("mandelbrot", "Mandelbrot zoom"),
];
