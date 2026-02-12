import { Elysia } from 'elysia';
import { jwtPlugin } from '../../../utils/jwt';

export const authMiddleware = new Elysia()
  .use(jwtPlugin)
  .derive(({ jwt, cookie }) => ({
    authorize: async () => {
      const token = cookie.auth.value
      if (!token) {
        throw new Error('Missing auth token')
      }

      try {
        const decoded = await jwt.verify(token)
        if (!decoded) throw new Error('Invalid token')
        return decoded
      } catch (error) {
        throw new Error('Invalid token')
      }
    }
  }))
  .derive(({ authorize }) => ({
    requireRole: async (allowedRoles: string[]) => {
      try {
        const user = await authorize();

        // Check if the user's role is in the allowedRoles array
        if (!allowedRoles.includes(String(user.role))) {
          // set.status = 403; // Set status to Forbidden
          return { error: 'Forbidden: Insufficient permissions' };
        }
      } catch (error) {
        // set.status = 401; // Set status to Unauthorized
        console.log(error)
        return { error: 'Unauthorized' };
      }

    }
  }));