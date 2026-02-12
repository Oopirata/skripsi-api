-- This is an empty migration.



INSERT INTO public."MasterSurat" ("id", "nama_surat", "schema", "createdAt", "updatedAt", "deletedAt")
VALUES ('AK.008', 'SKL', '{}', '2025-04-06 00:21:44.335', NULL, NULL)
ON CONFLICT ("id") DO NOTHING;
INSERT INTO public."MasterSurat" ("id", "nama_surat", "schema", "createdAt", "updatedAt", "deletedAt")
VALUES ('AK.015', 'Surat Pengantar', '{}', '2025-01-06 09:33:51.965', NULL, NULL)
ON CONFLICT ("id") DO NOTHING;
INSERT INTO public."MasterSurat" ("id", "nama_surat", "schema", "createdAt", "updatedAt", "deletedAt")
VALUES ('ak006', 'Surat Pernyataan Masih Kuliah', '{}', '2025-01-12 12:06:07.146', NULL, NULL)
ON CONFLICT ("id") DO NOTHING;
INSERT INTO public."MasterSurat" ("id", "nama_surat", "schema", "createdAt", "updatedAt", "deletedAt")
VALUES ('ak007', 'Surat Keterangan Mahasiswa', '{}', '2025-01-12 12:06:07.146', NULL, NULL)
ON CONFLICT ("id") DO NOTHING;
INSERT INTO public."MasterSurat" ("id", "nama_surat", "schema", "createdAt", "updatedAt", "deletedAt")
VALUES ('ak15', 'Surat Pengantar', '{}', '2025-01-12 12:06:07.146', NULL, NULL)
ON CONFLICT ("id") DO NOTHING;
INSERT INTO public."MasterSurat" ("id", "nama_surat", "schema", "createdAt", "updatedAt", "deletedAt")
VALUES ('ak8', 'SKL', '{}', '2025-04-06 00:21:44.335', NULL, NULL)
ON CONFLICT ("id") DO NOTHING;
INSERT INTO public."MasterSurat" ("id", "nama_surat", "schema", "createdAt", "updatedAt", "deletedAt")
VALUES ('srb', 'Surat Rekomendasi Beasiswa', '{}', '2025-04-30 11:27:47.217', NULL, NULL)
ON CONFLICT ("id") DO NOTHING;
INSERT INTO public."MasterSurat" ("id", "nama_surat", "schema", "createdAt", "updatedAt", "deletedAt")
VALUES ('sppta', 'Surat Pengantar Perkembangan Tugas Akhir', '{}', '2025-07-28 14:24:27.192', NULL, NULL)
ON CONFLICT ("id") DO NOTHING;