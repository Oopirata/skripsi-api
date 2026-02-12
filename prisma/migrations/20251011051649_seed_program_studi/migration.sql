-- This is an empty migration.

INSERT INTO public."ProgramStudi" ("id_prodi", "nama_prodi", "kode_prodi", "jenjang", "createdAt", "updatedAt", "deletedAt", "id_departemen")
VALUES (3, 'Kimia', '240301', 'S1', '2025-09-04 08:08:35.841', NULL, NULL, 3)
ON CONFLICT ("id_prodi") DO NOTHING;
INSERT INTO public."ProgramStudi" ("id_prodi", "nama_prodi", "kode_prodi", "jenjang", "createdAt", "updatedAt", "deletedAt", "id_departemen")
VALUES (4, 'Fisika', '240401', 'S1', '2025-09-04 08:08:35.873', NULL, NULL, 4)
ON CONFLICT ("id_prodi") DO NOTHING;
INSERT INTO public."ProgramStudi" ("id_prodi", "nama_prodi", "kode_prodi", "jenjang", "createdAt", "updatedAt", "deletedAt", "id_departemen")
VALUES (5, 'Fisika', '240402', 'S2', '2025-09-04 08:08:35.901', NULL, NULL, 4)
ON CONFLICT ("id_prodi") DO NOTHING;
INSERT INTO public."ProgramStudi" ("id_prodi", "nama_prodi", "kode_prodi", "jenjang", "createdAt", "updatedAt", "deletedAt", "id_departemen")
VALUES (6, 'Matematika', '240101', 'S1', '2025-09-04 08:08:35.93', NULL, NULL, 1)
ON CONFLICT ("id_prodi") DO NOTHING;
INSERT INTO public."ProgramStudi" ("id_prodi", "nama_prodi", "kode_prodi", "jenjang", "createdAt", "updatedAt", "deletedAt", "id_departemen")
VALUES (7, 'Matematika', '240102', 'S2', '2025-09-04 08:08:35.958', NULL, NULL, 1)
ON CONFLICT ("id_prodi") DO NOTHING;
INSERT INTO public."ProgramStudi" ("id_prodi", "nama_prodi", "kode_prodi", "jenjang", "createdAt", "updatedAt", "deletedAt", "id_departemen")
VALUES (8, 'Statistika', '240501', 'S1', '2025-09-04 08:08:35.988', NULL, NULL, 5)
ON CONFLICT ("id_prodi") DO NOTHING;
INSERT INTO public."ProgramStudi" ("id_prodi", "nama_prodi", "kode_prodi", "jenjang", "createdAt", "updatedAt", "deletedAt", "id_departemen")
VALUES (9, 'Biologi', '240201', 'S1', '2025-09-04 08:08:36.015', NULL, NULL, 2)
ON CONFLICT ("id_prodi") DO NOTHING;
INSERT INTO public."ProgramStudi" ("id_prodi", "nama_prodi", "kode_prodi", "jenjang", "createdAt", "updatedAt", "deletedAt", "id_departemen")
VALUES (10, 'Bioteknologi', '240202', 'S1', '2025-09-04 08:08:36.044', NULL, NULL, 2)
ON CONFLICT ("id_prodi") DO NOTHING;
INSERT INTO public."ProgramStudi" ("id_prodi", "nama_prodi", "kode_prodi", "jenjang", "createdAt", "updatedAt", "deletedAt", "id_departemen")
VALUES (11, 'Biologi', '240203', 'S2', '2025-09-04 08:08:36.072', NULL, NULL, 2)
ON CONFLICT ("id_prodi") DO NOTHING;
INSERT INTO public."ProgramStudi" ("id_prodi", "nama_prodi", "kode_prodi", "jenjang", "createdAt", "updatedAt", "deletedAt", "id_departemen")
VALUES (1, 'Informatika', '240601', 'S1', '2025-09-04 07:54:34.573', NULL, NULL, 6)
ON CONFLICT ("id_prodi") DO NOTHING;
INSERT INTO public."ProgramStudi" ("id_prodi", "nama_prodi", "kode_prodi", "jenjang", "createdAt", "updatedAt", "deletedAt", "id_departemen")
VALUES (14, 'Fsm', '240111', 'S3', '2025-09-08 14:29:33.627', NULL, NULL, 111)
ON CONFLICT ("id_prodi") DO NOTHING;


-- FIX AUTO INCREMENT EXECUTOR
SELECT setval(
    pg_get_serial_sequence('"ProgramStudi"', 'id_prodi'), 
    (SELECT MAX(id_prodi) FROM "ProgramStudi"),
    true
);