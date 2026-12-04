import { NextResponse, type NextRequest } from "next/server";

const LOCALES = ["en", "fr"];
const COOKIE = "hc-locale";

function preferred(request: NextRequest): string {
  const saved = request.cookies.get(COOKIE)?.value;
  if (saved && LOCALES.includes(saved)) return saved;
  const header = request.headers.get("accept-language") ?? "";
  // First language in the header that we support; English otherwise.
  for (const part of header.split(",")) {
    const code = part.split(";")[0]?.trim().slice(0, 2).toLowerCase();
    if (code && LOCALES.includes(code)) return code;
  }
  return "en";
}

/** Paths without a locale prefix are redirected to the visitor's language, keeping the rest of the path. */
export function proxy(request: NextRequest) {
  const { pathname, search } = request.nextUrl;
  const first = pathname.split("/")[1];
  if (first && LOCALES.includes(first)) return NextResponse.next();
  const url = request.nextUrl.clone();
  url.pathname = `/${preferred(request)}${pathname === "/" ? "" : pathname}`;
  url.search = search;
  return NextResponse.redirect(url, 307);
}

export const config = {
  matcher: ["/((?!_next|api|cv/|images/|favicon|icon|apple-icon|manifest|robots.txt|sitemap.xml|opengraph-image|.*\\..*).*)"],
};
