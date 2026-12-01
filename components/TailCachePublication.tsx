import { tailCachePublication } from "@/data/tailcache";

export function TailCachePublication() {
  return <p className="tc-publication">
    <a href={tailCachePublication.preprintUrl}>{tailCachePublication.label}</a> · {tailCachePublication.nextStep}
  </p>;
}
