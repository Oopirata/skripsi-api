import Elysia from "elysia";
import { jwtPlugin } from "../../../utils/jwt";
import { ClearTest } from "../../../domain/persuratan/controllers/clear-test";
import { createResponse } from "../../../utils/responseHelper";

async function authorize(jwt: any, cookie: any) {
  const token = cookie?.auth?.value;
  if (!token) throw new Error("Missing auth token");

  const decoded = await jwt.verify(token);
  if (!decoded) throw new Error("Invalid token");

  return decoded;
}

async function requireRole(jwt: any, cookie: any, allowedRoles: string[]) {
  try {
    const user = await authorize(jwt, cookie);
    const hasAllowedRole = user.role?.some((r: string) => allowedRoles.includes(r));

    if (!hasAllowedRole) {
      return { error: "Forbidden: Insufficient permissions" };
    }

    return user; // Return decoded user if role OK
  } catch (err) {
    console.error(err);
    return { error: "Unauthorized" };
  }
}

export const clearTestRoutes = new Elysia({ prefix: "/v2" })
  .use(jwtPlugin)
  // You can derive shared helpers (optional)
  .derive(({ jwt, cookie }) => ({
    authorize: () => authorize(jwt, cookie),
    requireRole: (allowedRoles: string[]) => requireRole(jwt, cookie, allowedRoles),
  }))
  .guard({
    beforeHandle: async ({ requireRole, set }) => {
      const result = await requireRole(["superadmin"]);

      if (result?.error) {
        set.status = result.error.startsWith("Forbidden") ? 403 : 401;
        return result;
      }
    },
  })
  .post("/clear-test", async () => {
    await ClearTest.Clear();
    return createResponse(200, "OK");
  });
