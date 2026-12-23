export function normalizePathname(pathname: string | null | undefined): string {
  if (!pathname || pathname === '/') {
    return '/';
  }
  return pathname.endsWith('/') ? pathname : `${pathname}/`;
}

export function isNavLinkActive(
  currentPathname: string | null | undefined,
  linkHref: string,
): boolean {
  const current = normalizePathname(currentPathname);
  const target = normalizePathname(linkHref);

  if (target === '/') {
    return current === '/';
  }

  return current === target || current.startsWith(target);
}
