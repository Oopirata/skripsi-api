-- This is an empty migration.

-- USER CREATION
INSERT INTO public."User" ("uuid", "name", "email", "password", "createdAt", "updatedAt", "deletedAt") 
VALUES ('019a05af-a475-797f-9187-faec5d865d39', '__pemohon', '019a05af-a475-797f-9187-faec5d865d39@dummy.mail', '$argon2id$v=19$m=65536,t=2,p=1$x/wyhnKzS+Rq5806Wt6PffrwEQB3I1Sj20SHkFr6fPw$ILQvUeSKilMswBM4nYfMUaVXsHOC1pLiXviFaEhKg2w', NULL, NULL, NULL)
ON CONFLICT ("uuid") DO NOTHING;
INSERT INTO public."User" ("uuid", "name", "email", "password", "createdAt", "updatedAt", "deletedAt") 
VALUES ('019a05af-a475-7d65-94b2-ead827bc3b32', '__supervisor akademik', '019a05af-a475-7d65-94b2-ead827bc3b32@dummy.mail', '$argon2id$v=19$m=65536,t=2,p=1$x/wyhnKzS+Rq5806Wt6PffrwEQB3I1Sj20SHkFr6fPw$ILQvUeSKilMswBM4nYfMUaVXsHOC1pLiXviFaEhKg2w', NULL, NULL, NULL)
ON CONFLICT ("uuid") DO NOTHING;
INSERT INTO public."User" ("uuid", "name", "email", "password", "createdAt", "updatedAt", "deletedAt") 
VALUES ('019a05af-a475-7a76-aeee-20d7bb08893f', '__supervisor kemahasiswaan', '019a05af-a475-7a76-aeee-20d7bb08893f@dummy.mail', '$argon2id$v=19$m=65536,t=2,p=1$x/wyhnKzS+Rq5806Wt6PffrwEQB3I1Sj20SHkFr6fPw$ILQvUeSKilMswBM4nYfMUaVXsHOC1pLiXviFaEhKg2w', NULL, NULL, NULL)
ON CONFLICT ("uuid") DO NOTHING;
INSERT INTO public."User" ("uuid", "name", "email", "password", "createdAt", "updatedAt", "deletedAt") 
VALUES ('019a05af-a475-781e-ad9f-fc60a0219473', '__petugas tu', '019a05af-a475-781e-ad9f-fc60a0219473@dummy.mail', '$argon2id$v=19$m=65536,t=2,p=1$x/wyhnKzS+Rq5806Wt6PffrwEQB3I1Sj20SHkFr6fPw$ILQvUeSKilMswBM4nYfMUaVXsHOC1pLiXviFaEhKg2w', NULL, NULL, NULL)
ON CONFLICT ("uuid") DO NOTHING;
INSERT INTO public."User" ("uuid", "name", "email", "password", "createdAt", "updatedAt", "deletedAt") 
VALUES ('019a05af-a475-740d-a971-e9ae731449e3', '__dekan', '019a05af-a475-740d-a971-e9ae731449e3@dummy.mail', '$argon2id$v=19$m=65536,t=2,p=1$x/wyhnKzS+Rq5806Wt6PffrwEQB3I1Sj20SHkFr6fPw$ILQvUeSKilMswBM4nYfMUaVXsHOC1pLiXviFaEhKg2w', NULL, NULL, NULL)
ON CONFLICT ("uuid") DO NOTHING;
INSERT INTO public."User" ("uuid", "name", "email", "password", "createdAt", "updatedAt", "deletedAt") 
VALUES ('019a05af-a475-759b-ba74-daad625cd81e', '__wakil dekan 1', '019a05af-a475-759b-ba74-daad625cd81e@dummy.mail', '$argon2id$v=19$m=65536,t=2,p=1$x/wyhnKzS+Rq5806Wt6PffrwEQB3I1Sj20SHkFr6fPw$ILQvUeSKilMswBM4nYfMUaVXsHOC1pLiXviFaEhKg2w', NULL, NULL, NULL)
ON CONFLICT ("uuid") DO NOTHING;
INSERT INTO public."User" ("uuid", "name", "email", "password", "createdAt", "updatedAt", "deletedAt") 
VALUES ('019a05af-a475-7efc-aaf8-82ac174ea01c', '__wakil dekan 2', '019a05af-a475-7efc-aaf8-82ac174ea01c@dummy.mail', '$argon2id$v=19$m=65536,t=2,p=1$x/wyhnKzS+Rq5806Wt6PffrwEQB3I1Sj20SHkFr6fPw$ILQvUeSKilMswBM4nYfMUaVXsHOC1pLiXviFaEhKg2w', NULL, NULL, NULL)
ON CONFLICT ("uuid") DO NOTHING;
INSERT INTO public."User" ("uuid", "name", "email", "password", "createdAt", "updatedAt", "deletedAt") 
VALUES ('019a05af-a475-7f53-ad5a-de1ff7181f2d', '__manajer tu', '019a05af-a475-7f53-ad5a-de1ff7181f2d@dummy.mail', '$argon2id$v=19$m=65536,t=2,p=1$x/wyhnKzS+Rq5806Wt6PffrwEQB3I1Sj20SHkFr6fPw$ILQvUeSKilMswBM4nYfMUaVXsHOC1pLiXviFaEhKg2w', NULL, NULL, NULL)
ON CONFLICT ("uuid") DO NOTHING;
INSERT INTO public."User" ("uuid", "name", "email", "password", "createdAt", "updatedAt", "deletedAt") 
VALUES ('019a05af-a475-769b-9083-4d8a45560d45', '__petugas akademik', '019a05af-a475-769b-9083-4d8a45560d45@dummy.mail', '$argon2id$v=19$m=65536,t=2,p=1$x/wyhnKzS+Rq5806Wt6PffrwEQB3I1Sj20SHkFr6fPw$ILQvUeSKilMswBM4nYfMUaVXsHOC1pLiXviFaEhKg2w', NULL, NULL, NULL)
ON CONFLICT ("uuid") DO NOTHING;
INSERT INTO public."User" ("uuid", "name", "email", "password", "createdAt", "updatedAt", "deletedAt") 
VALUES ('019a05af-a475-7e5c-bb48-72fa46aae733', '__upa', '019a05af-a475-7e5c-bb48-72fa46aae733@dummy.mail', '$argon2id$v=19$m=65536,t=2,p=1$x/wyhnKzS+Rq5806Wt6PffrwEQB3I1Sj20SHkFr6fPw$ILQvUeSKilMswBM4nYfMUaVXsHOC1pLiXviFaEhKg2w', NULL, NULL, NULL)
ON CONFLICT ("uuid") DO NOTHING;
-- INSERT INTO public."User" ("uuid", "name", "email", "password", "createdAt", "updatedAt", "deletedAt") 
-- VALUES ('019a05af-a475-7be3-9276-be4aadc3857a', '__supervisor sumberdaya', '019a05af-a475-7be3-9276-be4aadc3857a@dummy.mail', '$argon2id$v=19$m=65536,t=2,p=1$x/wyhnKzS+Rq5806Wt6PffrwEQB3I1Sj20SHkFr6fPw$ILQvUeSKilMswBM4nYfMUaVXsHOC1pLiXviFaEhKg2w', NULL, NULL, NULL)
-- ON CONFLICT ("uuid") DO NOTHING;
INSERT INTO public."User" ("uuid", "name", "email", "password", "createdAt", "updatedAt", "deletedAt") 
VALUES ('019a05af-a475-74bd-a921-e6ebf48f5ccf', '__prodi', '019a05af-a475-74bd-a921-e6ebf48f5ccf@dummy.mail', '$argon2id$v=19$m=65536,t=2,p=1$x/wyhnKzS+Rq5806Wt6PffrwEQB3I1Sj20SHkFr6fPw$ILQvUeSKilMswBM4nYfMUaVXsHOC1pLiXviFaEhKg2w', NULL, NULL, NULL)
ON CONFLICT ("uuid") DO NOTHING;
INSERT INTO public."User" ("uuid", "name", "email", "password", "createdAt", "updatedAt", "deletedAt") 
VALUES ('019a05af-a475-7201-8dee-8155a6267775', '__dosen pembimbing1', '019a05af-a475-7201-8dee-8155a6267775@dummy.mail', '$argon2id$v=19$m=65536,t=2,p=1$x/wyhnKzS+Rq5806Wt6PffrwEQB3I1Sj20SHkFr6fPw$ILQvUeSKilMswBM4nYfMUaVXsHOC1pLiXviFaEhKg2w', NULL, NULL, NULL)
ON CONFLICT ("uuid") DO NOTHING;
INSERT INTO public."User" ("uuid", "name", "email", "password", "createdAt", "updatedAt", "deletedAt") 
VALUES ('019a05af-a475-7201-8dee-8155a6267776', '__dosen pembimbing2', '019a05af-a475-7201-8dee-8155a6267776@dummy.mail', '$argon2id$v=19$m=65536,t=2,p=1$x/wyhnKzS+Rq5806Wt6PffrwEQB3I1Sj20SHkFr6fPw$ILQvUeSKilMswBM4nYfMUaVXsHOC1pLiXviFaEhKg2w', NULL, NULL, NULL)
ON CONFLICT ("uuid") DO NOTHING;
INSERT INTO public."User" ("uuid", "name", "email", "password", "createdAt", "updatedAt", "deletedAt") 
VALUES ('019a05af-a475-769e-b010-7b283aab81b7', '__dosen koordinator', '019a05af-a475-769e-b010-7b283aab81b7@dummy.mail', '$argon2id$v=19$m=65536,t=2,p=1$x/wyhnKzS+Rq5806Wt6PffrwEQB3I1Sj20SHkFr6fPw$ILQvUeSKilMswBM4nYfMUaVXsHOC1pLiXviFaEhKg2w', NULL, NULL, NULL)
ON CONFLICT ("uuid") DO NOTHING;
INSERT INTO public."User" ("uuid", "name", "email", "password", "createdAt", "updatedAt", "deletedAt") 
VALUES ('019a05af-a475-75ce-b106-a36dbe323f8d', '__ketua prodi', '019a05af-a475-75ce-b106-a36dbe323f8d@dummy.mail', '$argon2id$v=19$m=65536,t=2,p=1$x/wyhnKzS+Rq5806Wt6PffrwEQB3I1Sj20SHkFr6fPw$ILQvUeSKilMswBM4nYfMUaVXsHOC1pLiXviFaEhKg2w', NULL, NULL, NULL)
ON CONFLICT ("uuid") DO NOTHING;
INSERT INTO public."User" ("uuid", "name", "email", "password", "createdAt", "updatedAt", "deletedAt") 
VALUES ('019a05af-a475-7a3f-a2d0-6638cf16ee06', '__admin departemen', '019a05af-a475-7a3f-a2d0-6638cf16ee06@dummy.mail', '$argon2id$v=19$m=65536,t=2,p=1$x/wyhnKzS+Rq5806Wt6PffrwEQB3I1Sj20SHkFr6fPw$ILQvUeSKilMswBM4nYfMUaVXsHOC1pLiXviFaEhKg2w', NULL, NULL, NULL)
ON CONFLICT ("uuid") DO NOTHING;
INSERT INTO public."User" ("uuid", "name", "email", "password", "createdAt", "updatedAt", "deletedAt") 
VALUES ('019a05af-a475-7baa-bcfb-188073ea27ab', '__ketua departemen', '019a05af-a475-7baa-bcfb-188073ea27ab@dummy.mail', '$argon2id$v=19$m=65536,t=2,p=1$x/wyhnKzS+Rq5806Wt6PffrwEQB3I1Sj20SHkFr6fPw$ILQvUeSKilMswBM4nYfMUaVXsHOC1pLiXviFaEhKg2w', NULL, NULL, NULL)
ON CONFLICT ("uuid") DO NOTHING;
INSERT INTO public."User" ("uuid", "name", "email", "password", "createdAt", "updatedAt", "deletedAt") 
VALUES ('019a05af-a475-7021-a37f-dd0b0d51ee58', '__pegawai ukt', '019a05af-a475-7021-a37f-dd0b0d51ee58@dummy.mail', '$argon2id$v=19$m=65536,t=2,p=1$x/wyhnKzS+Rq5806Wt6PffrwEQB3I1Sj20SHkFr6fPw$ILQvUeSKilMswBM4nYfMUaVXsHOC1pLiXviFaEhKg2w', NULL, NULL, NULL)
ON CONFLICT ("uuid") DO NOTHING;
INSERT INTO public."User" ("uuid", "name", "email", "password", "createdAt", "updatedAt", "deletedAt") 
VALUES ('019a05af-a475-7265-bcca-bd2a79812666', '__supervisor sumberdaya', '019a05af-a475-7265-bcca-bd2a79812666@dummy.mail', '$argon2id$v=19$m=65536,t=2,p=1$x/wyhnKzS+Rq5806Wt6PffrwEQB3I1Sj20SHkFr6fPw$ILQvUeSKilMswBM4nYfMUaVXsHOC1pLiXviFaEhKg2w', NULL, NULL, NULL)
ON CONFLICT ("uuid") DO NOTHING;
INSERT INTO public."User" ("uuid", "name", "email", "password", "createdAt", "updatedAt", "deletedAt") 
VALUES ('019a05af-a475-71a4-9fdb-56dade9632de', '__superadmin', '019a05af-a475-71a4-9fdb-56dade9632de@dummy.mail', '$argon2id$v=19$m=65536,t=2,p=1$x/wyhnKzS+Rq5806Wt6PffrwEQB3I1Sj20SHkFr6fPw$ILQvUeSKilMswBM4nYfMUaVXsHOC1pLiXviFaEhKg2w', NULL, NULL, NULL)
ON CONFLICT ("uuid") DO NOTHING;


-- MAHASISWA DAN PEGAWAI
INSERT INTO public."Mahasiswa" ("nim", "uuid")
VALUES ('240609999999', '019a05af-a475-797f-9187-faec5d865d39')
ON CONFLICT ("uuid") DO NOTHING;
INSERT INTO public."Pegawai" ("nip", "uuid", "jabatan")
VALUES ('__019a05af-a475-7d65-94b2-ead827bc3b32', '019a05af-a475-7d65-94b2-ead827bc3b32', '')
ON CONFLICT ("nip") DO NOTHING;
INSERT INTO public."Pegawai" ("nip", "uuid", "jabatan")
VALUES ('__019a05af-a475-7a76-aeee-20d7bb08893f', '019a05af-a475-7a76-aeee-20d7bb08893f', '')
ON CONFLICT ("nip") DO NOTHING;
INSERT INTO public."Pegawai" ("nip", "uuid", "jabatan")
VALUES ('__019a05af-a475-781e-ad9f-fc60a0219473', '019a05af-a475-781e-ad9f-fc60a0219473', '')
ON CONFLICT ("nip") DO NOTHING;
INSERT INTO public."Pegawai" ("nip", "uuid", "jabatan")
VALUES ('__019a05af-a475-740d-a971-e9ae731449e3', '019a05af-a475-740d-a971-e9ae731449e3', '')
ON CONFLICT ("nip") DO NOTHING;
INSERT INTO public."Pegawai" ("nip", "uuid", "jabatan")
VALUES ('__019a05af-a475-759b-ba74-daad625cd81e', '019a05af-a475-759b-ba74-daad625cd81e', '')
ON CONFLICT ("nip") DO NOTHING;
INSERT INTO public."Pegawai" ("nip", "uuid", "jabatan")
VALUES ('__019a05af-a475-7efc-aaf8-82ac174ea01c', '019a05af-a475-7efc-aaf8-82ac174ea01c', '')
ON CONFLICT ("nip") DO NOTHING;
INSERT INTO public."Pegawai" ("nip", "uuid", "jabatan")
VALUES ('__019a05af-a475-7f53-ad5a-de1ff7181f2d', '019a05af-a475-7f53-ad5a-de1ff7181f2d', '')
ON CONFLICT ("nip") DO NOTHING;
INSERT INTO public."Pegawai" ("nip", "uuid", "jabatan")
VALUES ('__019a05af-a475-769b-9083-4d8a45560d45', '019a05af-a475-769b-9083-4d8a45560d45', '')
ON CONFLICT ("nip") DO NOTHING;
INSERT INTO public."Pegawai" ("nip", "uuid", "jabatan")
VALUES ('__019a05af-a475-7e5c-bb48-72fa46aae733', '019a05af-a475-7e5c-bb48-72fa46aae733', '')
ON CONFLICT ("nip") DO NOTHING;
-- INSERT INTO public."Pegawai" ("nip", "uuid", "jabatan")
-- VALUES ('__019a05af-a475-7be3-9276-be4aadc3857a', '019a05af-a475-7be3-9276-be4aadc3857a', '')
-- ON CONFLICT ("nip") DO NOTHING;
INSERT INTO public."Pegawai" ("nip", "uuid", "jabatan")
VALUES ('__019a05af-a475-74bd-a921-e6ebf48f5ccf', '019a05af-a475-74bd-a921-e6ebf48f5ccf', '')
ON CONFLICT ("nip") DO NOTHING;
INSERT INTO public."Pegawai" ("nip", "uuid", "jabatan")
VALUES ('__019a05af-a475-7201-8dee-8155a6267775', '019a05af-a475-7201-8dee-8155a6267775', '')
ON CONFLICT ("nip") DO NOTHING;
INSERT INTO public."Pegawai" ("nip", "uuid", "jabatan")
VALUES ('__019a05af-a475-7201-8dee-8155a6267776', '019a05af-a475-7201-8dee-8155a6267776', '')
ON CONFLICT ("nip") DO NOTHING;
INSERT INTO public."Pegawai" ("nip", "uuid", "jabatan")
VALUES ('__019a05af-a475-769e-b010-7b283aab81b7', '019a05af-a475-769e-b010-7b283aab81b7', '')
ON CONFLICT ("nip") DO NOTHING;
INSERT INTO public."Pegawai" ("nip", "uuid", "jabatan")
VALUES ('__019a05af-a475-75ce-b106-a36dbe323f8d', '019a05af-a475-75ce-b106-a36dbe323f8d', '')
ON CONFLICT ("nip") DO NOTHING;
INSERT INTO public."Pegawai" ("nip", "uuid", "jabatan")
VALUES ('__019a05af-a475-7a3f-a2d0-6638cf16ee06', '019a05af-a475-7a3f-a2d0-6638cf16ee06', '')
ON CONFLICT ("nip") DO NOTHING;
INSERT INTO public."Pegawai" ("nip", "uuid", "jabatan")
VALUES ('__019a05af-a475-7baa-bcfb-188073ea27ab', '019a05af-a475-7baa-bcfb-188073ea27ab', '')
ON CONFLICT ("nip") DO NOTHING;
INSERT INTO public."Pegawai" ("nip", "uuid", "jabatan")
VALUES ('__019a05af-a475-7021-a37f-dd0b0d51ee58', '019a05af-a475-7021-a37f-dd0b0d51ee58', '')
ON CONFLICT ("nip") DO NOTHING;
INSERT INTO public."Pegawai" ("nip", "uuid", "jabatan")
VALUES ('__019a05af-a475-7265-bcca-bd2a79812666', '019a05af-a475-7265-bcca-bd2a79812666', '')
ON CONFLICT ("nip") DO NOTHING;
INSERT INTO public."Pegawai" ("nip", "uuid", "jabatan")
VALUES ('__019a05af-a475-71a4-9fdb-56dade9632de', '019a05af-a475-71a4-9fdb-56dade9632de', '')
ON CONFLICT ("nip") DO NOTHING;


-- HAK AKSES
INSERT INTO public."HakAkses" ("uuid", "role")
VALUES ('019a05af-a475-797f-9187-faec5d865d39', 1);
INSERT INTO public."HakAkses" ("uuid", "role")
VALUES ('019a05af-a475-7d65-94b2-ead827bc3b32', 2);
INSERT INTO public."HakAkses" ("uuid", "role")
VALUES ('019a05af-a475-7a76-aeee-20d7bb08893f', 3);
INSERT INTO public."HakAkses" ("uuid", "role")
VALUES ('019a05af-a475-781e-ad9f-fc60a0219473', 4);
INSERT INTO public."HakAkses" ("uuid", "role")
VALUES ('019a05af-a475-740d-a971-e9ae731449e3', 5);
INSERT INTO public."HakAkses" ("uuid", "role")
VALUES ('019a05af-a475-759b-ba74-daad625cd81e', 6);
INSERT INTO public."HakAkses" ("uuid", "role")
VALUES ('019a05af-a475-7efc-aaf8-82ac174ea01c', 7);
INSERT INTO public."HakAkses" ("uuid", "role")
VALUES ('019a05af-a475-7f53-ad5a-de1ff7181f2d', 8);
INSERT INTO public."HakAkses" ("uuid", "role")
VALUES ('019a05af-a475-769b-9083-4d8a45560d45', 9);
INSERT INTO public."HakAkses" ("uuid", "role")
VALUES ('019a05af-a475-7e5c-bb48-72fa46aae733', 10);
INSERT INTO public."HakAkses" ("uuid", "role")
VALUES ('019a05af-a475-74bd-a921-e6ebf48f5ccf', 20);
INSERT INTO public."HakAkses" ("uuid", "role")
VALUES ('019a05af-a475-7201-8dee-8155a6267775', 21);
INSERT INTO public."HakAkses" ("uuid", "role")
VALUES ('019a05af-a475-7201-8dee-8155a6267776', 21);
INSERT INTO public."HakAkses" ("uuid", "role")
VALUES ('019a05af-a475-769e-b010-7b283aab81b7', 22);
INSERT INTO public."HakAkses" ("uuid", "role")
VALUES ('019a05af-a475-75ce-b106-a36dbe323f8d', 23);
INSERT INTO public."HakAkses" ("uuid", "role")
VALUES ('019a05af-a475-7a3f-a2d0-6638cf16ee06', 24);
INSERT INTO public."HakAkses" ("uuid", "role")
VALUES ('019a05af-a475-7baa-bcfb-188073ea27ab', 25);
INSERT INTO public."HakAkses" ("uuid", "role")
VALUES ('019a05af-a475-7021-a37f-dd0b0d51ee58', 26);
INSERT INTO public."HakAkses" ("uuid", "role")
VALUES ('019a05af-a475-7265-bcca-bd2a79812666', 27);
INSERT INTO public."HakAkses" ("uuid", "role")
VALUES ('019a05af-a475-71a4-9fdb-56dade9632de', 45);


-- FIX AUTO INCREMENT EXECUTOR
SELECT setval(
    pg_get_serial_sequence('"HakAkses"', 'id'), 
    (SELECT MAX(id) FROM "HakAkses"),
    true
);