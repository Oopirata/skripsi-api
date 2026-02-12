import { Elysia } from 'elysia';
import type { Context } from 'elysia';
import { jwt  } from '@elysiajs/jwt';



export async function authorize(jwt: any, cookie: Context['cookie']) {
  const token = cookie?.auth?.value;
  if (!token) throw new Error("Missing auth token");

  const decoded = await jwt.verify(token);
  if (!decoded) throw new Error("Invalid token");

  return decoded;
}

export async function requireRole(user: any, allowedRoles: string[]) {
  try {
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

export const authPlugin = new Elysia()
  .use(jwt({
    name: 'jwt',
    secret: process.env.JWT_SECRET!,
    exp: '24h'
  }))
  .derive(
    {as: 'scoped'}, 
    ({jwt, cookie}) => {
      return {
        user: authorize(jwt, cookie)
      }
    }
  )
  // .onBeforeHandle(
	// 	{ as: 'global' }, 
	// 	({ user }) => {
	// 		if (user == )
	// 	}
	// )

