export function projectDetailHref(projectId: string, returnTo?: string) {
  const query = returnTo ? `?returnTo=${encodeURIComponent(returnTo)}` : "";
  return `/projects/${projectId}${query}`;
}
