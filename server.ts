import express, { Request, Response } from "express";
import ejs from "ejs";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
import { getStudioData, RouteData, StudioData } from "./src/studioData.js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = fs.existsSync(path.join(__dirname, "views"))
  ? __dirname
  : path.resolve(__dirname, "..");

const viewsDir = path.join(rootDir, "views");
const staticDir = path.join(rootDir, "static");
const publicDir = path.join(rootDir, "public");

const app = express();
app.use(express.static(staticDir));
app.use(express.static(publicDir));
app.get("/preview.png", (_req: Request, res: Response) => {
  res.sendFile(path.join(rootDir, "preview.png"));
});

function resolveTemplateName(routeKey: string, route: RouteData): string {
  if (routeKey === "/") return "index";
  if (typeof route.pageTitle === "string") return "page";
  if (route.listing || route.isMissingProjectsFallback) return "collection";
  return "item";
}

async function renderPage(
  studio: StudioData,
  routeKey: string,
  route: RouteData,
  langSwitchHref: string,
  homeHref: string
): Promise<string> {
  const isFa = studio.site.language === "fa";
  const viewName = resolveTemplateName(routeKey, route);
  const viewPath = path.join(viewsDir, `${viewName}.ejs`);
  const basePath = path.join(viewsDir, "layouts", "base.ejs");

  const body = await ejs.renderFile(viewPath, {
    studio,
    route,
    isFa,
    homeHref,
  });

  return ejs.renderFile(basePath, {
    studio,
    route,
    isFa,
    langSwitchHref,
    homeHref,
    body,
  });
}

function normalizeRouteKey(rawPath: string): string {
  if (!rawPath || rawPath === "/") return "/";
  const trimmed = rawPath.replace(/^\/+|\/+$/g, "");
  return trimmed ? `/${trimmed}/` : "/";
}

app.get("/api/studio", (req: Request, res: Response) => {
  const lang = req.query.lang === "fa" ? "fa" : "en";
  res.json(getStudioData(lang));
});

app.get(["/fa", "/fa/", "/fa/*splat"], async (req: Request, res: Response) => {
  const studio = getStudioData("fa");
  const subPath = req.path.replace(/^\/fa/, "") || "/";
  const routeKey = normalizeRouteKey(subPath);
  const route = studio.routes[routeKey];

  if (!route) {
    return renderNotFound(res, studio, "/", "/fa/");
  }

  const switchTarget = routeKey;
  const html = await renderPage(studio, routeKey, route, switchTarget, "/fa/");
  return res.type("html").send(html);
});

app.get(["/", "/*splat"], async (req: Request, res: Response) => {
  const studio = getStudioData("en");
  const routeKey = normalizeRouteKey(req.path);
  const route = studio.routes[routeKey];

  if (!route) {
    return renderNotFound(res, studio, "/fa/", "/");
  }

  const switchTarget = routeKey === "/" ? "/fa/" : `/fa${routeKey}`;
  const html = await renderPage(studio, routeKey, route, switchTarget, "/");
  return res.type("html").send(html);
});

async function renderNotFound(
  res: Response,
  studio: StudioData,
  langSwitchHref: string,
  homeHref: string
) {
  const isFa = studio.site.language === "fa";
  const fallbackRoute: RouteData = {
    title: isFa ? "صفحه پیدا نشد" : "Not Found",
    pageTitle: isFa ? "صفحه پیدا نشد" : "Page not found",
    hasManualDescription: true,
    manualDescription: isFa
      ? "نشانی درخواستی در دسترس نیست. می‌توانید به صفحهٔ اصلی بازگردید."
      : "The requested route could not be found.",
    blocks: [],
  };
  const html = await renderPage(studio, "/404/", fallbackRoute, langSwitchHref, homeHref);
  return res.status(404).type("html").send(html);
}

const port = Number(process.env.PORT) || 3000;
const host = process.env.HOST || "0.0.0.0";

app.listen(port, host, () => {
  console.log(`AsanStarter server listening on http://${host}:${port}`);
});
