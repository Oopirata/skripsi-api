import { Elysia } from "elysia";
import { Type } from "@sinclair/typebox";
import { jwtPlugin } from "../../../utils/jwt";
import { validateUser } from "../../../domain/auth/controllers/auth";
import { createResponse, handleError } from "../../../utils/responseHelper";
import db from "../../database/db";
import { HakAkses, User } from "@prisma/client";
import { randomUUIDv7 } from "bun";
import { console } from "node:inspector";
import { ERole } from "../../../utils/enumRole";

export const authRoutes = new Elysia()
  .use(jwtPlugin)
  .derive(({ jwt }) => ({
    signToken: async (payload: any) => await jwt.sign(payload),
    verifyToken: async (token: string) => await jwt.verify(token),
  }))
  .get("/currentUser", async (context) => {
    const userCookie = context.cookie.auth.value;

    if (!userCookie) {
      return createResponse(403, "Missing auth token");
    }
    const tokenPayload = await context.verifyToken(userCookie);
    if (!tokenPayload) {
      return createResponse(401, "Invalid auth token");
    }

    const { uuid, email, exp } = tokenPayload;
    const user = await db.user.findUnique({
      include: {
        HakAkses: {
          include: {
            roleRef: {},
          },
        },
      },
      where: {
        uuid: typeof uuid === "string" ? uuid : String(uuid),
      },
    });

    const hakAkses = user?.HakAkses.map((item) => item.roleRef?.nama || null);

    if (user) {
      const userResult = {
        name: user.name,
        avatar: process.env.AVATAR_DEFAULT,
        userid: user.uuid,
        email: user.email,
        access: hakAkses,
        country: "Indonesia",
      };
      return createResponse(201, "User get successfully", userResult);
    }
  })
  .get(
    "/sso/callback",
    async ({ headers, signToken, cookie: { auth }, set }) => {
      try {
        const authHeader = headers.authorization;

      if (!authHeader) {
        return createResponse(401, 'Authorization header missing');
      }

      // Validate with SSO service
      const ssoResponse = await fetch(`${process.env.SSO_URL}/users/validate`, {
        headers: {
          'Authorization': authHeader,
          'Content-Type': 'application/json'
        }
      });

      const response = await ssoResponse.json();
      console.log('Priority ssoResponse =>>', response);

      if (ssoResponse.status === 200) {
        const username = response.data.user.username;

        // Find user in database
        let user = await db.user.findUnique({
          include: {
            HakAkses: {
              include: {
                roleRef: {}
              }
            }
          },
          where: {
            email: username // Assuming username from SSO is email
          }
        });

        console.log('user local =>', user);

        // daftarkan user ke aplikasi jika mahasiswa
        try {
           if (!user && response.data.user.role === 'mahasiswa') {
          const bcryptHash = await Bun.password.hash(process.env.DEFAULT_PASSWORD || "rumitpassword123");
          const dataUser = {
            uuid: randomUUIDv7(),
            name: response.data.user.name,
            email: response.data.user.username,
            password: bcryptHash,
            createdAt: new Date(),
            updatedAt: new Date()
          }
          const user = await db.user.create({data: dataUser})

          console.log('user created =>', user);

          const dataMahasiswa = {
            uuid: user.uuid,
            nim: "24060123456789",
            jenjang: null,
            tahunMasuk: null,
            alamat: null,
            no_hp: null,
            id_prodi: null,
            id_departemen: null
          }
          const statusCreateMahasiwa = await db.mahasiswa.create({data: dataMahasiswa})
          console.log('statusCreateMahasiwa =>', statusCreateMahasiwa);

          const data = {
            uuid: user.uuid,
            role: ERole.PEMOHON,
            createdAt: new Date(),
          } as HakAkses;
          await db.hakAkses.create({ data: data });

          console.log('statusCreateHakAkses =>', data);
        }
        // dosen
        else if( !user && response.data.user.role === 'dosen'){
          console.log(response.data.user.role);
          console.log('create user dosen');
          const bcryptHash = await Bun.password.hash(process.env.DEFAULT_PASSWORD || "rumitpassword123");
          const dataUser = {
            uuid: randomUUIDv7(),
            name: response.data.user.name,
            email: response.data.user.username,
            password: bcryptHash,
            createdAt: new Date(),
            updatedAt: new Date()
          }
          const user = await db.user.create({data: dataUser})

          console.log('user created =>', user);

          // tabel user
          const dataMaPegawai = {
            uuid: user.uuid,
            nip: "24060123456789",
            id_departemen: null,
            id_prodi: null,
            no_hp:null,
            jabatan :"",
          }
          
          const statusCreateDosen = await db.pegawai.create({data: dataMaPegawai})
          console.log('statusCreateDosen =>', statusCreateDosen);
          
          // tabel hak akses
          const data = {
            uuid: user.uuid,
            role: ERole.DOSEN_PEMBIMBING,
            createdAt: new Date(),
          } as HakAkses;
          await db.hakAkses.create({ data: data });

          console.log('statusCreateHakAkses =>', data);
        }

        } catch (error) {
          console.log('error create user mahasiswa =>', error);
        }
       

        // Validate with SSO service
        const ssoResponse = await fetch(
          `${process.env.SSO_URL}/users/validate`,
          {
            headers: {
              Authorization: authHeader,
              "Content-Type": "application/json",
            },
          }
        );

        const response = await ssoResponse.json();

        if (ssoResponse.status === 200) {
          const username = response.data.user.username;

          // Find user in database
          let user = await db.user.findUnique({
            include: {
              HakAkses: {
                include: {
                  roleRef: {},
                },
              },
            },
            where: {
              email: username, // Assuming username from SSO is email
            },
          });

          // daftarkan user ke aplikasi jika mahasiswa
          if (!user && response.data.user.role === "mahasiswa") {
            const bcryptHash = await Bun.password.hash(
              process.env.DEFAULT_PASSWORD || "rumitpassword123"
            );
            const dataUser = {
              uuid: randomUUIDv7(),
              name: response.data.user.name,
              email: response.data.user.username,
              password: bcryptHash,
              createdAt: new Date(),
              updatedAt: new Date(),
            };
            const user = await db.user.create({ data: dataUser });

            const dataMahasiswa = {
              uuid: user.uuid,
              nim: null,
              jenjang: null,
              tahunMasuk: null,
              alamat: null,
              noHp: null,
              id_prodi: null,
              id_departemen: null,
            };
            await db.mahasiswa.create({ data: dataMahasiswa });

            const data = {
              uuid: user.uuid,
              role: ERole.PEMOHON,
              createdAt: new Date(),
            } as HakAkses;
            await db.hakAkses.create({ data: data });
          }

          user = await db.user.findUnique({
            include: {
              HakAkses: {
                include: {
                  roleRef: {},
                },
              },
            },
            where: {
              email: username, // Assuming username from SSO is email
            },
          });

          if (!user) {
            return createResponse(404, "User not found");
          }

          // Get user roles/access
          const hakAkses = user.HakAkses.map(
            (item) => item.roleRef?.nama || null
          );

          // Create JWT token
          const token = await signToken({
            uuid: user.uuid,
            email: user.email,
            role: hakAkses,
          });
          // Set authentication cookie
          auth.set({
            sameSite: "none",
            secure: true,
            value: token,
            httpOnly: true,
            maxAge: 7 * 86400,
            path: "/",
          });

          // Return successful response with token and callback URL
          return {
            status: true,
            data: response.data,
            token: token,
            callback_url: `?token=${token}`,
          };
        } else {
          return createResponse(
            ssoResponse.status || 500,
            "Failed to fetch data from SSO service",
            {
              error_details: response,
            }
          );
        }
      } 
    }
      catch (error: any) {
        return handleError(error, set);
      }
    }
  )
  .get(
    "/auth/callback",
    async ({ verifyToken, query, cookie: { auth }, set }) => {
      try {
        const { token } = query;
        if (!token) {
          return createResponse(400, "Missing token");
        }

        // Verify token before setting cookie
        const verified = await verifyToken(token);
        if (!verified) {
          return createResponse(401, "Invalid token");
        }

        // Set secure HTTP-only cookie
        auth.set({
          value: token,
          httpOnly: true,
          sameSite: "none",
          secure: true,
          path: "/",
          maxAge: 7 * 86400,
        });

        return createResponse(200, "Authentication successful");
      } catch (error) {
        return createResponse(500, "Authentication failed");
      }
    }
  )
  .post("/login", async ({ body, signToken, cookie: { auth }, set }) => {
    const { username, password } = body as {
      username: string;
      password: string;
    };
    try {
      // Validate user credentials against your DB
      const user = await validateUser(username);

      const hashPassword = await Bun.password.verify(password, user.password);
      console.log("hashPassword", hashPassword, user.password, password);

      if (!hashPassword) {
        throw new Error("Invalid username or password");
      }

      if (!user) {
        throw new Error("Invalid username or password");
      }

      const userData = await db.user.findUnique({
        include: {
          HakAkses: {
            include: {
              roleRef: {},
            },
          },
        },
        where: {
          uuid: user.uuid,
        },
      });

      const hakAkses = userData?.HakAkses.map(
        (item) => item.roleRef?.nama || null
      );

      const token = await signToken({
        uuid: user.uuid,
        email: user.email,
        role: hakAkses,
      });

      auth.set({
        sameSite: "lax",
        secure: false,
        value: token,
        httpOnly: true,
        maxAge: 7 * 86400,
        path: "/",
      });

      return createResponse(201, "Login successfully", token);
    } catch (error: any) {
      return createResponse(401, error.message, null, set);
    }
  })
  .post("/logout", async ({ cookie: { auth }, set }) => {
    try {
      // Clear the auth cookie by setting it to empty and expired
      auth.set({
        sameSite: "none",
        secure: true,
        value: "",
        httpOnly: true,
        maxAge: 0,
        expires: new Date(0),
        path: "/",
      });
      return createResponse(200, "Logout successful", null);
    } catch (error: any) {
      return handleError(error, set);
    }
  })
  .get('/auth/callback', async ({ verifyToken,query, cookie: { auth }, set }) => {
    try {
      const { token } = query;
      if (!token) {
        return createResponse(400, 'Missing token');
      }
  
      // Verify token before setting cookie
      const verified = await verifyToken(token);
      if (!verified) {
        return createResponse(401, 'Invalid token');
      }
  
      // Set secure HTTP-only cookie
      auth.set({
        value: token,
        httpOnly: true,
        sameSite: 'none',
        secure: true,
        path: '/',
        maxAge: 7 * 86400
      });
  
      return createResponse(200, 'Authentication successful');
    } catch (error) {
      return createResponse(500, 'Authentication failed');
    }
  });
