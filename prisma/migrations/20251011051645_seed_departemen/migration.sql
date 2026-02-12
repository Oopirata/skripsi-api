-- This is an empty migration.
INSERT INTO public."Departemen" ("id_departemen", "nama_departemen", "kode_departemen", "createdAt", "updatedAt", "deletedAt")
VALUES (6, 'Informatika', 'fsm_if', '2025-09-04 07:53:10.707', NULL, NULL)
ON CONFLICT ("id_departemen") DO NOTHING;
INSERT INTO public."Departemen" ("id_departemen", "nama_departemen", "kode_departemen", "createdAt", "updatedAt", "deletedAt")
VALUES (5, 'Statistika', 'fsm_statis', '2025-09-04 07:54:41.271', NULL, NULL)
ON CONFLICT ("id_departemen") DO NOTHING;
INSERT INTO public."Departemen" ("id_departemen", "nama_departemen", "kode_departemen", "createdAt", "updatedAt", "deletedAt")
VALUES (4, 'Fisika', 'fsm_fis', '2025-09-04 07:53:10.769', NULL, NULL)
ON CONFLICT ("id_departemen") DO NOTHING;
INSERT INTO public."Departemen" ("id_departemen", "nama_departemen", "kode_departemen", "createdAt", "updatedAt", "deletedAt")
VALUES (3, 'Kimia', 'fsm_kim', '2025-09-04 07:53:10.74', NULL, NULL)
ON CONFLICT ("id_departemen") DO NOTHING;
INSERT INTO public."Departemen" ("id_departemen", "nama_departemen", "kode_departemen", "createdAt", "updatedAt", "deletedAt")
VALUES (1, 'Matematika', 'fsm_math', '2025-09-04 07:53:10.798', NULL, NULL)
ON CONFLICT ("id_departemen") DO NOTHING;
INSERT INTO public."Departemen" ("id_departemen", "nama_departemen", "kode_departemen", "createdAt", "updatedAt", "deletedAt")
VALUES (2, 'Biologi', 'fsm_bio', '2025-09-04 07:53:10.833', NULL, NULL)
ON CONFLICT ("id_departemen") DO NOTHING;
INSERT INTO public."Departemen" ("id_departemen", "nama_departemen", "kode_departemen", "createdAt", "updatedAt", "deletedAt")
VALUES (111, 'Fsm', 'fsm_main', '2025-09-04 08:52:00.955', NULL, NULL)
ON CONFLICT ("id_departemen") DO NOTHING;

-- FIX AUTO INCREMENT EXECUTOR
SELECT setval(
    pg_get_serial_sequence('"Departemen"', 'id_departemen'), 
    (SELECT MAX(id_departemen) FROM "Departemen"),
    true
);