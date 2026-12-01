export const tailCachePublication = {
  preprintUrl: "https://doi.org/10.5281/zenodo.24565888",
  label: "Preprint on Zenodo",
  nextStep: "Journal submission planned",
} as const;

export const tailCacheStatus = `${tailCachePublication.label} · ${tailCachePublication.nextStep}`;
