-- This is an empty migration.



INSERT INTO public."Pegawai" ("nip", "uuid", "createdAt", "updatedAt", "deletedAt", "jabatan", "id_departemen", "id_prodi", "no_hp")
VALUES ('197106271998022001', '01992939-85f2-7000-bc22-372dc91cc0b5', '2025-09-08 12:07:39.775', '2025-09-08 12:07:39.777', NULL, 'Lektor', 1, 7, '')
ON CONFLICT ("nip") DO NOTHING;
INSERT INTO public."Pegawai" ("nip", "uuid", "createdAt", "updatedAt", "deletedAt", "jabatan", "id_departemen", "id_prodi", "no_hp")
VALUES ('197311211997021001', '01992942-2724-7000-ba08-bf241653d5b5', '2025-09-08 12:17:05.35', '2025-09-08 12:17:05.353', NULL, 'Guru Besar', 3, 3, '')
ON CONFLICT ("nip") DO NOTHING;
INSERT INTO public."Pegawai" ("nip", "uuid", "createdAt", "updatedAt", "deletedAt", "jabatan", "id_departemen", "id_prodi", "no_hp")
VALUES ('197106231998021001', '01992944-39d3-7000-b751-49fd3c78b8f0', '2025-09-08 12:19:21.178', '2025-09-08 12:19:21.18', NULL, 'Lektor', 3, 14, '')
ON CONFLICT ("nip") DO NOTHING;
INSERT INTO public."Pegawai" ("nip", "uuid", "createdAt", "updatedAt", "deletedAt", "jabatan", "id_departemen", "id_prodi", "no_hp")
VALUES ('196612261994031008', '01992948-2ada-7000-85ff-417901e818b4', '2025-09-08 12:23:39.5', '2025-09-08 12:23:39.502', NULL, 'Lektor Kepala', 2, 9, '')
ON CONFLICT ("nip") DO NOTHING;
INSERT INTO public."Pegawai" ("nip", "uuid", "createdAt", "updatedAt", "deletedAt", "jabatan", "id_departemen", "id_prodi", "no_hp")
VALUES ('196802191991032001', '01992949-3f24-7000-8a6c-d4b9cda16fd8', '2025-09-08 12:24:50.218', '2025-09-08 12:24:50.22', NULL, 'Lektor Kepala', 2, 11, '')
ON CONFLICT ("nip") DO NOTHING;
INSERT INTO public."Pegawai" ("nip", "uuid", "createdAt", "updatedAt", "deletedAt", "jabatan", "id_departemen", "id_prodi", "no_hp")
VALUES ('198203092006041002', '14951d93-1068-456b-825a-d70d38c86985', '2025-01-13 18:17:46.813', '2025-09-12 03:06:56.641', NULL, 'Wakil Dekan II', 6, 1, '081212154545')
ON CONFLICT ("nip") DO NOTHING;
INSERT INTO public."Pegawai" ("nip", "uuid", "createdAt", "updatedAt", "deletedAt", "jabatan", "id_departemen", "id_prodi", "no_hp")
VALUES ('197308291998022001', '2b864274-497a-4ae1-b096-8ed671c33aa2', '2025-04-17 18:17:46.849', '2025-09-13 07:19:05.842', NULL, 'Lektor', 6, 1, '0813468888789')
ON CONFLICT ("nip") DO NOTHING;
INSERT INTO public."Pegawai" ("nip", "uuid", "createdAt", "updatedAt", "deletedAt", "jabatan", "id_departemen", "id_prodi", "no_hp")
VALUES ('197404011999031002', 'a0372c6f-b3ee-42dd-b4c5-2f9403780b02', '2025-04-17 18:17:46.845', '2025-09-12 14:20:05.724', NULL, 'Lektor Kepala', 6, 1, '08978200600')
ON CONFLICT ("nip") DO NOTHING;
INSERT INTO public."Pegawai" ("nip", "uuid", "createdAt", "updatedAt", "deletedAt", "jabatan", "id_departemen", "id_prodi", "no_hp")
VALUES ('197108111997021004', 'e258ea8c-44e0-4b16-a67a-6cb2f6f140d6', '2025-03-10 13:30:02.469', '2025-09-12 14:19:14.771', NULL, 'ketua prodi If', 6, 1, '08978200600')
ON CONFLICT ("nip") DO NOTHING;
INSERT INTO public."Pegawai" ("nip", "uuid", "createdAt", "updatedAt", "deletedAt", "jabatan", "id_departemen", "id_prodi", "no_hp")
VALUES ('197509091999031001', 'd34ccc53-c071-4028-9371-9cf5020308a6', '2025-04-17 18:17:46.847', NULL, NULL, 'Pengelola Informasi Akademik', 111, NULL, '')
ON CONFLICT ("nip") DO NOTHING;
INSERT INTO public."Pegawai" ("nip", "uuid", "createdAt", "updatedAt", "deletedAt", "jabatan", "id_departemen", "id_prodi", "no_hp")
VALUES ('197104181999031001', '1d8c62d0-0879-4421-a57c-0e5208f1fe91', '2025-04-17 18:17:46.848', NULL, NULL, 'Pengelola Informasi Akademik', 111, NULL, '')
ON CONFLICT ("nip") DO NOTHING;
INSERT INTO public."Pegawai" ("nip", "uuid", "createdAt", "updatedAt", "deletedAt", "jabatan", "id_departemen", "id_prodi", "no_hp")
VALUES ('196907241992032001', '9aeae738-bf56-48a8-968c-9fc395b9ca97', '2025-04-17 18:17:46.849', NULL, NULL, 'Pengelola Informasi Akademik', 111, NULL, '')
ON CONFLICT ("nip") DO NOTHING;
INSERT INTO public."Pegawai" ("nip", "uuid", "createdAt", "updatedAt", "deletedAt", "jabatan", "id_departemen", "id_prodi", "no_hp")
VALUES ('197111141995122001', '89eb018d-25b1-441a-a482-6c59eee56b3c', '2025-04-17 18:17:46.85', NULL, NULL, 'Pustakawan Ahli Muda', 111, NULL, '')
ON CONFLICT ("nip") DO NOTHING;
INSERT INTO public."Pegawai" ("nip", "uuid", "createdAt", "updatedAt", "deletedAt", "jabatan", "id_departemen", "id_prodi", "no_hp")
VALUES ('H.7.198902252022102001', 'f8ff156f-4ca5-4382-8dc3-92657d86cdc1', '2025-04-17 18:17:46.851', NULL, NULL, 'Pengadministrasi Perpustakaan', 111, NULL, '')
ON CONFLICT ("nip") DO NOTHING;
INSERT INTO public."Pegawai" ("nip", "uuid", "createdAt", "updatedAt", "deletedAt", "jabatan", "id_departemen", "id_prodi", "no_hp")
VALUES ('H.7.199208122021101001', '1cfcf35f-1150-4538-94e7-1b96e1277bcf', '2025-04-17 18:17:46.852', NULL, NULL, 'Pramu Bakti', 111, NULL, '')
ON CONFLICT ("nip") DO NOTHING;
INSERT INTO public."Pegawai" ("nip", "uuid", "createdAt", "updatedAt", "deletedAt", "jabatan", "id_departemen", "id_prodi", "no_hp")
VALUES ('H.7.198712202021102001', 'a99d6247-350a-4be4-9514-a17f83d85c3a', '2025-04-17 18:17:46.853', NULL, NULL, 'Pengadministrasi Akademik', 111, NULL, '')
ON CONFLICT ("nip") DO NOTHING;
INSERT INTO public."Pegawai" ("nip", "uuid", "createdAt", "updatedAt", "deletedAt", "jabatan", "id_departemen", "id_prodi", "no_hp")
VALUES ('197002081994032001', '0199294b-731b-7000-9e7d-d0aef7f8a528', '2025-09-08 12:27:14.597', '2025-09-12 14:53:22.663', NULL, 'Guru Besar', 2, 10, '08978200600')
ON CONFLICT ("nip") DO NOTHING;
INSERT INTO public."Pegawai" ("nip", "uuid", "createdAt", "updatedAt", "deletedAt", "jabatan", "id_departemen", "id_prodi", "no_hp")
VALUES ('198104202005012001', '32a3243c-e657-4d5b-98f6-ee673221bd77', '2025-04-17 18:17:46.846', NULL, NULL, 'Lektor Kepala', 6, 1, '')
ON CONFLICT ("nip") DO NOTHING;
INSERT INTO public."Pegawai" ("nip", "uuid", "createdAt", "updatedAt", "deletedAt", "jabatan", "id_departemen", "id_prodi", "no_hp")
VALUES ('197410142000121001', '01992937-e117-7000-b16c-ae0c37d5a124', '2025-09-08 12:05:52.136', '2025-09-13 09:14:14.16', NULL, 'Lektor Kepala', 1, 6, '08978200600')
ON CONFLICT ("nip") DO NOTHING;
INSERT INTO public."Pegawai" ("nip", "uuid", "createdAt", "updatedAt", "deletedAt", "jabatan", "id_departemen", "id_prodi", "no_hp")
VALUES ('197601102009122002', 'afd6824e-0325-47a3-90f7-2c5a0592f7db', '2025-04-17 18:17:46.851', NULL, NULL, 'Lektor', 6, 1, '')
ON CONFLICT ("nip") DO NOTHING;
INSERT INTO public."Pegawai" ("nip", "uuid", "createdAt", "updatedAt", "deletedAt", "jabatan", "id_departemen", "id_prodi", "no_hp")
VALUES ('197905242009121003', '59aaed25-8036-4e12-8c6f-e3d19a33fce9', '2025-04-17 18:17:46.852', NULL, NULL, 'Lektor', 6, 1, '')
ON CONFLICT ("nip") DO NOTHING;
INSERT INTO public."Pegawai" ("nip", "uuid", "createdAt", "updatedAt", "deletedAt", "jabatan", "id_departemen", "id_prodi", "no_hp")
VALUES ('197007051997021001', 'cdef7858-0754-446a-9780-77ef74052fa5', '2025-04-17 18:17:46.853', NULL, NULL, 'Lektor', 6, 1, '')
ON CONFLICT ("nip") DO NOTHING;
INSERT INTO public."Pegawai" ("nip", "uuid", "createdAt", "updatedAt", "deletedAt", "jabatan", "id_departemen", "id_prodi", "no_hp")
VALUES ('197907202003121002', '39c7fe08-1470-4a68-a74f-ba89652280e5', '2025-04-17 18:17:46.854', NULL, NULL, 'Lektor', 6, 1, '')
ON CONFLICT ("nip") DO NOTHING;
INSERT INTO public."Pegawai" ("nip", "uuid", "createdAt", "updatedAt", "deletedAt", "jabatan", "id_departemen", "id_prodi", "no_hp")
VALUES ('197805022005012002', '679562b2-a2e1-49c8-9b7c-d2bf7a8d0864', '2025-04-17 18:17:46.855', NULL, NULL, 'Lektor', 6, 1, '')
ON CONFLICT ("nip") DO NOTHING;
INSERT INTO public."Pegawai" ("nip", "uuid", "createdAt", "updatedAt", "deletedAt", "jabatan", "id_departemen", "id_prodi", "no_hp")
VALUES ('198010212005011003', '2074817d-70b5-4f14-8672-75e94c773cbf', '2025-04-17 18:17:46.856', NULL, NULL, 'Lektor', 6, 1, '')
ON CONFLICT ("nip") DO NOTHING;
INSERT INTO public."Pegawai" ("nip", "uuid", "createdAt", "updatedAt", "deletedAt", "jabatan", "id_departemen", "id_prodi", "no_hp")
VALUES ('197805162003121001', '6ebc44e0-1b8f-4116-b410-163212ec1d0b', '2025-04-17 18:17:46.857', NULL, NULL, 'Lektor', 6, 1, '')
ON CONFLICT ("nip") DO NOTHING;
INSERT INTO public."Pegawai" ("nip", "uuid", "createdAt", "updatedAt", "deletedAt", "jabatan", "id_departemen", "id_prodi", "no_hp")
VALUES ('198302032006041002', 'd99e274f-4c12-4623-b874-274b6c7e2a25', '2025-04-17 18:17:46.858', NULL, NULL, 'Lektor', 6, 1, '')
ON CONFLICT ("nip") DO NOTHING;
INSERT INTO public."Pegawai" ("nip", "uuid", "createdAt", "updatedAt", "deletedAt", "jabatan", "id_departemen", "id_prodi", "no_hp")
VALUES ('198803222020121010', 'ddb4a30d-13e7-445e-ac06-e99ff54327a9', '2025-04-17 18:17:46.859', NULL, NULL, 'Lektor', 6, 1, '')
ON CONFLICT ("nip") DO NOTHING;
INSERT INTO public."Pegawai" ("nip", "uuid", "createdAt", "updatedAt", "deletedAt", "jabatan", "id_departemen", "id_prodi", "no_hp")
VALUES ('198106202015041002', '19749103-88c0-44b5-b4be-59c3c99692ed', '2025-04-17 18:17:46.86', NULL, NULL, 'Lektor', 6, 1, '')
ON CONFLICT ("nip") DO NOTHING;
INSERT INTO public."Pegawai" ("nip", "uuid", "createdAt", "updatedAt", "deletedAt", "jabatan", "id_departemen", "id_prodi", "no_hp")
VALUES ('198009142006041002', '084bf051-8d35-4577-bbe5-3c2fa115fe89', '2025-04-17 18:17:46.861', NULL, NULL, 'Asisten Ahli', 6, 1, '')
ON CONFLICT ("nip") DO NOTHING;
INSERT INTO public."Pegawai" ("nip", "uuid", "createdAt", "updatedAt", "deletedAt", "jabatan", "id_departemen", "id_prodi", "no_hp")
VALUES ('198903032015042002', 'cef3a504-039c-4f2f-a560-7f4bffd30e08', '2025-04-17 18:17:46.862', NULL, NULL, 'Asisten Ahli', 6, 1, '')
ON CONFLICT ("nip") DO NOTHING;
INSERT INTO public."Pegawai" ("nip", "uuid", "createdAt", "updatedAt", "deletedAt", "jabatan", "id_departemen", "id_prodi", "no_hp")
VALUES ('198511252018032001', '8c75e9dd-8960-46c3-891b-381b91cc3c2b', '2025-04-17 18:17:46.863', NULL, NULL, 'Asisten Ahli', 6, 1, '')
ON CONFLICT ("nip") DO NOTHING;
INSERT INTO public."Pegawai" ("nip", "uuid", "createdAt", "updatedAt", "deletedAt", "jabatan", "id_departemen", "id_prodi", "no_hp")
VALUES ('198012272015041002', 'cd2dca6a-746c-44d1-892c-91c50e767cd6', '2025-04-17 18:17:46.864', NULL, NULL, 'Asisten Ahli', 6, 1, '')
ON CONFLICT ("nip") DO NOTHING;
INSERT INTO public."Pegawai" ("nip", "uuid", "createdAt", "updatedAt", "deletedAt", "jabatan", "id_departemen", "id_prodi", "no_hp")
VALUES ('198404112019031009', 'a5b2d1bf-6bc7-4896-b58e-1423c6a620f6', '2025-04-17 18:17:46.865', NULL, NULL, 'Pengajar', 6, 1, '')
ON CONFLICT ("nip") DO NOTHING;
INSERT INTO public."Pegawai" ("nip", "uuid", "createdAt", "updatedAt", "deletedAt", "jabatan", "id_departemen", "id_prodi", "no_hp")
VALUES ('H.7.198806142022102001', 'eaf79651-6f58-4423-a974-3b2d2eb9cc9f', '2025-04-17 18:17:46.866', NULL, NULL, 'Pengajar', 6, 1, '')
ON CONFLICT ("nip") DO NOTHING;
INSERT INTO public."Pegawai" ("nip", "uuid", "createdAt", "updatedAt", "deletedAt", "jabatan", "id_departemen", "id_prodi", "no_hp")
VALUES ('H.7.199204252023072001', '7cdebdb4-f389-47c3-893b-b2ff54016722', '2025-04-17 18:17:46.867', NULL, NULL, 'Pengajar', 6, 1, '')
ON CONFLICT ("nip") DO NOTHING;
INSERT INTO public."Pegawai" ("nip", "uuid", "createdAt", "updatedAt", "deletedAt", "jabatan", "id_departemen", "id_prodi", "no_hp")
VALUES ('H.7.199602212023072001', '4cf6bb7d-be9b-4ec8-a521-bc36e3c9fafe', '2025-04-17 18:17:46.868', NULL, NULL, 'Pengajar', 6, 1, '')
ON CONFLICT ("nip") DO NOTHING;
INSERT INTO public."Pegawai" ("nip", "uuid", "createdAt", "updatedAt", "deletedAt", "jabatan", "id_departemen", "id_prodi", "no_hp")
VALUES ('199606132024062001', '48e84ccc-da1f-4b32-9347-0a934182023b', '2025-04-17 18:17:46.87', NULL, NULL, 'Pengajar', 6, 1, '')
ON CONFLICT ("nip") DO NOTHING;
INSERT INTO public."Pegawai" ("nip", "uuid", "createdAt", "updatedAt", "deletedAt", "jabatan", "id_departemen", "id_prodi", "no_hp")
VALUES ('199612272024061001', '32a1c895-b184-420d-9067-153d63c5c229', '2025-04-17 18:17:46.871', NULL, NULL, 'Pengajar', 6, 1, '')
ON CONFLICT ("nip") DO NOTHING;
INSERT INTO public."Pegawai" ("nip", "uuid", "createdAt", "updatedAt", "deletedAt", "jabatan", "id_departemen", "id_prodi", "no_hp")
VALUES ('197808042001122001', '9f1d1243-f82d-4708-ad3a-f290da483b8f', '2025-01-19 14:49:23.934', NULL, NULL, 'Pengolah Data Pengelolaan Keuangan', 111, NULL, '')
ON CONFLICT ("nip") DO NOTHING;
INSERT INTO public."Pegawai" ("nip", "uuid", "createdAt", "updatedAt", "deletedAt", "jabatan", "id_departemen", "id_prodi", "no_hp")
VALUES ('197504162007012001', '00b30a7e-9625-48ed-8d97-2e10536750d9', '2025-04-17 18:17:46.845', NULL, NULL, 'Pengelola Informasi Akademik', 111, NULL, '')
ON CONFLICT ("nip") DO NOTHING;
INSERT INTO public."Pegawai" ("nip", "uuid", "createdAt", "updatedAt", "deletedAt", "jabatan", "id_departemen", "id_prodi", "no_hp")
VALUES ('h8934284723948723498923', '69acbdcb-a61e-42da-9df4-f52e27375ae5', '2025-01-13 18:17:43.237', NULL, NULL, 'upa', 111, NULL, '')
ON CONFLICT ("nip") DO NOTHING;
INSERT INTO public."Pegawai" ("nip", "uuid", "createdAt", "updatedAt", "deletedAt", "jabatan", "id_departemen", "id_prodi", "no_hp")
VALUES ('197301031998021001', '0199294f-8f2d-7000-8787-e2b23fb7af5b', '2025-09-08 12:31:43.924', '2025-09-08 12:31:43.925', NULL, 'Guru Besar', 4, 5, '')
ON CONFLICT ("nip") DO NOTHING;
INSERT INTO public."Pegawai" ("nip", "uuid", "createdAt", "updatedAt", "deletedAt", "jabatan", "id_departemen", "id_prodi", "no_hp")
VALUES ('199610092024062001', '0199297f-fb64-7000-bc30-1bde52f261b6', '2025-09-08 13:24:37.358', '2025-09-08 13:24:37.359', NULL, 'Pengajar', 2, 10, '')
ON CONFLICT ("nip") DO NOTHING;
INSERT INTO public."Pegawai" ("nip", "uuid", "createdAt", "updatedAt", "deletedAt", "jabatan", "id_departemen", "id_prodi", "no_hp")
VALUES ('', '01992c0f-668d-7000-bb6f-00410f6e9395', '2025-09-09 01:20:30.868', '2025-09-09 01:20:30.87', NULL, '', 111, 14, '')
ON CONFLICT ("nip") DO NOTHING;
INSERT INTO public."Pegawai" ("nip", "uuid", "createdAt", "updatedAt", "deletedAt", "jabatan", "id_departemen", "id_prodi", "no_hp")
VALUES ('199603032024061003', '46ada145-6bd5-4f72-a3f1-8e2220132dad', '2025-03-10 13:30:37.549', '2025-09-12 23:43:50.157', NULL, 'dosen koordinator pkl if', 6, 1, '08132455688')
ON CONFLICT ("nip") DO NOTHING;
INSERT INTO public."Pegawai" ("nip", "uuid", "createdAt", "updatedAt", "deletedAt", "jabatan", "id_departemen", "id_prodi", "no_hp")
VALUES ('197502151998021001', '0199294e-a5a0-7000-91b4-f353db68f072', '2025-09-08 12:30:44.144', '2025-09-13 09:22:38.434', NULL, 'Guru Besar', 4, 4, '08978200600')
ON CONFLICT ("nip") DO NOTHING;
INSERT INTO public."Pegawai" ("nip", "uuid", "createdAt", "updatedAt", "deletedAt", "jabatan", "id_departemen", "id_prodi", "no_hp")
VALUES ('196408251991031001', '01992c71-d7bd-7000-afca-9c9d0e93cab2', '2025-09-09 03:08:02.438', '2025-09-09 03:08:02.44', NULL, 'Guru Besar', 1, 1, '')
ON CONFLICT ("nip") DO NOTHING;
INSERT INTO public."Pegawai" ("nip", "uuid", "createdAt", "updatedAt", "deletedAt", "jabatan", "id_departemen", "id_prodi", "no_hp")
VALUES ('196303161988101001', '01992c75-b9be-7000-8121-53ec062fc0c2', '2025-09-09 03:12:16.858', '2025-09-09 03:12:16.86', NULL, 'Guru Besar', 1, 14, '')
ON CONFLICT ("nip") DO NOTHING;
INSERT INTO public."Pegawai" ("nip", "uuid", "createdAt", "updatedAt", "deletedAt", "jabatan", "id_departemen", "id_prodi", "no_hp")
VALUES ('197203171998021001', 'f9ae3141-6042-4ba6-98f1-8c5f2a721e5c', '2025-01-19 14:49:23.934', '2025-09-21 16:12:41.92', NULL, 'Dekan', 4, 5, '')
ON CONFLICT ("nip") DO NOTHING;
INSERT INTO public."Pegawai" ("nip", "uuid", "createdAt", "updatedAt", "deletedAt", "jabatan", "id_departemen", "id_prodi", "no_hp")
VALUES ('H.7.198911012023102001', '0e29c80d-a444-4d39-83e7-04e722cf0ea2', '2025-03-13 06:23:03.975', '2025-09-21 16:20:01.815', NULL, 'Pengadministrasi Akademik', 6, 1, '')
ON CONFLICT ("nip") DO NOTHING;
INSERT INTO public."Pegawai" ("nip", "uuid", "createdAt", "updatedAt", "deletedAt", "jabatan", "id_departemen", "id_prodi", "no_hp")
VALUES ('196906201999031001', 'a37ef899-93b4-4c09-8749-cbee93c7a5ab', '2025-01-13 18:17:46.813', '2025-09-21 16:23:38.944', NULL, 'Wakil Dekan I', 3, 3, '')
ON CONFLICT ("nip") DO NOTHING;
INSERT INTO public."Pegawai" ("nip", "uuid", "createdAt", "updatedAt", "deletedAt", "jabatan", "id_departemen", "id_prodi", "no_hp")
VALUES ('197801252001121001', '02d72519-177d-46ad-80e3-e818d9a71b3d', '2025-01-13 18:17:46.813', '2025-09-21 16:30:30.627', NULL, 'Analis Sumber Daya Manusia Aparatur Ahli Muda', 6, 1, '')
ON CONFLICT ("nip") DO NOTHING;
INSERT INTO public."Pegawai" ("nip", "uuid", "createdAt", "updatedAt", "deletedAt", "jabatan", "id_departemen", "id_prodi", "no_hp")
VALUES ('H.7.198810192021041001', '78440686-a4d4-4a39-a116-5572ccf9aab8', '2025-01-13 18:17:46.813', '2025-09-21 16:33:50.501', NULL, 'Pengadministrasi Akademik', 1, 6, '')
ON CONFLICT ("nip") DO NOTHING;
INSERT INTO public."Pegawai" ("nip", "uuid", "createdAt", "updatedAt", "deletedAt", "jabatan", "id_departemen", "id_prodi", "no_hp")
VALUES ('H.7.197901012021042001', '4d1b03ff-67c5-4547-bcd0-43a33db56714', '2025-01-13 18:17:46.813', '2025-09-21 16:34:10.782', NULL, 'Pengadministrasi Akademik', 1, 6, '')
ON CONFLICT ("nip") DO NOTHING;
INSERT INTO public."Pegawai" ("nip", "uuid", "createdAt", "updatedAt", "deletedAt", "jabatan", "id_departemen", "id_prodi", "no_hp")
VALUES ('199112092024061001', 'bd32a585-6862-46fe-ba20-0ba2a67410cc', '2025-04-17 18:17:46.869', '2025-09-22 03:10:08.621', NULL, 'Pengajar', 6, 1, '081328181745')
ON CONFLICT ("nip") DO NOTHING;
INSERT INTO public."Pegawai" ("nip", "uuid", "createdAt", "updatedAt", "deletedAt", "jabatan", "id_departemen", "id_prodi", "no_hp")
VALUES ('196307061991021001', '01992950-89c4-7000-9186-1c2fd0384980', '2025-09-08 12:32:48.075', '2025-10-01 02:38:54.3', NULL, 'Guru Besar', 5, 8, '081325709047')
ON CONFLICT ("nip") DO NOTHING;
INSERT INTO public."Pegawai" ("nip", "uuid", "createdAt", "updatedAt", "deletedAt", "jabatan", "id_departemen", "id_prodi", "no_hp")
VALUES ('199303162024062001', '01992c85-e0f8-7000-a3ed-e9ce97366c4e', '2025-09-09 03:29:55.463', '2025-09-13 02:08:22.333', NULL, 'Pengajar', 2, 10, '08978200600')
ON CONFLICT ("nip") DO NOTHING;
INSERT INTO public."Pegawai" ("nip", "uuid", "createdAt", "updatedAt", "deletedAt", "jabatan", "id_departemen", "id_prodi", "no_hp")
VALUES ('196511071992031003', '00b776cf-e58e-431d-a7a3-084d8eb5f10b', '2025-03-10 13:31:05.388', '2025-09-13 06:39:54.727', NULL, 'dosen pembimbing pkl if', 6, 1, '081545668855')
ON CONFLICT ("nip") DO NOTHING;
INSERT INTO public."Pegawai" ("nip", "uuid", "createdAt", "updatedAt", "deletedAt", "jabatan", "id_departemen", "id_prodi", "no_hp")
VALUES ('199307032024062001', '01992c86-ca2d-7000-8ede-a67f9ce7233d', '2025-09-09 03:30:55.156', '2025-09-15 01:28:34.142', NULL, 'Pengajar', 2, 10, '08978200600')
ON CONFLICT ("nip") DO NOTHING;
INSERT INTO public."Pegawai" ("nip", "uuid", "createdAt", "updatedAt", "deletedAt", "jabatan", "id_departemen", "id_prodi", "no_hp")
VALUES ('3374102908980002', '019957e3-4c82-7000-a5d5-4fac4d112d03', '2025-09-17 13:35:38.168', '2025-09-17 13:35:38.17', NULL, 'Pengajar', 2, 10, '08978200600')
ON CONFLICT ("nip") DO NOTHING;
INSERT INTO public."Pegawai" ("nip", "uuid", "createdAt", "updatedAt", "deletedAt", "jabatan", "id_departemen", "id_prodi", "no_hp")
VALUES ('3374102908980003', '01995827-b65c-7000-a5b2-e2ddb7380215', '2025-09-17 14:50:21.67', '2025-09-17 14:50:21.672', NULL, 'Pengajar', 2, 10, '08978200600')
ON CONFLICT ("nip") DO NOTHING;
INSERT INTO public."Pegawai" ("nip", "uuid", "createdAt", "updatedAt", "deletedAt", "jabatan", "id_departemen", "id_prodi", "no_hp")
VALUES ('196601010224021024', 'ccc10fa8-f7e5-4ef6-bfd1-b96b139c8885', '2025-04-17 18:17:46.846', '2025-09-21 16:06:25.055', NULL, 'Pengadministrasi Akademik', 111, 14, '')
ON CONFLICT ("nip") DO NOTHING;
INSERT INTO public."Pegawai" ("nip", "uuid", "createdAt", "updatedAt", "deletedAt", "jabatan", "id_departemen", "id_prodi", "no_hp")
VALUES ('H.7.198702102009082001', '5bccbc89-7fa6-4a3a-a880-be6649244ca3', '2025-01-13 18:17:43.237', '2025-09-21 17:55:38.319', NULL, 'Pengolah Data', 6, 1, '')
ON CONFLICT ("nip") DO NOTHING;
INSERT INTO public."Pegawai" ("nip", "uuid", "createdAt", "updatedAt", "deletedAt", "jabatan", "id_departemen", "id_prodi", "no_hp")
VALUES ('3374102908980001', '019957b7-bd0a-7000-a87a-56028fea4feb', '2025-09-17 12:48:03.393', '2025-09-22 02:44:13.998', NULL, 'Pengajar', 2, 10, '08978200600')
ON CONFLICT ("nip") DO NOTHING;
INSERT INTO public."Pegawai" ("nip", "uuid", "createdAt", "updatedAt", "deletedAt", "jabatan", "id_departemen", "id_prodi", "no_hp")
VALUES ('197902122008121002', 'b532747d-df37-44b2-b1b8-065352854f29', '2025-03-13 06:23:03.975', '2025-09-22 07:33:49.629', NULL, 'Lektor III-D', 6, 1, '08122867432')
ON CONFLICT ("nip") DO NOTHING;
INSERT INTO public."Pegawai" ("nip", "uuid", "createdAt", "updatedAt", "deletedAt", "jabatan", "id_departemen", "id_prodi", "no_hp")
VALUES ('3374102908980090', '01997979-a775-7000-9c02-ce1e36de78ce', '2025-09-24 02:07:19.975', '2025-09-24 02:07:19.976', NULL, 'Pengajar', 2, 10, '')
ON CONFLICT ("nip") DO NOTHING;
INSERT INTO public."Pegawai" ("nip", "uuid", "createdAt", "updatedAt", "deletedAt", "jabatan", "id_departemen", "id_prodi", "no_hp")
VALUES ('24060123456789', '019979d1-3668-7000-810f-a6595e556980', '2025-09-24 03:42:58.184', '2025-09-24 03:42:58.184', NULL, '', NULL, NULL, NULL)
ON CONFLICT ("nip") DO NOTHING;
