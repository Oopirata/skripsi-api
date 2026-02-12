-- This is an empty migration.



INSERT INTO public."TandaTangan" ("id", "uuid_user", "jabatan", "signature_url", "is_active", "createdAt", "updatedAt", "deletedAt")
VALUES (2, 'a0372c6f-b3ee-42dd-b4c5-2f9403780b02', 'Lektor Kepala', 'TTD_Pak_APW_20250911T031638468Z_20250920T084752404Z.png', true, '2025-09-20 08:47:52.444', '2025-09-20 08:47:52.444', NULL)
ON CONFLICT ("id") DO NOTHING; 
INSERT INTO public."TandaTangan" ("id", "uuid_user", "jabatan", "signature_url", "is_active", "createdAt", "updatedAt", "deletedAt")
VALUES (3, '14951d93-1068-456b-825a-d70d38c86985', 'Wakil Dekan II', 'TTD_Adi_Wibowo_20250920T085004722Z.png', true, '2025-09-20 08:50:04.761', '2025-09-20 08:50:04.761', NULL)
ON CONFLICT ("id") DO NOTHING; 
INSERT INTO public."TandaTangan" ("id", "uuid_user", "jabatan", "signature_url", "is_active", "createdAt", "updatedAt", "deletedAt")
VALUES (5, '019957b7-bd0a-7000-a87a-56028fea4feb', 'Pengajar', 'TTD_Hermin_Pancasakti_Kusumaningrum_20250916T024239401Z_20250920T151752647Z.png', true, '2025-09-20 15:17:52.682', '2025-09-20 15:17:52.682', NULL)
ON CONFLICT ("id") DO NOTHING; 
INSERT INTO public."TandaTangan" ("id", "uuid_user", "jabatan", "signature_url", "is_active", "createdAt", "updatedAt", "deletedAt")
VALUES (6, '01995827-b65c-7000-a5b2-e2ddb7380215', 'Pengajar', 'TTD_Hermin_Pancasakti_Kusumaningrum_20250916T024239401Z_20250921T143510509Z.png', true, '2025-09-21 14:35:10.548', '2025-09-21 14:35:10.548', NULL)
ON CONFLICT ("id") DO NOTHING; 
INSERT INTO public."TandaTangan" ("id", "uuid_user", "jabatan", "signature_url", "is_active", "createdAt", "updatedAt", "deletedAt")
VALUES (9, '01992937-e117-7000-b16c-ae0c37d5a124', 'Lektor Kepala', 'WhatsApp_Image_2025-09-22_at_10.03.11_20250922T031730376Z.jpeg', true, '2025-09-22 03:17:30.419', '2025-09-22 03:17:30.419', NULL)
ON CONFLICT ("id") DO NOTHING; 
INSERT INTO public."TandaTangan" ("id", "uuid_user", "jabatan", "signature_url", "is_active", "createdAt", "updatedAt", "deletedAt")
VALUES (8, 'bd32a585-6862-46fe-ba20-0ba2a67410cc', 'Pengajar', 'TTD_pak_Ade_20250923T063417083Z.png', true, '2025-09-22 03:10:45.415', '2025-09-23 06:34:17.39', NULL)
ON CONFLICT ("id") DO NOTHING; 
INSERT INTO public."TandaTangan" ("id", "uuid_user", "jabatan", "signature_url", "is_active", "createdAt", "updatedAt", "deletedAt")
VALUES (7, 'b532747d-df37-44b2-b1b8-065352854f29', 'Lektor III', 'ttd_indrawaspada_20250923T021113451Z_20250923T063443925Z.jpg', true, '2025-09-22 03:03:51.107', '2025-09-23 06:34:44.159', NULL)
ON CONFLICT ("id") DO NOTHING; 
INSERT INTO public."TandaTangan" ("id", "uuid_user", "jabatan", "signature_url", "is_active", "createdAt", "updatedAt", "deletedAt")
VALUES (4, 'e258ea8c-44e0-4b16-a67a-6cb2f6f140d6', 'ketua prodi If', 'TTD_Pak_Aris_Sugiarto_20250923T063646475Z.png', true, '2025-09-20 08:54:16.902', '2025-09-23 06:36:46.656', NULL)
ON CONFLICT ("id") DO NOTHING; 
INSERT INTO public."TandaTangan" ("id", "uuid_user", "jabatan", "signature_url", "is_active", "createdAt", "updatedAt", "deletedAt")
VALUES (1, '019957e3-4c82-7000-a5d5-4fac4d112d03', 'Pengajar', 'TTD_pak_Ade_20250923T173054067Z.png', true, '2025-09-20 07:14:31.181', '2025-09-23 17:30:54.195', NULL)
ON CONFLICT ("id") DO NOTHING; 


-- FIX AUTO INCREMENT EXECUTOR
SELECT setval(
    pg_get_serial_sequence('"TandaTangan"', 'id'), 
    (SELECT MAX(id) FROM "TandaTangan"),
    true
);