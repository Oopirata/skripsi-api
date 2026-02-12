-- This is an empty migration.


INSERT INTO public."Role" ("id", "nama", "createdAt", "updatedAt", "deletedAt")
VALUES (2, 'supervisor akademik', '2025-01-18 03:03:23.183', NULL, NULL)
ON CONFLICT ("id") DO NOTHING;
INSERT INTO public."Role" ("id", "nama", "createdAt", "updatedAt", "deletedAt")
VALUES (3, 'supervisor kemahasiswaan', '2025-01-18 03:03:23.186', NULL, NULL)
ON CONFLICT ("id") DO NOTHING;
INSERT INTO public."Role" ("id", "nama", "createdAt", "updatedAt", "deletedAt")
VALUES (5, 'dekan', '2025-01-18 03:03:23.19', NULL, NULL)
ON CONFLICT ("id") DO NOTHING;
INSERT INTO public."Role" ("id", "nama", "createdAt", "updatedAt", "deletedAt")
VALUES (6, 'wakil dekan 1', '2025-01-18 03:03:23.192', NULL, NULL)
ON CONFLICT ("id") DO NOTHING;
INSERT INTO public."Role" ("id", "nama", "createdAt", "updatedAt", "deletedAt")
VALUES (7, 'wakil dekan 2', '2025-01-18 03:03:23.194', NULL, NULL)
ON CONFLICT ("id") DO NOTHING;
INSERT INTO public."Role" ("id", "nama", "createdAt", "updatedAt", "deletedAt")
VALUES (8, 'manajer tu', '2025-01-10 08:57:37.021', NULL, NULL)
ON CONFLICT ("id") DO NOTHING;
INSERT INTO public."Role" ("id", "nama", "createdAt", "updatedAt", "deletedAt")
VALUES (9, 'petugas akademik', '2025-01-12 04:05:09.892', NULL, NULL)
ON CONFLICT ("id") DO NOTHING;
INSERT INTO public."Role" ("id", "nama", "createdAt", "updatedAt", "deletedAt")
VALUES (10, 'upa', '2025-01-12 04:11:09.508', NULL, NULL)
ON CONFLICT ("id") DO NOTHING;
INSERT INTO public."Role" ("id", "nama", "createdAt", "updatedAt", "deletedAt")
VALUES (1, 'pemohon', '2025-01-18 03:03:22.033', NULL, NULL)
ON CONFLICT ("id") DO NOTHING;
INSERT INTO public."Role" ("id", "nama", "createdAt", "updatedAt", "deletedAt")
VALUES (4, 'petugas tu', '2025-01-18 03:03:23.188', NULL, NULL)
ON CONFLICT ("id") DO NOTHING;
INSERT INTO public."Role" ("id", "nama", "createdAt", "updatedAt", "deletedAt")
VALUES (20, 'prodi', '2025-03-06 03:03:23.188', NULL, NULL)
ON CONFLICT ("id") DO NOTHING;
INSERT INTO public."Role" ("id", "nama", "createdAt", "updatedAt", "deletedAt")
VALUES (21, 'dosen pembimbing', '2025-03-06 03:03:23.189', NULL, NULL)
ON CONFLICT ("id") DO NOTHING;
INSERT INTO public."Role" ("id", "nama", "createdAt", "updatedAt", "deletedAt")
VALUES (22, 'dosen koordinator', '2025-03-06 03:03:23.19', NULL, NULL)
ON CONFLICT ("id") DO NOTHING;
INSERT INTO public."Role" ("id", "nama", "createdAt", "updatedAt", "deletedAt")
VALUES (23, 'ketua prodi', '2025-03-06 03:03:23.19', NULL, NULL)
ON CONFLICT ("id") DO NOTHING;
INSERT INTO public."Role" ("id", "nama", "createdAt", "updatedAt", "deletedAt")
VALUES (24, 'admin departemen', '2025-03-06 03:03:23.19', NULL, NULL)
ON CONFLICT ("id") DO NOTHING;
INSERT INTO public."Role" ("id", "nama", "createdAt", "updatedAt", "deletedAt")
VALUES (25, 'ketua departemen', '2025-03-06 03:03:23.19', NULL, NULL)
ON CONFLICT ("id") DO NOTHING;
INSERT INTO public."Role" ("id", "nama", "createdAt", "updatedAt", "deletedAt")
VALUES (45, 'superadmin', '2025-05-27 21:53:46.259', NULL, NULL)
ON CONFLICT ("id") DO NOTHING;
INSERT INTO public."Role" ("id", "nama", "createdAt", "updatedAt", "deletedAt")
VALUES (26, 'pegawai ukt', '2025-09-09 08:19:34.704', NULL, NULL)
ON CONFLICT ("id") DO NOTHING;
INSERT INTO public."Role" ("id", "nama", "createdAt", "updatedAt", "deletedAt")
VALUES (27, 'supervisor sumberdaya', '2025-09-21 23:29:08.736', NULL, NULL)
ON CONFLICT ("id") DO NOTHING;
INSERT INTO public."Role" ("id", "nama", "createdAt", "updatedAt", "deletedAt")
VALUES (11, 'supervisor sumberdaya', '2025-09-21 23:29:08.736', NULL, NULL)
ON CONFLICT ("id") DO NOTHING;


-- FIX AUTO INCREMENT EXECUTOR
SELECT setval(
    pg_get_serial_sequence('"Role"', 'id'), 
    (SELECT MAX(id) FROM "Role"),
    true
);