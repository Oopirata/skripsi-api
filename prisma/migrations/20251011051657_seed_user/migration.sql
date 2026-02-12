-- This is an empty migration.
INSERT INTO public."User" ("uuid", "name", "email", "password", "createdAt", "updatedAt", "deletedAt") 
VALUES ('d551a5ec-2632-4704-8ec7-0760fd4f164e', 'Fatih', 'fatih@students.undip.ac.id', '$argon2id$v=19$m=65536,t=2,p=1$x/wyhnKzS+Rq5806Wt6PffrwEQB3I1Sj20SHkFr6fPw$ILQvUeSKilMswBM4nYfMUaVXsHOC1pLiXviFaEhKg2w', '2025-01-13 16:40:25.888', NULL, NULL)
ON CONFLICT ("email") DO NOTHING;
INSERT INTO public."User" ("uuid", "name", "email", "password", "createdAt", "updatedAt", "deletedAt") 
VALUES ('029a8656-3a94-4d06-8f7b-17c55cd96ebf', 'Gandhi', 'gandhi@students.undip.ac.id', '$argon2id$v=19$m=65536,t=2,p=1$x/wyhnKzS+Rq5806Wt6PffrwEQB3I1Sj20SHkFr6fPw$ILQvUeSKilMswBM4nYfMUaVXsHOC1pLiXviFaEhKg2w', '2025-01-13 16:40:25.888', NULL, NULL)
ON CONFLICT ("email") DO NOTHING;
INSERT INTO public."User" ("uuid", "name", "email", "password", "createdAt", "updatedAt", "deletedAt") 
VALUES ('e9029c75-6b02-4941-947a-f3abf6e0ece5', 'Fadhil', 'fadhil@students.undip.ac.id', '$argon2id$v=19$m=65536,t=2,p=1$x/wyhnKzS+Rq5806Wt6PffrwEQB3I1Sj20SHkFr6fPw$ILQvUeSKilMswBM4nYfMUaVXsHOC1pLiXviFaEhKg2w', '2025-01-13 16:40:25.888', NULL, NULL)
ON CONFLICT ("email") DO NOTHING;
INSERT INTO public."User" ("uuid", "name", "email", "password", "createdAt", "updatedAt", "deletedAt") 
VALUES ('df68a5dc-23a9-4f6c-b677-d50a40674bfe', 'Attaf Riski Putra Ramadhan', 'attafriski@students.undip.ac.id', '$argon2id$v=19$m=65536,t=2,p=1$x/wyhnKzS+Rq5806Wt6PffrwEQB3I1Sj20SHkFr6fPw$ILQvUeSKilMswBM4nYfMUaVXsHOC1pLiXviFaEhKg2w', '2025-01-10 08:11:12.823', NULL, NULL)
ON CONFLICT ("email") DO NOTHING;
INSERT INTO public."User" ("uuid", "name", "email", "password", "createdAt", "updatedAt", "deletedAt") 
VALUES ('e0206823-d1ad-460c-8e52-2f23154bc3b7', 'Farhan Adka Reynaldi', 'farhanadkareynaldi@students.undip.ac.id', '$argon2id$v=19$m=65536,t=2,p=1$x/wyhnKzS+Rq5806Wt6PffrwEQB3I1Sj20SHkFr6fPw$ILQvUeSKilMswBM4nYfMUaVXsHOC1pLiXviFaEhKg2w', '2025-01-13 16:40:25.888', NULL, NULL)
ON CONFLICT ("email") DO NOTHING;
INSERT INTO public."User" ("uuid", "name", "email", "password", "createdAt", "updatedAt", "deletedAt") 
VALUES ('68cda2c6-d5dc-4337-bc2b-911e480ef7a4', 'Fara Della Anindia', 'faradellaanindia@students.undip.ac.id', '$argon2id$v=19$m=65536,t=2,p=1$x/wyhnKzS+Rq5806Wt6PffrwEQB3I1Sj20SHkFr6fPw$ILQvUeSKilMswBM4nYfMUaVXsHOC1pLiXviFaEhKg2w', '2025-01-13 16:40:25.888', NULL, NULL)
ON CONFLICT ("email") DO NOTHING;
INSERT INTO public."User" ("uuid", "name", "email", "password", "createdAt", "updatedAt", "deletedAt") 
VALUES ('e258ea8c-44e0-4b16-a67a-6cb2f6f140d6', 'Dr. Aris Sugiharto, S.Si., M.Kom.', 'arissugiharto@lecturer.undip.ac.id', '$argon2id$v=19$m=65536,t=2,p=1$x/wyhnKzS+Rq5806Wt6PffrwEQB3I1Sj20SHkFr6fPw$ILQvUeSKilMswBM4nYfMUaVXsHOC1pLiXviFaEhKg2w', '2025-03-10 13:28:47.623', '2025-09-12 14:19:14.754', NULL)
ON CONFLICT ("email") DO NOTHING;
INSERT INTO public."User" ("uuid", "name", "email", "password", "createdAt", "updatedAt", "deletedAt") 
VALUES ('0195a239-7ea5-7000-8814-d6bf2407bd4f', 'Nafis Mufadhal', 'nafismufadhal@students.undip.ac.id', '$argon2id$v=19$m=65536,t=2,p=1$FLi4PJFkRvPygb3/7WN+pU8NLw6DXk/MYhQ/PfDgk04$ss5mjTVciTSVnrBtd5v4/t2dHCxcTer2gPkrmPstK7U', '2025-03-17 03:50:31.847', '2025-03-17 03:50:31.847', NULL)
ON CONFLICT ("email") DO NOTHING;
INSERT INTO public."User" ("uuid", "name", "email", "password", "createdAt", "updatedAt", "deletedAt") 
VALUES ('0195a29f-9ef8-7000-98d0-9c98270f7e4f', 'Ahmad Fadhil Choerun Izzani', 'fadhilchoerun@students.undip.ac.id', '$argon2id$v=19$m=65536,t=2,p=1$AQXpZmX82ZJoBLaEXr9xVr7zjeEDZcVrnjbYAmCkhKk$L6dKUBEPGu5FGnezyWPn53eZUbgEqiZ0lbNSghTj2OY', '2025-03-17 05:42:04.792', '2025-03-17 05:42:04.792', NULL)
ON CONFLICT ("email") DO NOTHING;
INSERT INTO public."User" ("uuid", "name", "email", "password", "createdAt", "updatedAt", "deletedAt") 
VALUES ('0196326a-26a3-7000-9d19-510fd2473755', 'saltyaom', 'saltyaom@gmail.com', '$argon2id$v=19$m=65536,t=2,p=1$UPzRpujcH8hoVsbtiB+nUf67DsLKLNL+vqags34Gkqc$U9gBfWMIhwxS/xzdkHeAO7jPPWLEkmTtTVohFH3fEW0', '2025-04-14 03:48:59.686', '2025-04-14 03:48:59.686', NULL)
ON CONFLICT ("email") DO NOTHING;
INSERT INTO public."User" ("uuid", "name", "email", "password", "createdAt", "updatedAt", "deletedAt") 
VALUES ('019632d0-b0e0-7000-a4fb-d5250bfcb465', 'Amara Putri Soniaji', 'amaraputrisoniaji@students.undip.ac.id', '$argon2id$v=19$m=65536,t=2,p=1$F2HwjNxVBvqu9BAfcyk8wW5Q+KXlNgtDB7gyydkmY/s$s+DR0zE8LQOJG3i/j0NO+Xv2CQF69c2VMXxGi3IWFsE', '2025-04-14 05:40:59.744', '2025-04-14 05:40:59.744', NULL)
ON CONFLICT ("email") DO NOTHING;
INSERT INTO public."User" ("uuid", "name", "email", "password", "createdAt", "updatedAt", "deletedAt") 
VALUES ('42ddcf01-653b-482c-9cc8-c3a4a97982ba', 'Dhiya Mazaya', 'dhimzyy@students.undip.ac.id', '$argon2id$v=19$m=65536,t=2,p=1$x/wyhnKzS+Rq5806Wt6PffrwEQB3I1Sj20SHkFr6fPw$ILQvUeSKilMswBM4nYfMUaVXsHOC1pLiXviFaEhKg2w', '2025-01-13 16:40:25.888', NULL, NULL)
ON CONFLICT ("email") DO NOTHING;
INSERT INTO public."User" ("uuid", "name", "email", "password", "createdAt", "updatedAt", "deletedAt") 
VALUES ('0196353c-6e2c-7000-9c98-7f57d16d4039', 'yuyun', 'yuyun@gmail.com', '$argon2id$v=19$m=65536,t=2,p=1$ZU0ViXVVEbh8UyYZlGQdy2VRUzMVS6G7GIvM9dFO2Ns$JWHfGkWQEspdvk+5MMqTFwFypkHj6+cRpfxEIz9Bbd8', '2025-04-14 16:57:54.988', '2025-04-14 16:57:54.988', NULL)
ON CONFLICT ("email") DO NOTHING;
INSERT INTO public."User" ("uuid", "name", "email", "password", "createdAt", "updatedAt", "deletedAt") 
VALUES ('a0372c6f-b3ee-42dd-b4c5-2f9403780b02', 'Dr. Aris Puji Widodo, S.Si., M.T.', 'arispw@lecturer.undip.ac.id', '$argon2id$v=19$m=65536,t=2,p=1$x/wyhnKzS+Rq5806Wt6PffrwEQB3I1Sj20SHkFr6fPw$ILQvUeSKilMswBM4nYfMUaVXsHOC1pLiXviFaEhKg2w', '2025-01-13 16:40:25.92', '2025-09-12 14:20:05.707', NULL)
ON CONFLICT ("email") DO NOTHING;
INSERT INTO public."User" ("uuid", "name", "email", "password", "createdAt", "updatedAt", "deletedAt") 
VALUES ('01963874-2622-7000-b159-a2cf2a11485a', 'mehmedi', 'mehmedi@gmail.com', '$argon2id$v=19$m=65536,t=2,p=1$vNFmgt7gJ7Ud1NUTi3KVBnMAWy+UVRyvdTu8CYgSaJc$Th/b1uwBWVwe7migqY+zev7oH+HXGDwiOvZOhBlqCOo', '2025-04-15 07:57:38.21', '2025-04-15 07:57:38.21', NULL)
ON CONFLICT ("email") DO NOTHING;
INSERT INTO public."User" ("uuid", "name", "email", "password", "createdAt", "updatedAt", "deletedAt") 
VALUES ('01963875-f81c-7000-a692-14ec30f1be7c', 'gugi', 'gugi@gmail.com', '$argon2id$v=19$m=65536,t=2,p=1$Le9Gj7OAqQtg2D3miPbZvqTuCqEcXr18z7v+PIFMNQQ$aXKiCr4r/STE4jFSU/yI6DwTQDuGGXLejSbvP0AlSQI', '2025-04-15 07:59:37.5', '2025-04-15 07:59:37.5', NULL)
ON CONFLICT ("email") DO NOTHING;
INSERT INTO public."User" ("uuid", "name", "email", "password", "createdAt", "updatedAt", "deletedAt") 
VALUES ('01963c1c-ce6d-7000-95bb-13e2f40fa78d', 'Danendra Daryl Abhinaya', 'danendradarylabhinay@students.undip.ac.id', '$argon2id$v=19$m=65536,t=2,p=1$pst9BLjKPEThbkrkLcUMiV80Nyv/FkEAtiCCUlx0QoE$vN4gC6pqbzNT0LIq24sAZ6vRh3sDnUTqSTtfG0og9Ig', '2025-04-16 01:00:42.989', '2025-04-16 01:00:42.989', NULL)
ON CONFLICT ("email") DO NOTHING;
INSERT INTO public."User" ("uuid", "name", "email", "password", "createdAt", "updatedAt", "deletedAt") 
VALUES ('01963c50-95df-7000-aa85-e1d7a41c6913', 'Bramantyo Kunni Nurrisqi', 'bramantyokunninurris@students.undip.ac.id', '$argon2id$v=19$m=65536,t=2,p=1$lEKJVh0/0T6EenraD65Ck7S8vN4p+IZVk0LyR4KPxVk$rypIPFEpiuaIAJzTzst9rpyYolUOp+M9vk637W4/QCc', '2025-04-16 01:57:16.383', '2025-04-16 01:57:16.383', NULL)
ON CONFLICT ("email") DO NOTHING;
INSERT INTO public."User" ("uuid", "name", "email", "password", "createdAt", "updatedAt", "deletedAt") 
VALUES ('01963ce8-97d3-7000-9968-2aa909fbc54d', 'Hanif Rahmawati', 'hanifrahmawati@students.undip.ac.id', '$argon2id$v=19$m=65536,t=2,p=1$iupVSCAfdJwqBS/6Mic8AtKBDRZgJqtbr8WG3TTwU2Y$A5Xd8YE6XvcyPrrPUy8FAoR/ZwLqWqrg94RA4tQrfKs', '2025-04-16 04:43:18.355', '2025-04-16 04:43:18.355', NULL)
ON CONFLICT ("email") DO NOTHING;
INSERT INTO public."User" ("uuid", "name", "email", "password", "createdAt", "updatedAt", "deletedAt") 
VALUES ('9f1d1243-f82d-4708-ad3a-f290da483b8f', 'Lilik Maryuni, S.E., M.Si', 'lilikmaryuni@staff.undip.ac.id', '$argon2id$v=19$m=65536,t=2,p=1$x/wyhnKzS+Rq5806Wt6PffrwEQB3I1Sj20SHkFr6fPw$ILQvUeSKilMswBM4nYfMUaVXsHOC1pLiXviFaEhKg2w', '2025-01-12 04:06:13.221', NULL, NULL)
ON CONFLICT ("email") DO NOTHING;
INSERT INTO public."User" ("uuid", "name", "email", "password", "createdAt", "updatedAt", "deletedAt") 
VALUES ('69acbdcb-a61e-42da-9df4-f52e27375ae5', 'Pak Fajar', 'fajarbh@staff.undip.ac.id', '$argon2id$v=19$m=65536,t=2,p=1$x/wyhnKzS+Rq5806Wt6PffrwEQB3I1Sj20SHkFr6fPw$ILQvUeSKilMswBM4nYfMUaVXsHOC1pLiXviFaEhKg2w', '2025-01-12 04:06:13.221', NULL, NULL)
ON CONFLICT ("email") DO NOTHING;
INSERT INTO public."User" ("uuid", "name", "email", "password", "createdAt", "updatedAt", "deletedAt") 
VALUES ('01963d37-54a8-7000-9743-08b25d522239', 'Hanif Herofa', 'hanifherofa@students.undip.ac.id', '$argon2id$v=19$m=65536,t=2,p=1$LY6etw9E5tYdjJm43LdObJQ8An00kh4lLkNgH6H+aAU$8Uckaws1L1VI4eKp2Vj1Es7O8d8oooIAzcA0agiMjVo', '2025-04-16 06:09:18.504', '2025-04-16 06:09:18.504', NULL)
ON CONFLICT ("email") DO NOTHING;
INSERT INTO public."User" ("uuid", "name", "email", "password", "createdAt", "updatedAt", "deletedAt") 
VALUES ('01963d9f-464b-7000-a05f-7f6f91aed938', 'Aisyah Nur Adillah', 'aisyahnuradillah@students.undip.ac.id', '$argon2id$v=19$m=65536,t=2,p=1$AWD+PMtHo0HLS6QG4ebkpL5WWFsvFUGh/L7rRvLTUIo$53BFYhdHgCyEqVks8tAoR+CMFu5pzjCVP9nRJZ09zjk', '2025-04-16 08:02:50.571', '2025-04-16 08:02:50.571', NULL)
ON CONFLICT ("email") DO NOTHING;
INSERT INTO public."User" ("uuid", "name", "email", "password", "createdAt", "updatedAt", "deletedAt") 
VALUES ('14951d93-1068-456b-825a-d70d38c86985', 'Dr.Eng. Adi Wibowo, S.Si., M.Kom.', 'adiwibowo@lecturer.undip.ac.id', '$argon2id$v=19$m=65536,t=2,p=1$x/wyhnKzS+Rq5806Wt6PffrwEQB3I1Sj20SHkFr6fPw$ILQvUeSKilMswBM4nYfMUaVXsHOC1pLiXviFaEhKg2w', '2025-01-12 04:06:13.221', '2025-09-12 03:06:56.62', NULL)
ON CONFLICT ("email") DO NOTHING;
INSERT INTO public."User" ("uuid", "name", "email", "password", "createdAt", "updatedAt", "deletedAt") 
VALUES ('01963d9f-4875-7000-ae74-7a5cbb70b493', 'Laila Karimatul Fadhilah', 'lailakarimatulf@students.undip.ac.id', '$argon2id$v=19$m=65536,t=2,p=1$9EP4HNRutal7sqKnspn9mQsUPrzl+eZxXiJgKgyTUXg$POcZVb7TQiKNLkzp4PKJpdDFkU0DNc8hL6mYaYUti7E', '2025-04-16 08:02:51.125', '2025-04-16 08:02:51.125', NULL)
ON CONFLICT ("email") DO NOTHING;
INSERT INTO public."User" ("uuid", "name", "email", "password", "createdAt", "updatedAt", "deletedAt") 
VALUES ('f9ae3141-6042-4ba6-98f1-8c5f2a721e5c', 'Prof. Dr. Kusworo Adi, S.Si., M.T.', 'kusworoadi@lecturer.undip.ac.id', '$argon2id$v=19$m=65536,t=2,p=1$x/wyhnKzS+Rq5806Wt6PffrwEQB3I1Sj20SHkFr6fPw$ILQvUeSKilMswBM4nYfMUaVXsHOC1pLiXviFaEhKg2w', '2025-01-12 04:06:13.221', '2025-09-21 16:12:41.9', NULL)
ON CONFLICT ("email") DO NOTHING;
INSERT INTO public."User" ("uuid", "name", "email", "password", "createdAt", "updatedAt", "deletedAt") 
VALUES ('0e29c80d-a444-4d39-83e7-04e722cf0ea2', 'Annisa Istiadah N., A.Md.', 'annisafsm@staff.undip.ac.id', '$argon2id$v=19$m=65536,t=2,p=1$F2HwjNxVBvqu9BAfcyk8wW5Q+KXlNgtDB7gyydkmY/s$s+DR0zE8LQOJG3i/j0NO+Xv2CQF69c2VMXxGi3IWFsE', '2025-04-14 20:36:16.076', '2025-09-21 16:20:01.795', NULL)
ON CONFLICT ("email") DO NOTHING;
INSERT INTO public."User" ("uuid", "name", "email", "password", "createdAt", "updatedAt", "deletedAt") 
VALUES ('a37ef899-93b4-4c09-8749-cbee93c7a5ab', 'Dr. Ngadiwiyana, S.Si., M.Si.', 'ngadiwiyana@lecturer.undip.ac.id', '$argon2id$v=19$m=65536,t=2,p=1$x/wyhnKzS+Rq5806Wt6PffrwEQB3I1Sj20SHkFr6fPw$ILQvUeSKilMswBM4nYfMUaVXsHOC1pLiXviFaEhKg2w', '2025-01-12 04:06:13.221', '2025-09-21 16:23:38.918', NULL)
ON CONFLICT ("email") DO NOTHING;
INSERT INTO public."User" ("uuid", "name", "email", "password", "createdAt", "updatedAt", "deletedAt") 
VALUES ('02d72519-177d-46ad-80e3-e818d9a71b3d', 'Awang Kurnia Saputra, S.Kom.', 'petugastu-test@gmail.com', '$argon2id$v=19$m=65536,t=2,p=1$x/wyhnKzS+Rq5806Wt6PffrwEQB3I1Sj20SHkFr6fPw$ILQvUeSKilMswBM4nYfMUaVXsHOC1pLiXviFaEhKg2w', '2025-01-12 04:06:13.221', '2025-09-21 16:30:30.601', NULL)
ON CONFLICT ("email") DO NOTHING;
INSERT INTO public."User" ("uuid", "name", "email", "password", "createdAt", "updatedAt", "deletedAt") 
VALUES ('4d1b03ff-67c5-4547-bcd0-43a33db56714', 'Djatu Wulandari, A.Md.', 'petugasakademik2-test@gmail.com', '$argon2id$v=19$m=65536,t=2,p=1$x/wyhnKzS+Rq5806Wt6PffrwEQB3I1Sj20SHkFr6fPw$ILQvUeSKilMswBM4nYfMUaVXsHOC1pLiXviFaEhKg2w', '2025-01-13 16:40:25.888', '2025-09-21 16:34:10.762', NULL)
ON CONFLICT ("email") DO NOTHING;
INSERT INTO public."User" ("uuid", "name", "email", "password", "createdAt", "updatedAt", "deletedAt") 
VALUES ('01963d9f-ace0-7000-8f50-d936f97f587f', 'Muhammad Syahid', 'muhammadsyahid@students.undip.ac.id', '$argon2id$v=19$m=65536,t=2,p=1$+hQt2OH7RQKsMcY+JfyDiiEaGsR5T+YiKM13GhP5lok$h4TbZKh/KdJInjxFUOKxa2ts7GkI8C8swtZ06EwsRUg', '2025-04-16 08:03:16.832', '2025-04-16 08:03:16.832', NULL)
ON CONFLICT ("email") DO NOTHING;
INSERT INTO public."User" ("uuid", "name", "email", "password", "createdAt", "updatedAt", "deletedAt") 
VALUES ('01963e5d-6a4f-7000-9954-7036c471164d', 'Bilal Muhammad', 'bilalem263@students.undip.ac.id', '$argon2id$v=19$m=65536,t=2,p=1$+kAm+e07yyUA4T5UxnpqRP9WbgBnTtaJcWijR79iIF0$093NkCibd/fgWFP+AYo1EgzE1Q5mHl+5YN0T8hlkwdM', '2025-04-16 11:30:31.631', '2025-04-16 11:30:31.631', NULL)
ON CONFLICT ("email") DO NOTHING;
INSERT INTO public."User" ("uuid", "name", "email", "password", "createdAt", "updatedAt", "deletedAt") 
VALUES ('ad11028f-832a-4c62-a231-7576ef085c72', 'Prof. Dr. Dra. Meiny Suzery, M.S.', 'meiny.suzery@lecturer.undip.ac.id', '$argon2id$v=19$m=65536,t=2,p=1$x/wyhnKzS+Rq5806Wt6PffrwEQB3I1Sj20SHkFr6fPw$ILQvUeSKilMswBM4nYfMUaVXsHOC1pLiXviFaEhKg2w', '2025-01-13 16:40:25.888', NULL, NULL)
ON CONFLICT ("email") DO NOTHING;
INSERT INTO public."User" ("uuid", "name", "email", "password", "createdAt", "updatedAt", "deletedAt") 
VALUES ('b9401180-3dc8-417f-9eb7-bae27eac265c', 'Prof. Dr. Parsaoran Siahaan, M.S.', 'siahaan.parsaoran@lecturer.undip.ac.id', '$argon2id$v=19$m=65536,t=2,p=1$x/wyhnKzS+Rq5806Wt6PffrwEQB3I1Sj20SHkFr6fPw$ILQvUeSKilMswBM4nYfMUaVXsHOC1pLiXviFaEhKg2w', '2025-01-13 16:40:25.889', NULL, NULL)
ON CONFLICT ("email") DO NOTHING;
INSERT INTO public."User" ("uuid", "name", "email", "password", "createdAt", "updatedAt", "deletedAt") 
VALUES ('1d7a4dbd-3446-4aa3-b50a-4cdd61c46690', 'Prof. Dr. Bambang Cahyono, M.S.', 'cahyono@lecturer.undip.ac.id', '$argon2id$v=19$m=65536,t=2,p=1$x/wyhnKzS+Rq5806Wt6PffrwEQB3I1Sj20SHkFr6fPw$ILQvUeSKilMswBM4nYfMUaVXsHOC1pLiXviFaEhKg2w', '2025-01-13 16:40:25.89', NULL, NULL)
ON CONFLICT ("email") DO NOTHING;
INSERT INTO public."User" ("uuid", "name", "email", "password", "createdAt", "updatedAt", "deletedAt") 
VALUES ('fa1dc2ab-fbdb-4396-848b-9bbb39518587', 'Prof. Dr. Dra. Dwi Hudiyanti, M.Sc.', 'dwi.hudiyanti@lecturer.undip.ac.id', '$argon2id$v=19$m=65536,t=2,p=1$x/wyhnKzS+Rq5806Wt6PffrwEQB3I1Sj20SHkFr6fPw$ILQvUeSKilMswBM4nYfMUaVXsHOC1pLiXviFaEhKg2w', '2025-01-13 16:40:25.891', NULL, NULL)
ON CONFLICT ("email") DO NOTHING;
INSERT INTO public."User" ("uuid", "name", "email", "password", "createdAt", "updatedAt", "deletedAt") 
VALUES ('0199294b-731b-7000-9e7d-d0aef7f8a528', 'Prof. Dr. Hermin Pancasakti Kusumaningrum, S.Si., M.Si.', 'herminpancasaktikusumaningrum@lecturer.undip.ac.id', '$argon2id$v=19$m=65536,t=2,p=1$u+mXb+Ufn6lxhFSaZXpid9svxoLSgzXh8bmXBSYF0qU$XZmnByLPrnf//z8eCNCy8s1lr4kjj2KT9KDPiNjvjUY', '2025-09-08 12:27:14.587', '2025-09-12 14:53:22.646', NULL)
ON CONFLICT ("email") DO NOTHING;
INSERT INTO public."User" ("uuid", "name", "email", "password", "createdAt", "updatedAt", "deletedAt") 
VALUES ('42ae2ebe-fce6-4939-91b4-15f8820e8099', 'Prof. Dr. Muhammad Cholid Djunaidi, S.Si., M.Si.', 'choliddjunaidi@lecturer.undip.ac.id', '$argon2id$v=19$m=65536,t=2,p=1$x/wyhnKzS+Rq5806Wt6PffrwEQB3I1Sj20SHkFr6fPw$ILQvUeSKilMswBM4nYfMUaVXsHOC1pLiXviFaEhKg2w', '2025-01-13 16:40:25.893', NULL, NULL)
ON CONFLICT ("email") DO NOTHING;
INSERT INTO public."User" ("uuid", "name", "email", "password", "createdAt", "updatedAt", "deletedAt") 
VALUES ('00b776cf-e58e-431d-a7a3-084d8eb5f10b', 'Drs. Eko Adi Sarwoko, M.Komp.', 'ekoadisarwoko@lecturer.undip.ac.id', '$argon2id$v=19$m=65536,t=2,p=1$x/wyhnKzS+Rq5806Wt6PffrwEQB3I1Sj20SHkFr6fPw$ILQvUeSKilMswBM4nYfMUaVXsHOC1pLiXviFaEhKg2w', '2025-03-10 13:29:23.748', '2025-09-13 06:39:54.716', NULL)
ON CONFLICT ("email") DO NOTHING;
INSERT INTO public."User" ("uuid", "name", "email", "password", "createdAt", "updatedAt", "deletedAt") 
VALUES ('1f5685ff-f0d1-4c22-838b-2bcf9565ab57', 'Dra. Enny Fachriyah, M.Si.', 'enny.fachriyah@lecturer.undip.ac.id', '$argon2id$v=19$m=65536,t=2,p=1$x/wyhnKzS+Rq5806Wt6PffrwEQB3I1Sj20SHkFr6fPw$ILQvUeSKilMswBM4nYfMUaVXsHOC1pLiXviFaEhKg2w', '2025-01-13 16:40:25.895', NULL, NULL)
ON CONFLICT ("email") DO NOTHING;
INSERT INTO public."User" ("uuid", "name", "email", "password", "createdAt", "updatedAt", "deletedAt") 
VALUES ('31534879-5b0e-4f27-a19c-51cf59bf1711', 'Dr. Drs. Ahmad Suseno, M.Si.', 'suseno@lecturer.undip.ac.id', '$argon2id$v=19$m=65536,t=2,p=1$x/wyhnKzS+Rq5806Wt6PffrwEQB3I1Sj20SHkFr6fPw$ILQvUeSKilMswBM4nYfMUaVXsHOC1pLiXviFaEhKg2w', '2025-01-13 16:40:25.896', NULL, NULL)
ON CONFLICT ("email") DO NOTHING;
INSERT INTO public."User" ("uuid", "name", "email", "password", "createdAt", "updatedAt", "deletedAt") 
VALUES ('8a9eca76-0ac3-4910-8755-74bf8f104132', 'Dr. Drs. Suhartana, M.Si.', 'suhartana@lecturer.undip.ac.id', '$argon2id$v=19$m=65536,t=2,p=1$x/wyhnKzS+Rq5806Wt6PffrwEQB3I1Sj20SHkFr6fPw$ILQvUeSKilMswBM4nYfMUaVXsHOC1pLiXviFaEhKg2w', '2025-01-13 16:40:25.897', NULL, NULL)
ON CONFLICT ("email") DO NOTHING;
INSERT INTO public."User" ("uuid", "name", "email", "password", "createdAt", "updatedAt", "deletedAt") 
VALUES ('d3c5a243-74bb-42a6-a30d-1f82747d7f88', 'Drs. Pratama Jujur Wibowa, M.Si., Ph.D.', 'pratamajujurwibowa@lecturer.undip.ac.id', '$argon2id$v=19$m=65536,t=2,p=1$x/wyhnKzS+Rq5806Wt6PffrwEQB3I1Sj20SHkFr6fPw$ILQvUeSKilMswBM4nYfMUaVXsHOC1pLiXviFaEhKg2w', '2025-01-13 16:40:25.898', NULL, NULL)
ON CONFLICT ("email") DO NOTHING;
INSERT INTO public."User" ("uuid", "name", "email", "password", "createdAt", "updatedAt", "deletedAt") 
VALUES ('e09bd580-5d46-4963-9622-6d43ed958c90', 'Ismiyarto, S.Si., M.Si., Ph.D.', 'ismiyarto@lecturer.undip.ac.id', '$argon2id$v=19$m=65536,t=2,p=1$x/wyhnKzS+Rq5806Wt6PffrwEQB3I1Sj20SHkFr6fPw$ILQvUeSKilMswBM4nYfMUaVXsHOC1pLiXviFaEhKg2w', '2025-01-13 16:40:25.899', NULL, NULL)
ON CONFLICT ("email") DO NOTHING;
INSERT INTO public."User" ("uuid", "name", "email", "password", "createdAt", "updatedAt", "deletedAt") 
VALUES ('ade24bd7-b6ef-46b0-86bd-ab78ee18287a', 'Dr. Retno Ariadi Lusiana, S.Si., M.Si.', 'retno.lusiana@lecturer.undip.ac.id', '$argon2id$v=19$m=65536,t=2,p=1$x/wyhnKzS+Rq5806Wt6PffrwEQB3I1Sj20SHkFr6fPw$ILQvUeSKilMswBM4nYfMUaVXsHOC1pLiXviFaEhKg2w', '2025-01-13 16:40:25.901', NULL, NULL)
ON CONFLICT ("email") DO NOTHING;
INSERT INTO public."User" ("uuid", "name", "email", "password", "createdAt", "updatedAt", "deletedAt") 
VALUES ('f3806aed-a51f-4299-b92b-64493b2666e8', 'Dr. Choiril Azmiyawati, S.Si., M.Si.', 'choiril.azmiyawati@lecturer.undip.ac.id', '$argon2id$v=19$m=65536,t=2,p=1$x/wyhnKzS+Rq5806Wt6PffrwEQB3I1Sj20SHkFr6fPw$ILQvUeSKilMswBM4nYfMUaVXsHOC1pLiXviFaEhKg2w', '2025-01-13 16:40:25.902', NULL, NULL)
ON CONFLICT ("email") DO NOTHING;
INSERT INTO public."User" ("uuid", "name", "email", "password", "createdAt", "updatedAt", "deletedAt") 
VALUES ('d131ee20-df9a-4a27-9aab-67beb60905c6', 'Dr. Tri Windarti, S.Si., M.Si.', 'tri.windarti@lecturer.undip.ac.id', '$argon2id$v=19$m=65536,t=2,p=1$x/wyhnKzS+Rq5806Wt6PffrwEQB3I1Sj20SHkFr6fPw$ILQvUeSKilMswBM4nYfMUaVXsHOC1pLiXviFaEhKg2w', '2025-01-13 16:40:25.903', NULL, NULL)
ON CONFLICT ("email") DO NOTHING;
INSERT INTO public."User" ("uuid", "name", "email", "password", "createdAt", "updatedAt", "deletedAt") 
VALUES ('466e4f18-c405-4721-a55a-68f98634a6bc', 'Nor Basid Adiwibawa Prasetya, S.Si., M.Sc., Ph.D', 'nor.basid.prasetya@lecturer.undip.ac.id', '$argon2id$v=19$m=65536,t=2,p=1$x/wyhnKzS+Rq5806Wt6PffrwEQB3I1Sj20SHkFr6fPw$ILQvUeSKilMswBM4nYfMUaVXsHOC1pLiXviFaEhKg2w', '2025-01-13 16:40:25.904', NULL, NULL)
ON CONFLICT ("email") DO NOTHING;
INSERT INTO public."User" ("uuid", "name", "email", "password", "createdAt", "updatedAt", "deletedAt") 
VALUES ('48e2cea1-021e-43ee-a656-92233662f81b', 'Yayuk Astuti, S.Si., Ph.D.', 'yayuk.astuti@lecturer.undip.ac.id', '$argon2id$v=19$m=65536,t=2,p=1$x/wyhnKzS+Rq5806Wt6PffrwEQB3I1Sj20SHkFr6fPw$ILQvUeSKilMswBM4nYfMUaVXsHOC1pLiXviFaEhKg2w', '2025-01-13 16:40:25.905', NULL, NULL)
ON CONFLICT ("email") DO NOTHING;
INSERT INTO public."User" ("uuid", "name", "email", "password", "createdAt", "updatedAt", "deletedAt") 
VALUES ('9c70b837-0b3f-41b0-a843-ea57ac99b13a', 'Dra. Sriyanti, M.Si.', 'sriyanti@lecturer.undip.ac.id', '$argon2id$v=19$m=65536,t=2,p=1$x/wyhnKzS+Rq5806Wt6PffrwEQB3I1Sj20SHkFr6fPw$ILQvUeSKilMswBM4nYfMUaVXsHOC1pLiXviFaEhKg2w', '2025-01-13 16:40:25.906', NULL, NULL)
ON CONFLICT ("email") DO NOTHING;
INSERT INTO public."User" ("uuid", "name", "email", "password", "createdAt", "updatedAt", "deletedAt") 
VALUES ('ec732c9b-0719-4cfb-b40e-4b714eaae31e', 'Dr. Sriatun, S.Si., M.Si.', 'sriatun@lecturer.undip.ac.id', '$argon2id$v=19$m=65536,t=2,p=1$x/wyhnKzS+Rq5806Wt6PffrwEQB3I1Sj20SHkFr6fPw$ILQvUeSKilMswBM4nYfMUaVXsHOC1pLiXviFaEhKg2w', '2025-01-13 16:40:25.907', NULL, NULL)
ON CONFLICT ("email") DO NOTHING;
INSERT INTO public."User" ("uuid", "name", "email", "password", "createdAt", "updatedAt", "deletedAt") 
VALUES ('52daee78-52d4-43d3-8645-bd099f314891', 'Pardoyo, S.Si., M.Si.', 'pardoyoku@lecturer.undip.ac.id', '$argon2id$v=19$m=65536,t=2,p=1$x/wyhnKzS+Rq5806Wt6PffrwEQB3I1Sj20SHkFr6fPw$ILQvUeSKilMswBM4nYfMUaVXsHOC1pLiXviFaEhKg2w', '2025-01-13 16:40:25.908', NULL, NULL)
ON CONFLICT ("email") DO NOTHING;
INSERT INTO public."User" ("uuid", "name", "email", "password", "createdAt", "updatedAt", "deletedAt") 
VALUES ('47f40717-4042-48ef-9d85-2b8896fb4741', 'Dr. Rahmad Nuryanto, S.Si., M.Si.', 'nuryantorahmad@lecturer.undip.ac.id', '$argon2id$v=19$m=65536,t=2,p=1$x/wyhnKzS+Rq5806Wt6PffrwEQB3I1Sj20SHkFr6fPw$ILQvUeSKilMswBM4nYfMUaVXsHOC1pLiXviFaEhKg2w', '2025-01-13 16:40:25.909', NULL, NULL)
ON CONFLICT ("email") DO NOTHING;
INSERT INTO public."User" ("uuid", "name", "email", "password", "createdAt", "updatedAt", "deletedAt") 
VALUES ('836b71cd-27d4-4ea8-ac3a-ecb384c082bf', 'Dra. Linda Suyati, M.Si.', 'linda_suyati@lecturer.undip.ac.id', '$argon2id$v=19$m=65536,t=2,p=1$x/wyhnKzS+Rq5806Wt6PffrwEQB3I1Sj20SHkFr6fPw$ILQvUeSKilMswBM4nYfMUaVXsHOC1pLiXviFaEhKg2w', '2025-01-13 16:40:25.91', NULL, NULL)
ON CONFLICT ("email") DO NOTHING;
INSERT INTO public."User" ("uuid", "name", "email", "password", "createdAt", "updatedAt", "deletedAt") 
VALUES ('59daacf6-12fc-4b21-9832-39914d2a09ac', 'Dr. Mukhammad Asy''''ari, S.Si., M.Si.', 'asyari@lecturer.undip.ac.id', '$argon2id$v=19$m=65536,t=2,p=1$x/wyhnKzS+Rq5806Wt6PffrwEQB3I1Sj20SHkFr6fPw$ILQvUeSKilMswBM4nYfMUaVXsHOC1pLiXviFaEhKg2w', '2025-01-13 16:40:25.911', NULL, NULL)
ON CONFLICT ("email") DO NOTHING;
INSERT INTO public."User" ("uuid", "name", "email", "password", "createdAt", "updatedAt", "deletedAt") 
VALUES ('c742bedc-b24d-4762-8c36-82d6d578c130', 'Purbowatiningrum Ria Sarjono, S.Si., M.Si.', 'purbowatining@lecturer.undip.ac.id', '$argon2id$v=19$m=65536,t=2,p=1$x/wyhnKzS+Rq5806Wt6PffrwEQB3I1Sj20SHkFr6fPw$ILQvUeSKilMswBM4nYfMUaVXsHOC1pLiXviFaEhKg2w', '2025-01-13 16:40:25.912', NULL, NULL)
ON CONFLICT ("email") DO NOTHING;
INSERT INTO public."User" ("uuid", "name", "email", "password", "createdAt", "updatedAt", "deletedAt") 
VALUES ('011f63a9-b39a-41cb-8688-2edebdb8468a', 'Dr. Agustina Lulustyaningati Nurul Aminin, S.Si., M.Si.', 'agustina.aminin@lecturer.undip.ac.id', '$argon2id$v=19$m=65536,t=2,p=1$x/wyhnKzS+Rq5806Wt6PffrwEQB3I1Sj20SHkFr6fPw$ILQvUeSKilMswBM4nYfMUaVXsHOC1pLiXviFaEhKg2w', '2025-01-13 16:40:25.913', NULL, NULL)
ON CONFLICT ("email") DO NOTHING;
INSERT INTO public."User" ("uuid", "name", "email", "password", "createdAt", "updatedAt", "deletedAt") 
VALUES ('792616f6-ba9f-4a0d-8d20-a8ee842bdade', 'Dr. Khabibi, S.Si., M.Si.', 'khabibi@lecturer.undip.ac.id', '$argon2id$v=19$m=65536,t=2,p=1$x/wyhnKzS+Rq5806Wt6PffrwEQB3I1Sj20SHkFr6fPw$ILQvUeSKilMswBM4nYfMUaVXsHOC1pLiXviFaEhKg2w', '2025-01-13 16:40:25.914', NULL, NULL)
ON CONFLICT ("email") DO NOTHING;
INSERT INTO public."User" ("uuid", "name", "email", "password", "createdAt", "updatedAt", "deletedAt") 
VALUES ('15f88988-0d48-4945-9b85-a0473e90ca11', 'Didik Setiyo Widodo, S.Si., M.Si.', 'widodo.ds@lecturer.undip.ac.id', '$argon2id$v=19$m=65536,t=2,p=1$x/wyhnKzS+Rq5806Wt6PffrwEQB3I1Sj20SHkFr6fPw$ILQvUeSKilMswBM4nYfMUaVXsHOC1pLiXviFaEhKg2w', '2025-01-13 16:40:25.915', NULL, NULL)
ON CONFLICT ("email") DO NOTHING;
INSERT INTO public."User" ("uuid", "name", "email", "password", "createdAt", "updatedAt", "deletedAt") 
VALUES ('bd1d9fb6-956d-434b-accd-a8eddb7adc2b', 'Ir. Marcelinus Christwardana, S.T., M.T., Ph.D., IPM., ASEAN Eng.', 'marcelinus@lecturer.undip.ac.id', '$argon2id$v=19$m=65536,t=2,p=1$x/wyhnKzS+Rq5806Wt6PffrwEQB3I1Sj20SHkFr6fPw$ILQvUeSKilMswBM4nYfMUaVXsHOC1pLiXviFaEhKg2w', '2025-01-13 16:40:25.916', NULL, NULL)
ON CONFLICT ("email") DO NOTHING;
INSERT INTO public."User" ("uuid", "name", "email", "password", "createdAt", "updatedAt", "deletedAt") 
VALUES ('1c61baf9-012a-4572-ad03-887cacb14f44', 'Damar Nurwahyu Bima, S.Si., M.Si.', 'damarnurwahyubima@lecturer.undip.ac.id', '$argon2id$v=19$m=65536,t=2,p=1$x/wyhnKzS+Rq5806Wt6PffrwEQB3I1Sj20SHkFr6fPw$ILQvUeSKilMswBM4nYfMUaVXsHOC1pLiXviFaEhKg2w', '2025-01-13 16:40:25.917', NULL, NULL)
ON CONFLICT ("email") DO NOTHING;
INSERT INTO public."User" ("uuid", "name", "email", "password", "createdAt", "updatedAt", "deletedAt") 
VALUES ('bcafe869-6452-4aa2-b7f5-881f2d05cf57', 'Alvin Romadhoni Putra Hidayat, S.Si., M.Si.', 'alvinromadhoniputrah@lecturer.undip.ac.id', '$argon2id$v=19$m=65536,t=2,p=1$x/wyhnKzS+Rq5806Wt6PffrwEQB3I1Sj20SHkFr6fPw$ILQvUeSKilMswBM4nYfMUaVXsHOC1pLiXviFaEhKg2w', '2025-01-13 16:40:25.918', NULL, NULL)
ON CONFLICT ("email") DO NOTHING;
INSERT INTO public."User" ("uuid", "name", "email", "password", "createdAt", "updatedAt", "deletedAt") 
VALUES ('8a0cbc8d-e79e-4d4d-928b-4cac4a8ab962', 'Muhammad Badrul Huda, S.Si., M.Sc.', 'mbadrulhuda@lecturer.undip.ac.id', '$argon2id$v=19$m=65536,t=2,p=1$x/wyhnKzS+Rq5806Wt6PffrwEQB3I1Sj20SHkFr6fPw$ILQvUeSKilMswBM4nYfMUaVXsHOC1pLiXviFaEhKg2w', '2025-01-13 16:40:25.919', NULL, NULL)
ON CONFLICT ("email") DO NOTHING;
INSERT INTO public."User" ("uuid", "name", "email", "password", "createdAt", "updatedAt", "deletedAt") 
VALUES ('32a3243c-e657-4d5b-98f6-ee673221bd77', 'Dr. Retno Kusumaningrum, S.Si., M.Kom.', 'retno@lecturer.undip.ac.id', '$argon2id$v=19$m=65536,t=2,p=1$x/wyhnKzS+Rq5806Wt6PffrwEQB3I1Sj20SHkFr6fPw$ILQvUeSKilMswBM4nYfMUaVXsHOC1pLiXviFaEhKg2w', '2025-01-13 16:40:25.921', NULL, NULL)
ON CONFLICT ("email") DO NOTHING;
INSERT INTO public."User" ("uuid", "name", "email", "password", "createdAt", "updatedAt", "deletedAt") 
VALUES ('afd6824e-0325-47a3-90f7-2c5a0592f7db', 'Dinar Mutiara Kusumo Nugraheni, S.T., M.InfoTech.(Comp)., Ph.D.', 'dinarmutiara@lecturer.undip.ac.id', '$argon2id$v=19$m=65536,t=2,p=1$x/wyhnKzS+Rq5806Wt6PffrwEQB3I1Sj20SHkFr6fPw$ILQvUeSKilMswBM4nYfMUaVXsHOC1pLiXviFaEhKg2w', '2025-01-13 16:40:25.926', NULL, NULL)
ON CONFLICT ("email") DO NOTHING;
INSERT INTO public."User" ("uuid", "name", "email", "password", "createdAt", "updatedAt", "deletedAt") 
VALUES ('59aaed25-8036-4e12-8c6f-e3d19a33fce9', 'Dr. Sutikno, S.T., M.Cs.', 'sutikno@lecturer.undip.ac.id', '$argon2id$v=19$m=65536,t=2,p=1$x/wyhnKzS+Rq5806Wt6PffrwEQB3I1Sj20SHkFr6fPw$ILQvUeSKilMswBM4nYfMUaVXsHOC1pLiXviFaEhKg2w', '2025-01-13 16:40:25.927', NULL, NULL)
ON CONFLICT ("email") DO NOTHING;
INSERT INTO public."User" ("uuid", "name", "email", "password", "createdAt", "updatedAt", "deletedAt") 
VALUES ('cdef7858-0754-446a-9780-77ef74052fa5', 'Priyo Sidik Sasongko, S.Si., M.Kom.', 'priyosidiksasongko@lecturer.undip.ac.id', '$argon2id$v=19$m=65536,t=2,p=1$x/wyhnKzS+Rq5806Wt6PffrwEQB3I1Sj20SHkFr6fPw$ILQvUeSKilMswBM4nYfMUaVXsHOC1pLiXviFaEhKg2w', '2025-01-13 16:40:25.928', NULL, NULL)
ON CONFLICT ("email") DO NOTHING;
INSERT INTO public."User" ("uuid", "name", "email", "password", "createdAt", "updatedAt", "deletedAt") 
VALUES ('39c7fe08-1470-4a68-a74f-ba89652280e5', 'Nurdin Bahtiar, S.Si., M.T.', 'nurdinbahtiar@lecturer.undip.ac.id', '$argon2id$v=19$m=65536,t=2,p=1$x/wyhnKzS+Rq5806Wt6PffrwEQB3I1Sj20SHkFr6fPw$ILQvUeSKilMswBM4nYfMUaVXsHOC1pLiXviFaEhKg2w', '2025-01-13 16:40:25.929', NULL, NULL)
ON CONFLICT ("email") DO NOTHING;
INSERT INTO public."User" ("uuid", "name", "email", "password", "createdAt", "updatedAt", "deletedAt") 
VALUES ('679562b2-a2e1-49c8-9b7c-d2bf7a8d0864', 'Sukmawati Nur Endah, S.Si., M.Kom.', 'sukmane@lecturer.undip.ac.id', '$argon2id$v=19$m=65536,t=2,p=1$x/wyhnKzS+Rq5806Wt6PffrwEQB3I1Sj20SHkFr6fPw$ILQvUeSKilMswBM4nYfMUaVXsHOC1pLiXviFaEhKg2w', '2025-01-13 16:40:25.93', NULL, NULL)
ON CONFLICT ("email") DO NOTHING;
INSERT INTO public."User" ("uuid", "name", "email", "password", "createdAt", "updatedAt", "deletedAt") 
VALUES ('2074817d-70b5-4f14-8672-75e94c773cbf', 'Ragil Saputra, S.Si., M.Cs.', 'ragilsaputra@lecturer.undip.ac.id', '$argon2id$v=19$m=65536,t=2,p=1$x/wyhnKzS+Rq5806Wt6PffrwEQB3I1Sj20SHkFr6fPw$ILQvUeSKilMswBM4nYfMUaVXsHOC1pLiXviFaEhKg2w', '2025-01-13 16:40:25.931', NULL, NULL)
ON CONFLICT ("email") DO NOTHING;
INSERT INTO public."User" ("uuid", "name", "email", "password", "createdAt", "updatedAt", "deletedAt") 
VALUES ('6ebc44e0-1b8f-4116-b410-163212ec1d0b', 'Dr. Helmie Arif Wibawa, S.Si., M.Cs.', 'helmie@lecturer.undip.ac.id', '$argon2id$v=19$m=65536,t=2,p=1$x/wyhnKzS+Rq5806Wt6PffrwEQB3I1Sj20SHkFr6fPw$ILQvUeSKilMswBM4nYfMUaVXsHOC1pLiXviFaEhKg2w', '2025-01-13 16:40:25.932', NULL, NULL)
ON CONFLICT ("email") DO NOTHING;
INSERT INTO public."User" ("uuid", "name", "email", "password", "createdAt", "updatedAt", "deletedAt") 
VALUES ('d99e274f-4c12-4623-b874-274b6c7e2a25', 'Satriyo Adhy, S.Si., M.T.', 'satriyo@lecturer.undip.ac.id', '$argon2id$v=19$m=65536,t=2,p=1$x/wyhnKzS+Rq5806Wt6PffrwEQB3I1Sj20SHkFr6fPw$ILQvUeSKilMswBM4nYfMUaVXsHOC1pLiXviFaEhKg2w', '2025-01-13 16:40:25.933', NULL, NULL)
ON CONFLICT ("email") DO NOTHING;
INSERT INTO public."User" ("uuid", "name", "email", "password", "createdAt", "updatedAt", "deletedAt") 
VALUES ('ddb4a30d-13e7-445e-ac06-e99ff54327a9', 'Prajanto Wahyu Adi, M.Kom.', 'prajanto@lecturer.undip.ac.id', '$argon2id$v=19$m=65536,t=2,p=1$x/wyhnKzS+Rq5806Wt6PffrwEQB3I1Sj20SHkFr6fPw$ILQvUeSKilMswBM4nYfMUaVXsHOC1pLiXviFaEhKg2w', '2025-01-13 16:40:25.934', NULL, NULL)
ON CONFLICT ("email") DO NOTHING;
INSERT INTO public."User" ("uuid", "name", "email", "password", "createdAt", "updatedAt", "deletedAt") 
VALUES ('19749103-88c0-44b5-b4be-59c3c99692ed', 'Muhammad Malik Hakim, S.T., M.T.I.', 'muhammadmalikhakim@lecturer.undip.ac.id', '$argon2id$v=19$m=65536,t=2,p=1$x/wyhnKzS+Rq5806Wt6PffrwEQB3I1Sj20SHkFr6fPw$ILQvUeSKilMswBM4nYfMUaVXsHOC1pLiXviFaEhKg2w', '2025-01-13 16:40:25.935', NULL, NULL)
ON CONFLICT ("email") DO NOTHING;
INSERT INTO public."User" ("uuid", "name", "email", "password", "createdAt", "updatedAt", "deletedAt") 
VALUES ('084bf051-8d35-4577-bbe5-3c2fa115fe89', 'Edy Suharto, S.T., M.Kom', 'edys@lecturer.undip.ac.id', '$argon2id$v=19$m=65536,t=2,p=1$x/wyhnKzS+Rq5806Wt6PffrwEQB3I1Sj20SHkFr6fPw$ILQvUeSKilMswBM4nYfMUaVXsHOC1pLiXviFaEhKg2w', '2025-01-13 16:40:25.936', NULL, NULL)
ON CONFLICT ("email") DO NOTHING;
INSERT INTO public."User" ("uuid", "name", "email", "password", "createdAt", "updatedAt", "deletedAt") 
VALUES ('cef3a504-039c-4f2f-a560-7f4bffd30e08', 'Khadijah, S.Kom., M.Cs.', 'khadijah@lecturer.undip.ac.id', '$argon2id$v=19$m=65536,t=2,p=1$x/wyhnKzS+Rq5806Wt6PffrwEQB3I1Sj20SHkFr6fPw$ILQvUeSKilMswBM4nYfMUaVXsHOC1pLiXviFaEhKg2w', '2025-01-13 16:40:25.937', NULL, NULL)
ON CONFLICT ("email") DO NOTHING;
INSERT INTO public."User" ("uuid", "name", "email", "password", "createdAt", "updatedAt", "deletedAt") 
VALUES ('8c75e9dd-8960-46c3-891b-381b91cc3c2b', 'Rismiyati, B.Eng, M.Cs', 'rismiyati@lecturer.undip.ac.id', '$argon2id$v=19$m=65536,t=2,p=1$x/wyhnKzS+Rq5806Wt6PffrwEQB3I1Sj20SHkFr6fPw$ILQvUeSKilMswBM4nYfMUaVXsHOC1pLiXviFaEhKg2w', '2025-01-13 16:40:25.938', NULL, NULL)
ON CONFLICT ("email") DO NOTHING;
INSERT INTO public."User" ("uuid", "name", "email", "password", "createdAt", "updatedAt", "deletedAt") 
VALUES ('cd2dca6a-746c-44d1-892c-91c50e767cd6', 'Guruh Aryotejo, S.Kom., M.Sc.', 'guruh@lecturer.undip.ac.id', '$argon2id$v=19$m=65536,t=2,p=1$x/wyhnKzS+Rq5806Wt6PffrwEQB3I1Sj20SHkFr6fPw$ILQvUeSKilMswBM4nYfMUaVXsHOC1pLiXviFaEhKg2w', '2025-01-13 16:40:25.939', NULL, NULL)
ON CONFLICT ("email") DO NOTHING;
INSERT INTO public."User" ("uuid", "name", "email", "password", "createdAt", "updatedAt", "deletedAt") 
VALUES ('a5b2d1bf-6bc7-4896-b58e-1423c6a620f6', 'Fajar Agung Nugroho, S.Kom., M.Cs.', 'fajar@lecturer.undip.ac.id', '$argon2id$v=19$m=65536,t=2,p=1$x/wyhnKzS+Rq5806Wt6PffrwEQB3I1Sj20SHkFr6fPw$ILQvUeSKilMswBM4nYfMUaVXsHOC1pLiXviFaEhKg2w', '2025-01-13 16:40:25.94', NULL, NULL)
ON CONFLICT ("email") DO NOTHING;
INSERT INTO public."User" ("uuid", "name", "email", "password", "createdAt", "updatedAt", "deletedAt") 
VALUES ('eaf79651-6f58-4423-a974-3b2d2eb9cc9f', 'Yunila Dwi Putri Ariyanti, S.Kom., M.Kom.', 'yunila@lecturer.undip.ac.id', '$argon2id$v=19$m=65536,t=2,p=1$x/wyhnKzS+Rq5806Wt6PffrwEQB3I1Sj20SHkFr6fPw$ILQvUeSKilMswBM4nYfMUaVXsHOC1pLiXviFaEhKg2w', '2025-01-13 16:40:25.941', NULL, NULL)
ON CONFLICT ("email") DO NOTHING;
INSERT INTO public."User" ("uuid", "name", "email", "password", "createdAt", "updatedAt", "deletedAt") 
VALUES ('7cdebdb4-f389-47c3-893b-b2ff54016722', 'Dr. Yeva Fadhilah Ashari, S.Si., M.Si.', 'yeva@lecturer.undip.ac.id', '$argon2id$v=19$m=65536,t=2,p=1$x/wyhnKzS+Rq5806Wt6PffrwEQB3I1Sj20SHkFr6fPw$ILQvUeSKilMswBM4nYfMUaVXsHOC1pLiXviFaEhKg2w', '2025-01-13 16:40:25.942', NULL, NULL)
ON CONFLICT ("email") DO NOTHING;
INSERT INTO public."User" ("uuid", "name", "email", "password", "createdAt", "updatedAt", "deletedAt") 
VALUES ('4cf6bb7d-be9b-4ec8-a521-bc36e3c9fafe', 'Etna Vianita, S.Mat., M.Mat.', 'etnavianita02@lecturer.undip.ac.id', '$argon2id$v=19$m=65536,t=2,p=1$x/wyhnKzS+Rq5806Wt6PffrwEQB3I1Sj20SHkFr6fPw$ILQvUeSKilMswBM4nYfMUaVXsHOC1pLiXviFaEhKg2w', '2025-01-13 16:40:25.943', NULL, NULL)
ON CONFLICT ("email") DO NOTHING;
INSERT INTO public."User" ("uuid", "name", "email", "password", "createdAt", "updatedAt", "deletedAt") 
VALUES ('48e84ccc-da1f-4b32-9347-0a934182023b', 'Dhena Kamalia Fu''''adi, S.Kom., M.Kom.', 'dhenakamaliaf@lecturer.undip.ac.id', '$argon2id$v=19$m=65536,t=2,p=1$x/wyhnKzS+Rq5806Wt6PffrwEQB3I1Sj20SHkFr6fPw$ILQvUeSKilMswBM4nYfMUaVXsHOC1pLiXviFaEhKg2w', '2025-01-13 16:40:25.945', NULL, NULL)
ON CONFLICT ("email") DO NOTHING;
INSERT INTO public."User" ("uuid", "name", "email", "password", "createdAt", "updatedAt", "deletedAt") 
VALUES ('32a1c895-b184-420d-9067-153d63c5c229', 'Henri Tantyoko, S.Kom., M.Kom.', 'henritantyoko@lecturer.undip.ac.id', '$argon2id$v=19$m=65536,t=2,p=1$x/wyhnKzS+Rq5806Wt6PffrwEQB3I1Sj20SHkFr6fPw$ILQvUeSKilMswBM4nYfMUaVXsHOC1pLiXviFaEhKg2w', '2025-01-13 16:40:25.946', NULL, NULL)
ON CONFLICT ("email") DO NOTHING;
INSERT INTO public."User" ("uuid", "name", "email", "password", "createdAt", "updatedAt", "deletedAt") 
VALUES ('019655fb-0b7b-7000-aceb-e821f611330b', 'Khilwa Annida', 'khilwaannida@students.undip.ac.id', '$argon2id$v=19$m=65536,t=2,p=1$vG2xZKjQIcj8nNevq9XmxdRMzC5uDsrr158yZ/jxnzM$dXiNXInJ5r6p6IiOzuKXUpO1/emuwOozFVCzOTkcFdk', '2025-04-21 01:33:58.011', '2025-04-21 01:33:58.011', NULL)
ON CONFLICT ("email") DO NOTHING;
INSERT INTO public."User" ("uuid", "name", "email", "password", "createdAt", "updatedAt", "deletedAt") 
VALUES ('019656c9-76b8-7000-acad-ad719cc02977', 'Amelia Hayu Rivetra', 'hyrvenryu@students.undip.ac.id', '$argon2id$v=19$m=65536,t=2,p=1$kwNNQez70NVP+IvwCYx0b/f3QwiccIQdU41UYU7b2YA$xyUyr3ZgHUHOgz237Jgp+SBKO8AWO36UtfsOzgatUXk', '2025-04-21 05:19:25.88', '2025-04-21 05:19:25.88', NULL)
ON CONFLICT ("email") DO NOTHING;
INSERT INTO public."User" ("uuid", "name", "email", "password", "createdAt", "updatedAt", "deletedAt") 
VALUES ('2b864274-497a-4ae1-b096-8ed671c33aa2', 'Beta Noranita, S.Si., M.Kom.', 'betanoranita@lecturer.undip.ac.id', '$argon2id$v=19$m=65536,t=2,p=1$x/wyhnKzS+Rq5806Wt6PffrwEQB3I1Sj20SHkFr6fPw$ILQvUeSKilMswBM4nYfMUaVXsHOC1pLiXviFaEhKg2w', '2025-01-13 16:40:25.924', '2025-09-13 07:19:05.832', NULL)
ON CONFLICT ("email") DO NOTHING;
INSERT INTO public."User" ("uuid", "name", "email", "password", "createdAt", "updatedAt", "deletedAt") 
VALUES ('019656e1-83b4-7000-a26b-026dd55b93f0', 'Nasywa Anindya Putri', 'nasywaanindyaputri@students.undip.ac.id', '$argon2id$v=19$m=65536,t=2,p=1$VmJYrqdu+5IOJ4ZwYZ1UloQ8l3PuYwV2CjmYthKDAuE$wubbmSMOpOyMRW/TOLQm1isYFcOSzo+oxh6RVDuk5tQ', '2025-04-21 05:45:42.068', '2025-04-21 05:45:42.068', NULL)
ON CONFLICT ("email") DO NOTHING;
INSERT INTO public."User" ("uuid", "name", "email", "password", "createdAt", "updatedAt", "deletedAt") 
VALUES ('bd32a585-6862-46fe-ba20-0ba2a67410cc', 'Adhe Setya Pramayoga, M.T.', 'setya@lecturer.undip.ac.id', '$argon2id$v=19$m=65536,t=2,p=1$x/wyhnKzS+Rq5806Wt6PffrwEQB3I1Sj20SHkFr6fPw$ILQvUeSKilMswBM4nYfMUaVXsHOC1pLiXviFaEhKg2w', '2025-01-13 16:40:25.944', '2025-09-22 03:10:08.595', NULL)
ON CONFLICT ("email") DO NOTHING;
INSERT INTO public."User" ("uuid", "name", "email", "password", "createdAt", "updatedAt", "deletedAt") 
VALUES ('019658f0-6391-7000-a1af-d2e5dd11b1c8', 'Dhiya Mazaya', 'dhimzy@students.undip.ac.id', '$argon2id$v=19$m=65536,t=2,p=1$bleBiHLVqCtDbHX1yzlrBaN62+6+Jejt4Ptg+0vzX5w$lk9OJTMTLu35lbqgSqa9uOXwazUqRqQ/B3n76KfgEhk', '2025-04-21 15:21:11.313', '2025-04-21 15:21:11.313', NULL)
ON CONFLICT ("email") DO NOTHING;
INSERT INTO public."User" ("uuid", "name", "email", "password", "createdAt", "updatedAt", "deletedAt") 
VALUES ('01965e57-ed4a-7000-8945-18c80d0bfdcc', 'suka demo', 'sukademo@students.undip.ac.id', '$argon2id$v=19$m=65536,t=2,p=1$K1d9RYHYyz59Z4XyLLIEsWNOBSLy4NsfNDtSA2dJs7g$yIrf1ac3nPoQSiGHgmLefdqAErHZ4gCcDkLnGUKmulk', '2025-04-22 16:32:22.858', '2025-04-22 16:32:22.858', NULL)
ON CONFLICT ("email") DO NOTHING;
INSERT INTO public."User" ("uuid", "name", "email", "password", "createdAt", "updatedAt", "deletedAt") 
VALUES ('01966836-f128-7000-879c-18ec78d491a7', 'Ahmad Isa Ibrahim', 'ahmadisa@students.undip.ac.id', '$argon2id$v=19$m=65536,t=2,p=1$Zc5bKqkfSa6hLloCAxBmHofFPBA+1eI5B/fEan9FJa8$SjHJzbjD0zj0xXkMFHFRd8ubnfI+htprieExyQKVjQQ', '2025-04-24 14:32:33.32', '2025-04-24 14:32:33.32', NULL)
ON CONFLICT ("email") DO NOTHING;
INSERT INTO public."User" ("uuid", "name", "email", "password", "createdAt", "updatedAt", "deletedAt") 
VALUES ('00b30a7e-9625-48ed-8d97-2e10536750d9', 'Sukarni, S.E.', 'karni@staff.undip.ac.id', '$argon2id$v=19$m=65536,t=2,p=1$x/wyhnKzS+Rq5806Wt6PffrwEQB3I1Sj20SHkFr6fPw$ILQvUeSKilMswBM4nYfMUaVXsHOC1pLiXviFaEhKg2w', '2025-01-10 08:11:12.823', NULL, NULL)
ON CONFLICT ("email") DO NOTHING;
INSERT INTO public."User" ("uuid", "name", "email", "password", "createdAt", "updatedAt", "deletedAt") 
VALUES ('d34ccc53-c071-4028-9371-9cf5020308a6', 'Abdul Choliq, A.Md.', 'choliq@staff.undip.ac.id', '$argon2id$v=19$m=65536,t=2,p=1$x/wyhnKzS+Rq5806Wt6PffrwEQB3I1Sj20SHkFr6fPw$ILQvUeSKilMswBM4nYfMUaVXsHOC1pLiXviFaEhKg2w', '2025-01-10 08:11:12.825', NULL, NULL)
ON CONFLICT ("email") DO NOTHING;
INSERT INTO public."User" ("uuid", "name", "email", "password", "createdAt", "updatedAt", "deletedAt") 
VALUES ('1d8c62d0-0879-4421-a57c-0e5208f1fe91', 'Herman Aprianto, S.AP.', 'hermanaprianto@staff.undip.ac.id', '$argon2id$v=19$m=65536,t=2,p=1$x/wyhnKzS+Rq5806Wt6PffrwEQB3I1Sj20SHkFr6fPw$ILQvUeSKilMswBM4nYfMUaVXsHOC1pLiXviFaEhKg2w', '2025-01-10 08:11:12.826', NULL, NULL)
ON CONFLICT ("email") DO NOTHING;
INSERT INTO public."User" ("uuid", "name", "email", "password", "createdAt", "updatedAt", "deletedAt") 
VALUES ('89eb018d-25b1-441a-a482-6c59eee56b3c', 'Suhersi Rahmadhani, S.Sos.', 'suhersirahmadhani@staff.undip.ac.id', '$argon2id$v=19$m=65536,t=2,p=1$x/wyhnKzS+Rq5806Wt6PffrwEQB3I1Sj20SHkFr6fPw$ILQvUeSKilMswBM4nYfMUaVXsHOC1pLiXviFaEhKg2w', '2025-01-10 08:11:12.828', NULL, NULL)
ON CONFLICT ("email") DO NOTHING;
INSERT INTO public."User" ("uuid", "name", "email", "password", "createdAt", "updatedAt", "deletedAt") 
VALUES ('f8ff156f-4ca5-4382-8dc3-92657d86cdc1', 'Yemima Laras Sekarsari, S.Hum.', 'yemimalarassekarsari@staff.undip.ac.id', '$argon2id$v=19$m=65536,t=2,p=1$x/wyhnKzS+Rq5806Wt6PffrwEQB3I1Sj20SHkFr6fPw$ILQvUeSKilMswBM4nYfMUaVXsHOC1pLiXviFaEhKg2w', '2025-01-10 08:11:12.829', NULL, NULL)
ON CONFLICT ("email") DO NOTHING;
INSERT INTO public."User" ("uuid", "name", "email", "password", "createdAt", "updatedAt", "deletedAt") 
VALUES ('1cfcf35f-1150-4538-94e7-1b96e1277bcf', 'Endra Setiawan', 'endraendru@staff.undip.ac.id', '$argon2id$v=19$m=65536,t=2,p=1$x/wyhnKzS+Rq5806Wt6PffrwEQB3I1Sj20SHkFr6fPw$ILQvUeSKilMswBM4nYfMUaVXsHOC1pLiXviFaEhKg2w', '2025-01-10 08:11:12.83', NULL, NULL)
ON CONFLICT ("email") DO NOTHING;
INSERT INTO public."User" ("uuid", "name", "email", "password", "createdAt", "updatedAt", "deletedAt") 
VALUES ('a99d6247-350a-4be4-9514-a17f83d85c3a', 'Anggi Krisnani, A.Md.', 'anggikrisnani@staff.undip.ic.id', '$argon2id$v=19$m=65536,t=2,p=1$x/wyhnKzS+Rq5806Wt6PffrwEQB3I1Sj20SHkFr6fPw$ILQvUeSKilMswBM4nYfMUaVXsHOC1pLiXviFaEhKg2w', '2025-01-10 08:11:12.831', NULL, NULL)
ON CONFLICT ("email") DO NOTHING;
INSERT INTO public."User" ("uuid", "name", "email", "password", "createdAt", "updatedAt", "deletedAt") 
VALUES ('9aeae738-bf56-48a8-968c-9fc395b9ca97', 'Sri Juliati Purwaningrum, S.Sos.', 'srijuliati@staff.undip.ac.id', '$argon2id$v=19$m=65536,t=2,p=1$x/wyhnKzS+Rq5806Wt6PffrwEQB3I1Sj20SHkFr6fPw$ILQvUeSKilMswBM4nYfMUaVXsHOC1pLiXviFaEhKg2w', '2025-01-10 08:11:12.827', NULL, NULL)
ON CONFLICT ("email") DO NOTHING;
INSERT INTO public."User" ("uuid", "name", "email", "password", "createdAt", "updatedAt", "deletedAt") 
VALUES ('0196b02c-36cc-7000-a647-45eca3a29dfa', 'Mohammad Izza Hakiki', 'mohammadizzahakiki@students.undip.ac.id', '$argon2id$v=19$m=65536,t=2,p=1$zswvuKaDJikBQku7qru4yHgDyokGl43b5eHuzFXh5jA$Uht9Ja2phV43MVJeBAt/HFXw9GtqKa/2e1oMNThXmbY', '2025-05-08 13:53:29.807', '2025-05-08 13:53:29.807', NULL)
ON CONFLICT ("email") DO NOTHING;
INSERT INTO public."User" ("uuid", "name", "email", "password", "createdAt", "updatedAt", "deletedAt") 
VALUES ('0196b3db-55f4-7000-9b56-675a7ebda3e7', 'Niko Geraldi Sinabariba', 'nikosinabariba@students.undip.ac.id', '$argon2id$v=19$m=65536,t=2,p=1$+bhvgZJxVEVVs9mWAqJdYZWXgiduLFVCes4Zhy3WePY$3lrhfawT50gwbXbD9aMWv5YUl3JX5XLnLd9tX3FtHDI', '2025-05-09 07:03:38.229', '2025-05-09 07:03:38.229', NULL)
ON CONFLICT ("email") DO NOTHING;
INSERT INTO public."User" ("uuid", "name", "email", "password", "createdAt", "updatedAt", "deletedAt") 
VALUES ('0196b3e0-6661-7000-87e7-0785edff2fad', 'Muhammad Fahmi', 'pamong@students.undip.ac.id', '$argon2id$v=19$m=65536,t=2,p=1$ch3M6iy0Z0yjJzKp+GpHwYYoJwi0du8TLUpOAzOuNbA$i1agXtZ+xhSDlm3q/bBPHjTPzKksvuVJAgRdabiEvlY', '2025-05-09 07:09:10.113', '2025-05-09 07:09:10.113', NULL)
ON CONFLICT ("email") DO NOTHING;
INSERT INTO public."User" ("uuid", "name", "email", "password", "createdAt", "updatedAt", "deletedAt") 
VALUES ('0196b3e2-175f-7000-8ab8-595dec2a03a2', 'Aghnia Alifya Kamila', 'aghniafyaa@students.undip.ac.id', '$argon2id$v=19$m=65536,t=2,p=1$9T86Nh/3UqVgT4i57aq+kdA7MaO4EF3uwfZBeIGhkO4$VbJVFJusYkwQLigs0na2zN9oGEP8YTBsmvyOmVtYLB0', '2025-05-09 07:11:00.959', '2025-05-09 07:11:00.959', NULL)
ON CONFLICT ("email") DO NOTHING;
INSERT INTO public."User" ("uuid", "name", "email", "password", "createdAt", "updatedAt", "deletedAt") 
VALUES ('0196b3e3-9dae-7000-b0ca-5f8cc5122e57', 'Fikri Azka Pradya', 'fikriazka@students.undip.ac.id', '$argon2id$v=19$m=65536,t=2,p=1$FuQFeIW0B5DJBzXaIX8a/a6JxVfGuA4V7q1RJ4esahI$Wb2+GTdChd8Hmp9j5v+6uLgM+XIY+lzhHmmmn0exbmc', '2025-05-09 07:12:40.878', '2025-05-09 07:12:40.879', NULL)
ON CONFLICT ("email") DO NOTHING;
INSERT INTO public."User" ("uuid", "name", "email", "password", "createdAt", "updatedAt", "deletedAt") 
VALUES ('0196b3e4-c8a4-7000-b921-8282576685ff', 'Hikmal Arkan Nur Zaidan', 'hanzzaidan@students.undip.ac.id', '$argon2id$v=19$m=65536,t=2,p=1$B47lyE5R5g9nXf4LU2b1oIE547KdQXRPGCoVk6mb7ok$JD/pTscl3xs3jGAfKG3YRPK+T8pjqRxFkIsYA8L/lNk', '2025-05-09 07:13:57.412', '2025-05-09 07:13:57.412', NULL)
ON CONFLICT ("email") DO NOTHING;
INSERT INTO public."User" ("uuid", "name", "email", "password", "createdAt", "updatedAt", "deletedAt") 
VALUES ('0196b3e9-73af-7000-8746-9f461125cb6d', 'Adri Audifirst', 'adriaudifirst@students.undip.ac.id', '$argon2id$v=19$m=65536,t=2,p=1$tKducU6Wt1xTO/By3CjwbGgqprdF8ur9s8858JInEsc$XTFpZoMcZv5Gfehy6qLHU7zYwrg222bPjNXCRSax2+I', '2025-05-09 07:19:03.343', '2025-05-09 07:19:03.343', NULL)
ON CONFLICT ("email") DO NOTHING;
INSERT INTO public."User" ("uuid", "name", "email", "password", "createdAt", "updatedAt", "deletedAt") 
VALUES ('0196b3e9-ddad-7000-814b-a4bb51bbaf3d', 'Azzam Saefudin Rosyidi', 'azzamsaefudinrosyidi@students.undip.ac.id', '$argon2id$v=19$m=65536,t=2,p=1$oShujH8IpL0c5tjbWvEs0DbreW7Yeh7dos9Yeawc/f8$wjt3j6JF+YHoTen/tgvDajuhBHlCVuZL2vBmFBZ45/4', '2025-05-09 07:19:30.477', '2025-05-09 07:19:30.477', NULL)
ON CONFLICT ("email") DO NOTHING;
INSERT INTO public."User" ("uuid", "name", "email", "password", "createdAt", "updatedAt", "deletedAt") 
VALUES ('0196b3ee-84a5-7000-8bb6-a28951972206', 'Muhammad Anugerah Ramadhan', 'muhammadrama@students.undip.ac.id', '$argon2id$v=19$m=65536,t=2,p=1$+28sO9RYNFQXb67Dd08NqbKYm9q1Tzxqf3safXPDvT4$nk8NWlMSd/4H6fyPnkDEgyrUFFbV6Asq9Wwby0EXgXs', '2025-05-09 07:24:35.365', '2025-05-09 07:24:35.365', NULL)
ON CONFLICT ("email") DO NOTHING;
INSERT INTO public."User" ("uuid", "name", "email", "password", "createdAt", "updatedAt", "deletedAt") 
VALUES ('0196b3ef-b5a1-7000-834b-23843abcb3f5', 'Ananda Bagus Tri Utomo', 'anandabagus@students.undip.ac.id', '$argon2id$v=19$m=65536,t=2,p=1$RhK4mZO6p97jRQiVBZNqeEQBw3jTQYWLX1A/Whkue5E$yIbxu52V9qIXv8nMsFm6ydfU24sP1HjGNaTChR3vicM', '2025-05-09 07:25:53.441', '2025-05-09 07:25:53.441', NULL)
ON CONFLICT ("email") DO NOTHING;
INSERT INTO public."User" ("uuid", "name", "email", "password", "createdAt", "updatedAt", "deletedAt") 
VALUES ('0196b3fa-a188-7000-ad99-da6658adbec7', 'Aditya Suryandaru', 'adityasuryandaru@students.undip.ac.id', '$argon2id$v=19$m=65536,t=2,p=1$iDkDxzHFca7yaFiC39AlLrNqRVzSURLNM6xUxgNACII$8/qTQtQ/HCeQN8ACopaG/PrGXYX0SCtyoQl07CGVmp4', '2025-05-09 07:37:49.192', '2025-05-09 07:37:49.192', NULL)
ON CONFLICT ("email") DO NOTHING;
INSERT INTO public."User" ("uuid", "name", "email", "password", "createdAt", "updatedAt", "deletedAt") 
VALUES ('0196b411-fec4-7000-8628-6e4c06263ec6', 'Yohanes Panjaitan', 'yohanespanjaitan@students.undip.ac.id', '$argon2id$v=19$m=65536,t=2,p=1$73DuXtcmo0J9wmftnqybuZTiLL6KuP+gHSGprJikcks$PARbZIzPiPidsgpeOAtJE39K9YaifnqmYpsUSc/laz8', '2025-05-09 08:03:20.388', '2025-05-09 08:03:20.388', NULL)
ON CONFLICT ("email") DO NOTHING;
INSERT INTO public."User" ("uuid", "name", "email", "password", "createdAt", "updatedAt", "deletedAt") 
VALUES ('0196b483-da6e-7000-883a-e394a78a2761', 'Nasywa Alya Kamila', 'nasywaalyakamila@students.undip.ac.id', '$argon2id$v=19$m=65536,t=2,p=1$VgaqAOL109Fx9/BrdBXZrxw48K8JGzeujqKP1FGtXA4$TU4bYIHV4docHnq8Q4IxeqELT8h0LLQ01iCfudH6XoE', '2025-05-09 10:07:42.19', '2025-05-09 10:07:42.19', NULL)
ON CONFLICT ("email") DO NOTHING;
INSERT INTO public."User" ("uuid", "name", "email", "password", "createdAt", "updatedAt", "deletedAt") 
VALUES ('0196b51e-3caa-7000-a113-7e36801fa76c', 'Ananda Rizky Pratama', 'anandarizky043@students.undip.ac.id', '$argon2id$v=19$m=65536,t=2,p=1$0NKBdxUgq3lJhX8huFj0o41LrKaoSlO6/uoCUnXEOtE$hM96Yly+kDi0KEiLYptbjyPyFe0IN7P8mpRDO8LlCsI', '2025-05-09 12:56:19.882', '2025-05-09 12:56:19.882', NULL)
ON CONFLICT ("email") DO NOTHING;
INSERT INTO public."User" ("uuid", "name", "email", "password", "createdAt", "updatedAt", "deletedAt") 
VALUES ('0196c27a-21e7-7000-be99-e80fbb7103d2', 'Majid Ilham Adhim', 'majidilhamadhim@students.undip.ac.id', '$argon2id$v=19$m=65536,t=2,p=1$0SJ8HSKpEZ3+sFA9+f9vHhkIVOXwGFwASMt2ASEB3js$vXRNN0Ni3sjKeHuvgMDObsAt+hwjJNdFzKkSjR0HrVQ', '2025-05-12 03:11:46.151', '2025-05-12 03:11:46.151', NULL)
ON CONFLICT ("email") DO NOTHING;
INSERT INTO public."User" ("uuid", "name", "email", "password", "createdAt", "updatedAt", "deletedAt") 
VALUES ('0196d2af-b8f9-7000-86cd-b58d6b2b20ac', 'Khoirul Nasid Furqon', 'khoirulnasidfurqon@students.undip.ac.id', '$argon2id$v=19$m=65536,t=2,p=1$MqAMvDTgAQu9oFze4fbqXOYB+oHIBwcaL4e1xxukoSM$8YtVwHQjKGaWpGp+cX/MuO0+9XA4F05b7rPr+yOFExU', '2025-05-15 06:44:13.689', '2025-05-15 06:44:13.689', NULL)
ON CONFLICT ("email") DO NOTHING;
INSERT INTO public."User" ("uuid", "name", "email", "password", "createdAt", "updatedAt", "deletedAt") 
VALUES ('0196d2cd-8643-7000-8567-09ad43f04eca', 'M. Daffa'' Atstsaqif', 'mdaffaatstsaqif@students.undip.ac.id', '$argon2id$v=19$m=65536,t=2,p=1$ic60mbfosoCrFeTy6vXNMxGPAGQSjtbxyfwSELxUVpY$coELOiTy5KRtr4Sn5UvsqAhmtgpAF1vhykZGisb7rEI', '2025-05-15 07:16:46.787', '2025-05-15 07:16:46.787', NULL)
ON CONFLICT ("email") DO NOTHING;
INSERT INTO public."User" ("uuid", "name", "email", "password", "createdAt", "updatedAt", "deletedAt") 
VALUES ('0196d3e1-b86d-7000-bf96-54a001080810', 'Ahmad Fahrezi', 'ahmadfahrezi@students.undip.ac.id', '$argon2id$v=19$m=65536,t=2,p=1$cfWFtbtSjuvQLJq6l6fdxo3gdG6UwTb+dj3tcGLVO/Y$g3jGCeUPcBNwi584rh6OcBCxgJOwbOtY4lfoiTb8sQQ', '2025-05-15 12:18:27.565', '2025-05-15 12:18:27.565', NULL)
ON CONFLICT ("email") DO NOTHING;
INSERT INTO public."User" ("uuid", "name", "email", "password", "createdAt", "updatedAt", "deletedAt") 
VALUES ('0196d511-a40e-7000-bcf2-008b26a2d2e4', 'Mohamad Solkhan Nawawi', 'mohamadsolkhannawawi@students.undip.ac.id', '$argon2id$v=19$m=65536,t=2,p=1$61Wch87IBrVAmESflsy//d6OZzcfWNMQIIM3exqhD6Q$X/JmQU2DpLlr+Jxgz83W6K191dqU710TsQG927ilmw8', '2025-05-15 17:50:25.294', '2025-05-15 17:50:25.295', NULL)
ON CONFLICT ("email") DO NOTHING;
INSERT INTO public."User" ("uuid", "name", "email", "password", "createdAt", "updatedAt", "deletedAt") 
VALUES ('ccc10fa8-f7e5-4ef6-bfd1-b96b139c8885', 'Rinaldi, S.H.', 'rinaldifsm@staff.undip.ac.id', '$argon2id$v=19$m=65536,t=2,p=1$x/wyhnKzS+Rq5806Wt6PffrwEQB3I1Sj20SHkFr6fPw$ILQvUeSKilMswBM4nYfMUaVXsHOC1pLiXviFaEhKg2w', '2025-01-10 08:11:12.824', '2025-09-21 16:06:24.96', NULL)
ON CONFLICT ("email") DO NOTHING;
INSERT INTO public."User" ("uuid", "name", "email", "password", "createdAt", "updatedAt", "deletedAt") 
VALUES ('0196d7a9-d84b-7000-b208-cfd85220ff03', 'Muhammad Aris Maulana', 'muhammadarismaulana@students.undip.ac.id', '$argon2id$v=19$m=65536,t=2,p=1$geM+FHpaWCZL5IgRKN75mDBkZmBffUo8QyUDbGvYS4o$/6j5szlf8jpc4WMAEDsj1ezmGvD58SGDeHKAYpA3A/k', '2025-05-16 05:55:54.571', '2025-05-16 05:55:54.571', NULL)
ON CONFLICT ("email") DO NOTHING;
INSERT INTO public."User" ("uuid", "name", "email", "password", "createdAt", "updatedAt", "deletedAt") 
VALUES ('0196d7e9-ca14-7000-9955-f51b40f233f4', 'Muhammad Dzaki Prasetyo', 'dzakiprasetyo833@students.undip.ac.id', '$argon2id$v=19$m=65536,t=2,p=1$FL+71+IitZauS3dnZwq8QsWVyjVcjQhizdC4SpW9pFg$conk/4KjOjUeNws97T7q4MTzTTtVEC5MgdPRmwiUnbo', '2025-05-16 07:05:45.236', '2025-05-16 07:05:45.236', NULL)
ON CONFLICT ("email") DO NOTHING;
INSERT INTO public."User" ("uuid", "name", "email", "password", "createdAt", "updatedAt", "deletedAt") 
VALUES ('0196f234-069e-7000-ac32-716537cecbd6', 'Dian Pagita', 'dianpagitaa@students.undip.ac.id', '$argon2id$v=19$m=65536,t=2,p=1$btvgaOBeiatj7PdjUiKI4mOaHZ7n+/TmFKC9OnIN4go$NrND+1pgDHtjGQerpyMFCK32JC+lr0GrJvlyVf6+4Ag', '2025-05-21 09:36:58.014', '2025-05-21 09:36:58.014', NULL)
ON CONFLICT ("email") DO NOTHING;
INSERT INTO public."User" ("uuid", "name", "email", "password", "createdAt", "updatedAt", "deletedAt") 
VALUES ('0196f244-493d-7000-ba2d-e32d477846c0', 'Muthia Zhafira Sahnah', 'muthiazs@students.undip.ac.id', '$argon2id$v=19$m=65536,t=2,p=1$UK8nXCiGkZu7cPIyekU6k0Ze4XW2+a2s5d0BIWB6MIg$uN7ZSs1xeJHGOEVesNmwv1TIscdl2FI5p/UOtpvqRF0', '2025-05-21 09:54:43.645', '2025-05-21 09:54:43.645', NULL)
ON CONFLICT ("email") DO NOTHING;
INSERT INTO public."User" ("uuid", "name", "email", "password", "createdAt", "updatedAt", "deletedAt") 
VALUES ('0196f593-d2b0-7000-b17d-0fad32b4227b', 'Kayis Hilmi Farih', 'kayishilmifarih@students.undip.ac.id', '$argon2id$v=19$m=65536,t=2,p=1$69mKrh474THJx3PEcTOQj0DvIGGyf+7w4f1f7DzUHEI$lPcs7IZQLFgkCiU2Kx/xAu9BtMX2suQaa1y0wHP9LCM', '2025-05-22 01:20:27.824', '2025-05-22 01:20:27.824', NULL)
ON CONFLICT ("email") DO NOTHING;
INSERT INTO public."User" ("uuid", "name", "email", "password", "createdAt", "updatedAt", "deletedAt") 
VALUES ('0196f684-982f-7000-a253-ed86bed52a17', 'Rayhan Septian Wijaya', 'rayhansw@students.undip.ac.id', '$argon2id$v=19$m=65536,t=2,p=1$K0TL7dVeqEMKNJ4JYGDqWujbwaKEenYZPGkZccybnv4$gTqMM74drv5x3IbVX7usRvTbhL8jJu1PIWU44CEm37M', '2025-05-22 05:43:27.023', '2025-05-22 05:43:27.023', NULL)
ON CONFLICT ("email") DO NOTHING;
INSERT INTO public."User" ("uuid", "name", "email", "password", "createdAt", "updatedAt", "deletedAt") 
VALUES ('0196f736-45a1-7000-8191-7d7a968f6a56', 'Rajwaa Muflihul Aufaa', 'rajwaamuflihulaufaa@students.undip.ac.id', '$argon2id$v=19$m=65536,t=2,p=1$bAFP4CJDp6n/Hy05/MMyuA+I1YYf1UyhktaaaqHkK68$nWc9KmvDU8CRU77wokf9i8jYk1mGHiiSHI0SVD6X/rk', '2025-05-22 08:57:31.297', '2025-05-22 08:57:31.297', NULL)
ON CONFLICT ("email") DO NOTHING;
INSERT INTO public."User" ("uuid", "name", "email", "password", "createdAt", "updatedAt", "deletedAt") 
VALUES ('0196fb72-3773-7000-8641-2ffc847a536e', 'Dandy Faishal Fahmi', 'dandy@students.undip.ac.id', '$argon2id$v=19$m=65536,t=2,p=1$hjolDVQ2ragQ8llB/1L6+Dd2TXUCkXOEIZUicn/Es5E$/ooB+62ZltnlavwvaLCYjEgHGPPRgy97x/OOFhEqjf0', '2025-05-23 04:41:28.691', '2025-05-23 04:41:28.691', NULL)
ON CONFLICT ("email") DO NOTHING;
INSERT INTO public."User" ("uuid", "name", "email", "password", "createdAt", "updatedAt", "deletedAt") 
VALUES ('0196fb72-a848-7000-8059-bd0a4a364535', 'Daffa Pandora El-farisin', 'daffapandoraelfarisi@students.undip.ac.id', '$argon2id$v=19$m=65536,t=2,p=1$ddPdCfqTsEC+VrpwUC5PyXh3DlDCYjMVpV2o8rxx3ig$rlxNbplgtK/2xygKOh5t8O38Yz/wVLJO/4KzAeYiBzk', '2025-05-23 04:41:57.576', '2025-05-23 04:41:57.576', NULL)
ON CONFLICT ("email") DO NOTHING;
INSERT INTO public."User" ("uuid", "name", "email", "password", "createdAt", "updatedAt", "deletedAt") 
VALUES ('0196fb73-4623-7000-a426-fea4947a1945', 'Fauzan Hadi', 'fauzanhadi@students.undip.ac.id', '$argon2id$v=19$m=65536,t=2,p=1$jiPrNLyaf0xp7qqsPvfk/Z4VjMswQ6z3hJlEC0Yt4CQ$Kl+0ow8N9vp54l57A5qLa0GYdEvuLefR2lMxALAlgOg', '2025-05-23 04:42:37.987', '2025-05-23 04:42:37.987', NULL)
ON CONFLICT ("email") DO NOTHING;
INSERT INTO public."User" ("uuid", "name", "email", "password", "createdAt", "updatedAt", "deletedAt") 
VALUES ('0196fc28-89aa-7000-9277-eda2c825ef38', 'Cipta Fikri Wiratama', 'fikriw@students.undip.ac.id', '$argon2id$v=19$m=65536,t=2,p=1$gV2FeCZzS3AhF+kXI5nN24zK2BZho+79ogJryZeZopM$jLwbDWuzPzfH0x1bB0wttq9ulE2EcL0tHDthOmmQgLI', '2025-05-23 08:00:37.29', '2025-05-23 08:00:37.29', NULL)
ON CONFLICT ("email") DO NOTHING;
INSERT INTO public."User" ("uuid", "name", "email", "password", "createdAt", "updatedAt", "deletedAt") 
VALUES ('0196fc47-9714-7000-b780-cf81fdfdb2f8', 'Ester Imelda Br Sihotang', 'esterimeldabrsihotan@students.undip.ac.id', '$argon2id$v=19$m=65536,t=2,p=1$rgYcPpTLIJ/aKejwQaYPFPqLNdZRRHofugD87G53eDY$+6zV7OHcMQIe7rJg/tP4PsCukJUn3l/4siSJfLLtOag', '2025-05-23 08:34:32.34', '2025-05-23 08:34:32.34', NULL)
ON CONFLICT ("email") DO NOTHING;
INSERT INTO public."User" ("uuid", "name", "email", "password", "createdAt", "updatedAt", "deletedAt") 
VALUES ('0196fd25-a82b-7000-b359-14a55edcb151', 'Nindya Kirana', 'nindyakirana@students.undip.ac.id', '$argon2id$v=19$m=65536,t=2,p=1$jg0hWc5pBKbmCSWX+nLAfhzP30Z6ZLR4evrTjpGakz8$/KzrQTVvrdpFlo5Jdhbq7rstWbvp8NgiM7ll+WTjhQM', '2025-05-23 12:37:05.707', '2025-05-23 12:37:05.707', NULL)
ON CONFLICT ("email") DO NOTHING;
INSERT INTO public."User" ("uuid", "name", "email", "password", "createdAt", "updatedAt", "deletedAt") 
VALUES ('01970315-9e03-7000-b203-50602aabb3f1', 'Muhammad Farhan Al Ghifari', 'farhanghfri@students.undip.ac.id', '$argon2id$v=19$m=65536,t=2,p=1$EAD5bH0maxD4ZmJOuRM5GJY4/aE0TsVldiDfseY2bd8$wyotyOpWcqf+nOZrVFe7+lTyNWTLL49LqZ3CrZ4/wpY', '2025-05-24 16:17:17.828', '2025-05-24 16:17:17.828', NULL)
ON CONFLICT ("email") DO NOTHING;
INSERT INTO public."User" ("uuid", "name", "email", "password", "createdAt", "updatedAt", "deletedAt") 
VALUES ('019705e0-6edb-7000-8a75-e74674fb616a', 'Syariful Hanif Setiawan', 'syarifulhanif@students.undip.ac.id', '$argon2id$v=19$m=65536,t=2,p=1$9odWN2GbUJWyV1OpcMobyCZNpEQLvSJw67a7gDlirx0$liSRcxb3WWyTtYI9Ur1AvHLRORdYmsNZZIIsqIOoNnU', '2025-05-25 05:18:03.995', '2025-05-25 05:18:03.995', NULL)
ON CONFLICT ("email") DO NOTHING;
INSERT INTO public."User" ("uuid", "name", "email", "password", "createdAt", "updatedAt", "deletedAt") 
VALUES ('0197068e-a17b-7000-b81e-55496cd64626', 'Kharisma Fahrun Nisa''', 'kharismafahrunn@students.undip.ac.id', '$argon2id$v=19$m=65536,t=2,p=1$kwwW0gfAvx3V4EDDlCHv5d9OIo3dQudBJvRqQqyRMyM$HU0bS6IBbwT2tsOkQ8vs00bt3Pnhx9oPmYM1Z/TbiyQ', '2025-05-25 08:28:20.219', '2025-05-25 08:28:20.219', NULL)
ON CONFLICT ("email") DO NOTHING;
INSERT INTO public."User" ("uuid", "name", "email", "password", "createdAt", "updatedAt", "deletedAt") 
VALUES ('01970a0e-3d34-7000-bf98-19ff1748f0f9', 'Muhammad Iman Sasongko', 'muhammadimansasongko@students.undip.ac.id', '$argon2id$v=19$m=65536,t=2,p=1$oFGdin4tBk/YU0cS3c+mqvFW9pKdlSk8UB6tkXszcdc$hUOrTrjpMjFJb9cDW/xdjDeBrt5k0ZYXBcsFK7HkTMI', '2025-05-26 00:46:34.804', '2025-05-26 00:46:34.804', NULL)
ON CONFLICT ("email") DO NOTHING;
INSERT INTO public."User" ("uuid", "name", "email", "password", "createdAt", "updatedAt", "deletedAt") 
VALUES ('01970a0e-3d34-7000-bf98-19ff1748f0f8', 'superadmin', 'superadmin@gmail.com', '$argon2id$v=19$m=65536,t=2,p=1$oFGdin4tBk/YU0cS3c+mqvFW9pKdlSk8UB6tkXszcdc$hUOrTrjpMjFJb9cDW/xdjDeBrt5k0ZYXBcsFK7HkTMI', '2025-05-27 21:54:07.909', NULL, NULL)
ON CONFLICT ("email") DO NOTHING;
INSERT INTO public."User" ("uuid", "name", "email", "password", "createdAt", "updatedAt", "deletedAt") 
VALUES ('01992937-e117-7000-b16c-ae0c37d5a124', 'Dr. Susilo Hariyanto, S.Si, M.Si', 'susilohariyanto@lecturer.undip.ac.id', '$argon2id$v=19$m=65536,t=2,p=1$z2rCgqqxHLKHyp5LxHm9myAgrR8+QRhtc8o2mKt3AFA$Qpcbtq2ziI/JxMBRXXRqhGJ9sWIpCxknqgtkZtv6r9w', '2025-09-08 12:05:52.027', '2025-09-13 09:14:14.108', NULL)
ON CONFLICT ("email") DO NOTHING;
INSERT INTO public."User" ("uuid", "name", "email", "password", "createdAt", "updatedAt", "deletedAt") 
VALUES ('0199294e-a5a0-7000-91b4-f353db68f072', 'Prof. Dr. Heri Sutanto, S.Si., M.Si., F.Med.', 'herisutanto@lecturer.undip.ac.id', '$argon2id$v=19$m=65536,t=2,p=1$oRhZfTPQ4GrjbyHIVpaXnXEK4w75sR6Ecd9JTGurRUI$MVv9BvUbb6lHLUJ8xv9Udc+GI0pvSr93b6vdFwTXVj4', '2025-09-08 12:30:44.128', '2025-09-13 09:22:38.427', NULL)
ON CONFLICT ("email") DO NOTHING;
INSERT INTO public."User" ("uuid", "name", "email", "password", "createdAt", "updatedAt", "deletedAt") 
VALUES ('0196d2d2-6f87-7000-a172-970daee69935', 'Julius Tegar', 'juliustegar@students.undip.ac.id', '$argon2id$v=19$m=65536,t=2,p=1$Y89bIIHHBZrLta7X9jVGijemDAQg8I9Q4OilKKNMTEs$RbOClavgNkvW4cL06H5mpeuj/EdkskWxU+sILMNzjKQ', '2025-05-15 07:22:08.647', '2025-09-08 04:49:09.375', NULL)
ON CONFLICT ("email") DO NOTHING;
INSERT INTO public."User" ("uuid", "name", "email", "password", "createdAt", "updatedAt", "deletedAt") 
VALUES ('0199277a-9299-7000-aded-fb37e316b75a', 'Teja Kusuma', 'tejakusuma98@students.undip.ac.id', '$argon2id$v=19$m=65536,t=2,p=1$JT5TKl4NYHLO6gEhTDtz4NOFTFLNnkwPW6h2rM9311c$YbWIupbTq9/onplZ+Tt3goad1QzvQnDHhvsRxZeGKVs', '2025-09-08 03:59:28.411', '2025-09-08 03:59:28.411', NULL)
ON CONFLICT ("email") DO NOTHING;
INSERT INTO public."User" ("uuid", "name", "email", "password", "createdAt", "updatedAt", "deletedAt") 
VALUES ('01992944-39d3-7000-b751-49fd3c78b8f0', 'Dr. Mukhammad Asy''ari, S.Si., M.Si.', 'mukhammadasyari@lecturer.undip.ac.id', '$argon2id$v=19$m=65536,t=2,p=1$DtpQIePhvplVjshjed3aokJg3Jls0+cC0wnDyXpwTYE$CzyU4KR16aakihXB2QqD4rXdcPZ4HGNzKFfOqw8HyZ4', '2025-09-08 12:19:21.171', '2025-09-08 12:19:21.171', NULL)
ON CONFLICT ("email") DO NOTHING;
INSERT INTO public."User" ("uuid", "name", "email", "password", "createdAt", "updatedAt", "deletedAt") 
VALUES ('01992939-85f2-7000-bc22-372dc91cc0b5', 'Dr. Lucia Ratnasari, S.Si., M.Si.', 'luciaratnasari@lecturer.undip.ac.id', '$argon2id$v=19$m=65536,t=2,p=1$iZh6THrp1gqw6o2D5EoteJMsQzM3Fr13QpWtLbTnuoE$K7DJCCLbDduzYznEAvAwU4w3YK9H6d8Gu4g7k14VdMw', '2025-09-08 12:07:39.762', '2025-09-08 12:07:39.762', NULL)
ON CONFLICT ("email") DO NOTHING;
INSERT INTO public."User" ("uuid", "name", "email", "password", "createdAt", "updatedAt", "deletedAt") 
VALUES ('01992942-2724-7000-ba08-bf241653d5b5', 'Prof. Adi Darmawan, S.Si., M.Si. Ph.D', 'adidarmawan@lecturer.undip.ac.id', '$argon2id$v=19$m=65536,t=2,p=1$oUiFPl+dpOFD/1omnJDjcTzUqmaWFQeT/OPft2wIY1E$tBgqdpDbyfAb1XSuzslZRMi3mkvfbrlXuWvb7cagNRc', '2025-09-08 12:17:05.316', '2025-09-08 12:17:05.316', NULL)
ON CONFLICT ("email") DO NOTHING;
INSERT INTO public."User" ("uuid", "name", "email", "password", "createdAt", "updatedAt", "deletedAt") 
VALUES ('01992948-2ada-7000-85ff-417901e818b4', 'Prof. Drs. Sapto Purnomo Putro, M.Sc, Ph.D', 'saptopurnomoputro@lecturer.undip.ac.id', '$argon2id$v=19$m=65536,t=2,p=1$Q2MB7PXqgxfZ4cJsYRCGOxwCosQodiXNFcKvR6SFqdI$645ZOKbP3vJQzqblgkLnI2Vn1x7Kp0VRWDMu9/xAMSs', '2025-09-08 12:23:39.482', '2025-09-08 12:23:39.482', NULL)
ON CONFLICT ("email") DO NOTHING;
INSERT INTO public."User" ("uuid", "name", "email", "password", "createdAt", "updatedAt", "deletedAt") 
VALUES ('01992949-3f24-7000-8a6c-d4b9cda16fd8', 'Prof. Dr. Dra. Erma Prihastanti, M.Si.', 'ermaprihastanti@lecturer.undip.ac.id', '$argon2id$v=19$m=65536,t=2,p=1$34S9t81GZQSPxerYUDzFIoiJNIuUinsYtGaUxL4mtNw$lipRba1xdJ6EnXR6LQ+PpgGYm0s3jDtXTyuJjbMANCA', '2025-09-08 12:24:50.212', '2025-09-08 12:24:50.212', NULL)
ON CONFLICT ("email") DO NOTHING;
INSERT INTO public."User" ("uuid", "name", "email", "password", "createdAt", "updatedAt", "deletedAt") 
VALUES ('0199294f-8f2d-7000-8787-e2b23fb7af5b', 'Prof. Dr. Eng. Eko Hidayanto, S.Si., M.Si., F.Med.', 'ekohidayanto@lecturer.undip.ac.id', '$argon2id$v=19$m=65536,t=2,p=1$Mj+NgvjX1eXPHxn2pXmWCF0OGcDHb86WP7rPUAMzkpE$PfzXfGCQH9Ui370ZPnNtxDqDTYPonBjW7GkpVkKJGM0', '2025-09-08 12:31:43.917', '2025-09-08 12:31:43.917', NULL)
ON CONFLICT ("email") DO NOTHING;
INSERT INTO public."User" ("uuid", "name", "email", "password", "createdAt", "updatedAt", "deletedAt") 
VALUES ('0199297f-fb64-7000-bc30-1bde52f261b6', 'Arina Amalia Putri, S.Si., M.Si.', 'arinaamaliaputri@lecturer.undip.ac.id', '$argon2id$v=19$m=65536,t=2,p=1$d6hcLE2dAi/UvTmrGMUlIAB+N1XSPtZAcKPOiaZbWHA$r5hShh6zbykG5tjVNKMlwm1tFAyx3uvziudwRhS2ITc', '2025-09-08 13:24:37.348', '2025-09-08 13:24:37.348', NULL)
ON CONFLICT ("email") DO NOTHING;
INSERT INTO public."User" ("uuid", "name", "email", "password", "createdAt", "updatedAt", "deletedAt") 
VALUES ('46ada145-6bd5-4f72-a3f1-8e2220132dad', 'Sandy Kurniawan, S.Kom., M.Kom.', 'sandyk@lecturer.undip.ac.id', '$argon2id$v=19$m=65536,t=2,p=1$x/wyhnKzS+Rq5806Wt6PffrwEQB3I1Sj20SHkFr6fPw$ILQvUeSKilMswBM4nYfMUaVXsHOC1pLiXviFaEhKg2w', '2025-03-10 13:28:47.64', '2025-09-12 23:43:50.139', NULL)
ON CONFLICT ("email") DO NOTHING;
INSERT INTO public."User" ("uuid", "name", "email", "password", "createdAt", "updatedAt", "deletedAt") 
VALUES ('01992c71-d7bd-7000-afca-9c9d0e93cab2', 'Prof. Drs. Gunawan, M.Si., Ph.D', 'gunawan@lecturer.undip.ac.id', '$argon2id$v=19$m=65536,t=2,p=1$qjiJFAWXTxcTLM559P4N6R05ftqq3ai15EmxxDckWSw$FjaxhGtfsop0n7ByrXc/QuDHg2MueW/lVXOIY1EdeDI', '2025-09-09 03:08:02.366', '2025-09-09 03:08:02.366', NULL)
ON CONFLICT ("email") DO NOTHING;
INSERT INTO public."User" ("uuid", "name", "email", "password", "createdAt", "updatedAt", "deletedAt") 
VALUES ('01992c75-b9be-7000-8121-53ec062fc0c2', 'Prof. Dr. Bambang Cahyono, M.S.', 'bambangcahyono@lecturer.undip.ac.id', '$argon2id$v=19$m=65536,t=2,p=1$69iiTRTdJtEoOuwZSGH+iDCGIirZdvT6ydS9ThHloo0$q6LHfl6memo6eAJzy0oaf3pnbv7XuGp/C0iT+6YDha0', '2025-09-09 03:12:16.83', '2025-09-09 03:12:16.83', NULL)
ON CONFLICT ("email") DO NOTHING;
INSERT INTO public."User" ("uuid", "name", "email", "password", "createdAt", "updatedAt", "deletedAt") 
VALUES ('01992c85-e0f8-7000-a3ed-e9ce97366c4e', 'Puspa Hening, S.Pd.,M.Biotech.', 'puspahening@lecturer.undip.ac.id', '$argon2id$v=19$m=65536,t=2,p=1$J/sQX7laezBm5xrJoAq0VRE4kWQk6+c8/xdul+kan9M$dmjq6x4iaBjAHLmecl3J1vGooLq8+tpfbTBG+Fb63OQ', '2025-09-09 03:29:55.448', '2025-09-13 02:08:22.325', NULL)
ON CONFLICT ("email") DO NOTHING;
INSERT INTO public."User" ("uuid", "name", "email", "password", "createdAt", "updatedAt", "deletedAt") 
VALUES ('01992c86-ca2d-7000-8ede-a67f9ce7233d', 'Siti Roswiyah Yulyani, S.Si., M.Biotech.', 'sitiroswiyahyulyani@lecturer.undip.ac.id', '$argon2id$v=19$m=65536,t=2,p=1$QBcHj1Xp0nNjUa4UID130ZThY2vXkxNyk/in+ZPyIDg$IcEkgTtMn6DOQ0OkZaQgQmbJMV00PV9UTnqrZXkzz98', '2025-09-09 03:30:55.149', '2025-09-15 01:28:34.131', NULL)
ON CONFLICT ("email") DO NOTHING;
INSERT INTO public."User" ("uuid", "name", "email", "password", "createdAt", "updatedAt", "deletedAt") 
VALUES ('019957e3-4c82-7000-a5d5-4fac4d112d03', 'Dosen Pembimbing 1, M.Kom', 'tejakusuma98@gmail.com', '$argon2id$v=19$m=65536,t=2,p=1$uQmxsMJAVQvIL/kLY6Afc5A6MqeeoPJCybEWyFoYbz0$pbo16ueElp6CGdmnEVfoJDuMPvkfyC5gKEGwu9JRNIs', '2025-09-17 13:35:38.114', '2025-09-17 13:35:38.114', NULL)
ON CONFLICT ("email") DO NOTHING;
INSERT INTO public."User" ("uuid", "name", "email", "password", "createdAt", "updatedAt", "deletedAt") 
VALUES ('01995827-b65c-7000-a5b2-e2ddb7380215', 'Dosen Pembimbing 2, M.Kom', 'beewithyou29@gmail.com', '$argon2id$v=19$m=65536,t=2,p=1$h1XzMZViJPCcs901dzX6jH2yqHsTDkhwsPZ7e+wPxt4$JTQc0l9CYcpoTsFbGCVG2yJ1nx0uLEKObYDyKu5fgaA', '2025-09-17 14:50:21.66', '2025-09-17 14:50:21.66', NULL)
ON CONFLICT ("email") DO NOTHING;
INSERT INTO public."User" ("uuid", "name", "email", "password", "createdAt", "updatedAt", "deletedAt") 
VALUES ('01992c0f-668d-7000-bb6f-00410f6e9395', 'Pegawai UKT Monitoring', 'ekopriantosm@staff.undip.ac.id', '$argon2id$v=19$m=65536,t=2,p=1$EgIaHOdlduVU3eSdmPMZpHEB75E+8yJnfKuNFOTaavA$zK0+wdOxECAR9NEuUr9p/VyOoXR9z44xAWbc0ihTX2Q', '2025-09-09 01:20:30.861', '2025-09-09 01:20:30.861', NULL)
ON CONFLICT ("email") DO NOTHING;
INSERT INTO public."User" ("uuid", "name", "email", "password", "createdAt", "updatedAt", "deletedAt") 
VALUES ('78440686-a4d4-4a39-a116-5572ccf9aab8', 'Okky Widya Arditya, S.Si.', 'okkywa@staff.undip.ac.id', '$argon2id$v=19$m=65536,t=2,p=1$x/wyhnKzS+Rq5806Wt6PffrwEQB3I1Sj20SHkFr6fPw$ILQvUeSKilMswBM4nYfMUaVXsHOC1pLiXviFaEhKg2w', '2025-01-12 04:06:13.221', '2025-09-21 16:33:50.479', NULL)
ON CONFLICT ("email") DO NOTHING;
INSERT INTO public."User" ("uuid", "name", "email", "password", "createdAt", "updatedAt", "deletedAt") 
VALUES ('0199749c-a70f-7000-88a7-7d7f48821a81', 'Aryela Rachma Davina', 'aryelarachma@students.undip.ac.id', '$argon2id$v=19$m=65536,t=2,p=1$DIZt80rQccmFFFQABopwm2D3yNIyUa0Nq/uVOEuCYUs$zmjkiPLV2pjPcmCpAqLlHId7RjfOb59ZsMyWNcXMYBo', '2025-09-23 03:27:27.503', '2025-09-23 03:27:27.503', NULL)
ON CONFLICT ("email") DO NOTHING;
INSERT INTO public."User" ("uuid", "name", "email", "password", "createdAt", "updatedAt", "deletedAt") 
VALUES ('5bccbc89-7fa6-4a3a-a880-be6649244ca3', 'Umi Arbiati, S.Kom.', 'umiarbiati@staff.undip.ac.id', '$argon2id$v=19$m=65536,t=2,p=1$x/wyhnKzS+Rq5806Wt6PffrwEQB3I1Sj20SHkFr6fPw$ILQvUeSKilMswBM4nYfMUaVXsHOC1pLiXviFaEhKg2w', '2025-01-12 04:06:13.221', '2025-09-21 17:55:38.308', NULL)
ON CONFLICT ("email") DO NOTHING;
INSERT INTO public."User" ("uuid", "name", "email", "password", "createdAt", "updatedAt", "deletedAt") 
VALUES ('0199755e-f16a-7000-a1c7-9ddc7e583d48', 'Sasmita Melinda', 'sasmitamelinda@students.undip.ac.id', '$argon2id$v=19$m=65536,t=2,p=1$WYpQ3L230Kzj6m57sEjLCLDzB+kImzURwPzzPzT8WfI$BhwzbDumIQJiyQ6cuFcEReQ7zxcdlJIDv4bOxPwnc3U', '2025-09-23 06:59:40.522', '2025-09-23 06:59:40.522', NULL)
ON CONFLICT ("email") DO NOTHING;
INSERT INTO public."User" ("uuid", "name", "email", "password", "createdAt", "updatedAt", "deletedAt") 
VALUES ('019957b7-bd0a-7000-a87a-56028fea4feb', 'Teja Kusuma, M.Kom', 'office.tejkus@gmail.com', '$argon2id$v=19$m=65536,t=2,p=1$PTNXevPI0miKgldiuHV76fA0ZAe/aiXubab11YVgJo0$ttXYiaopfPGXU8Wo1r92itq6UT99hMtVkoyJgllCkgM', '2025-09-17 12:48:03.338', '2025-09-22 02:44:13.972', NULL)
ON CONFLICT ("email") DO NOTHING;
INSERT INTO public."User" ("uuid", "name", "email", "password", "createdAt", "updatedAt", "deletedAt") 
VALUES ('b532747d-df37-44b2-b1b8-065352854f29', 'Dr. Indra Waspada, S.T., M.TI', 'indrawaspada@lecturer.undip.ac.id', '$argon2id$v=19$m=65536,t=2,p=1$x/wyhnKzS+Rq5806Wt6PffrwEQB3I1Sj20SHkFr6fPw$ILQvUeSKilMswBM4nYfMUaVXsHOC1pLiXviFaEhKg2w', '2025-03-13 06:22:22.035', '2025-09-22 07:33:49.6', NULL)
ON CONFLICT ("email") DO NOTHING;
INSERT INTO public."User" ("uuid", "name", "email", "password", "createdAt", "updatedAt", "deletedAt") 
VALUES ('01997652-9d78-7000-98e0-0263efb1a7a9', 'Najat Adzkiya Nuha', 'najatadzkiyanuha@students.undip.ac.id', '$argon2id$v=19$m=65536,t=2,p=1$l/hOIcHxrJ9o/JpnV2f4IczyWA9RUzgTaOW1i4pk4nI$nmv+9HTItHAE/bp5AyEmzLuxY2VkBFwaKsNSHVWuqxM', '2025-09-23 11:25:49.816', '2025-09-23 11:25:49.816', NULL)
ON CONFLICT ("email") DO NOTHING;
INSERT INTO public."User" ("uuid", "name", "email", "password", "createdAt", "updatedAt", "deletedAt") 
VALUES ('01997979-a775-7000-9c02-ce1e36de78ce', 'Dr. Sri Pujiyanto, S.Si., M.Si.', 'spujiyanto@lecturer.undip.ac.id', '$argon2id$v=19$m=65536,t=2,p=1$DOgnv9sh+s555W7miniwePQcHI4N0ouxZHctM9fW2mU$lIMaFbjxKQ7IDvlVWZEV7X7jxnPOaGeA1NrgyYpZH+c', '2025-09-24 02:07:19.925', '2025-09-24 02:07:19.925', NULL)
ON CONFLICT ("email") DO NOTHING;
INSERT INTO public."User" ("uuid", "name", "email", "password", "createdAt", "updatedAt", "deletedAt") 
VALUES ('01997983-59ee-7000-931a-4d52502d26b8', 'Naira Fayyaza Ramadhani', 'nairafayyazar@students.undip.ac.id', '$argon2id$v=19$m=65536,t=2,p=1$lUk6IQ7H5/gpUELQmVcffhuzuE7Yz7NoXaCppyFzS+I$ZC/XwA2ruF3/RKJ2N8xa3B9ZhhDK3hTTcgMM52sNMA0', '2025-09-24 02:17:55.438', '2025-09-24 02:17:55.438', NULL)
ON CONFLICT ("email") DO NOTHING;
INSERT INTO public."User" ("uuid", "name", "email", "password", "createdAt", "updatedAt", "deletedAt") 
VALUES ('01997989-e1f8-7000-a8c6-4dc27eb6b746', 'Muhammad Fikri Julian Nugroho', 'fikrijulian@students.undip.ac.id', '$argon2id$v=19$m=65536,t=2,p=1$0h8GN/EJqk7ywsQe9XaH3lYm6ioR0sAvHvvSVYm+q+I$lkBhmxlkpjFRDXXv3FV0OBmUt1xtxvTCRuyb3HjIO5A', '2025-09-24 02:25:03.48', '2025-09-24 02:25:03.48', NULL)
ON CONFLICT ("email") DO NOTHING;
INSERT INTO public."User" ("uuid", "name", "email", "password", "createdAt", "updatedAt", "deletedAt") 
VALUES ('019979d1-3668-7000-810f-a6595e556980', 'Satriawan Rasyid Purnama', 'satriawanrasyidp@lecturer.undip.ac.id', '$argon2id$v=19$m=65536,t=2,p=1$SRtEZnfMKlHZSvlOmBzJc+m2QtagcInW2CFgqS4ecZY$KJcXkfQ6PX1vq3t2WQAKU32ucHqCPWHhBnmu3AGBJuc', '2025-09-24 03:42:58.152', '2025-09-24 03:42:58.152', NULL)
ON CONFLICT ("email") DO NOTHING;
INSERT INTO public."User" ("uuid", "name", "email", "password", "createdAt", "updatedAt", "deletedAt") 
VALUES ('019979e9-71e5-7000-89c5-2b4551206a6c', 'Bintang Vandini', 'bintangvandini@students.undip.ac.id', '$argon2id$v=19$m=65536,t=2,p=1$E5CI9ebci8UfsyVqWJgkovfzSvsP5log3+VyXNETuqw$IzgQxOUWzwY9GEdwdlv+FcOIkCZznBD8nzkA43yzxDM', '2025-09-24 04:09:26.245', '2025-09-24 04:09:26.245', NULL)
ON CONFLICT ("email") DO NOTHING;
INSERT INTO public."User" ("uuid", "name", "email", "password", "createdAt", "updatedAt", "deletedAt") 
VALUES ('019979ea-2cc8-7000-b85c-b63069fa4338', 'Moch. Fandi Ansori', 'mochfandiansori@lecturer.undip.ac.id', '$argon2id$v=19$m=65536,t=2,p=1$2YX53YvLSyTqJ7C2fPaomXqolCwSBQ3Sd0M1OM/QoLQ$yF/XOtK7EQhsGj/5m8uOj0DOitLbcvlFF0dj422ICbM', '2025-09-24 04:10:14.088', '2025-09-24 04:10:14.088', NULL)
ON CONFLICT ("email") DO NOTHING;
INSERT INTO public."User" ("uuid", "name", "email", "password", "createdAt", "updatedAt", "deletedAt") 
VALUES ('019979f0-9f0e-7000-99ef-26abbb176a09', 'Hasbi Yasin', 'hasbiyasin@lecturer.undip.ac.id', '$argon2id$v=19$m=65536,t=2,p=1$miDpG6LukC7X3H7QWIOOujZJvvHLQdZQ8/JlNGpVyRI$azf15hxg5RUmlL1pzCwVCxKUDL9sHWiLNnKfdgCx/G8', '2025-09-24 04:17:16.559', '2025-09-24 04:17:16.559', NULL)
ON CONFLICT ("email") DO NOTHING;
INSERT INTO public."User" ("uuid", "name", "email", "password", "createdAt", "updatedAt", "deletedAt") 
VALUES ('01997a0b-2bfc-7000-983c-1200ece44330', 'Musauwir Ikhfar', 'musauwirikhfar@students.undip.ac.id', '$argon2id$v=19$m=65536,t=2,p=1$cBK0lAsapoFAephSUyb61ulVHG+ByzM6Bnf1zN19f4A$wl8h4vpmBRyJfwnJZLdB33t9FWsgiYZI1+6HRn+6itw', '2025-09-24 04:46:16.572', '2025-09-24 04:46:16.572', NULL)
ON CONFLICT ("email") DO NOTHING;
INSERT INTO public."User" ("uuid", "name", "email", "password", "createdAt", "updatedAt", "deletedAt") 
VALUES ('01997a27-348d-7000-8a0a-843b54648c60', 'Nabila Amalia Izaaz Aanisa', 'nabilamaliaia@students.undip.ac.id', '$argon2id$v=19$m=65536,t=2,p=1$CG1YKWbp3lgbXCMZkPhMaNotiul/ruJjjlptxClZuaY$olg0gR9HEzTACXadyIIInor1XJMIjKtIArkCulyL7oE', '2025-09-24 05:16:53.773', '2025-09-24 05:16:53.773', NULL)
ON CONFLICT ("email") DO NOTHING;
INSERT INTO public."User" ("uuid", "name", "email", "password", "createdAt", "updatedAt", "deletedAt") 
VALUES ('01997a2e-9946-7000-8034-50c0cbbaf6c0', 'Muhammad Yudha Nugraha', 'muhammadyudhanugraha@students.undip.ac.id', '$argon2id$v=19$m=65536,t=2,p=1$/GJeKtFnjsfpyhtLvS2jLTgMYFc4Jwz0JujI6fYFgPk$2KAbidyxWm9qsnn2bg46eKNwmm16p1IKkGJvgQL7gzg', '2025-09-24 05:24:58.31', '2025-09-24 05:24:58.31', NULL)
ON CONFLICT ("email") DO NOTHING;
INSERT INTO public."User" ("uuid", "name", "email", "password", "createdAt", "updatedAt", "deletedAt") 
VALUES ('01997c20-6e1a-7000-869f-ed859d9c3e2b', 'Erlangga Daffa Haidar Hermawan', 'erlanggadaffa@students.undip.ac.id', '$argon2id$v=19$m=65536,t=2,p=1$r2SHrxzIarGiRjXj1dQekawfR3jDgTOJL8abQmHHamA$SXQW2WrLuO9OpwxBOfU3Cfp3lIQURXtzQeipWXnzXkU', '2025-09-24 14:28:44.186', '2025-09-24 14:28:44.186', NULL)
ON CONFLICT ("email") DO NOTHING;
INSERT INTO public."User" ("uuid", "name", "email", "password", "createdAt", "updatedAt", "deletedAt") 
VALUES ('01997e80-69f4-7000-8f03-a483c6589cc2', 'Marirotul Aisaroh', 'marirotulaisaroh@students.undip.ac.id', '$argon2id$v=19$m=65536,t=2,p=1$6+exyFcSodzZ9pHxFSw9n2sDPJtBCqxFxQQieAXRc/M$l1uA2rNfBJnWf3Zfolvn6O6KZwJPaQd67UEsuceGe88', '2025-09-25 01:32:49.012', '2025-09-25 01:32:49.012', NULL)
ON CONFLICT ("email") DO NOTHING;
INSERT INTO public."User" ("uuid", "name", "email", "password", "createdAt", "updatedAt", "deletedAt") 
VALUES ('01997f41-6774-7000-a2ec-cc15eedc2863', 'Nur Mardiani', 'nurmardiani@students.undip.ac.id', '$argon2id$v=19$m=65536,t=2,p=1$uyUkLErsAYp5gKoqm3F7t5GDAT8GNLWVT34L5tFfFf8$MwjED9felNt8m/R9sf0zTy05DlKKf2M39Gz5UvZ3npY', '2025-09-25 05:03:36.82', '2025-09-25 05:03:36.82', NULL)
ON CONFLICT ("email") DO NOTHING;
INSERT INTO public."User" ("uuid", "name", "email", "password", "createdAt", "updatedAt", "deletedAt") 
VALUES ('01998034-a81c-7000-b4d9-735a4c44c8f4', 'Revina Natasya', 'revinanatasya@students.undip.ac.id', '$argon2id$v=19$m=65536,t=2,p=1$X5pOWmdhPEIZdF7hgJSC56M7jQ/2Gs47s2aPvz6B/08$vLpf6Uxd91lBziQ2/TokjL14RayHw1EUhFJlo2KEbtA', '2025-09-25 09:29:18.62', '2025-09-25 09:29:18.62', NULL)
ON CONFLICT ("email") DO NOTHING;
INSERT INTO public."User" ("uuid", "name", "email", "password", "createdAt", "updatedAt", "deletedAt") 
VALUES ('0199831f-d537-7000-85f2-29b2641ef3e9', 'Naelatus Syifa Anis Syafira', 'naelatussyifaanissya@students.undip.ac.id', '$argon2id$v=19$m=65536,t=2,p=1$cRmNiN1vhaRontrmN4mv72TZ9TKwKMp1+rJM47ki1tA$Ni3frqL5B3GII2FNOcla4bII0snsUaYSrWuYdgzcJTM', '2025-09-25 23:05:25.559', '2025-09-25 23:05:25.559', NULL)
ON CONFLICT ("email") DO NOTHING;
INSERT INTO public."User" ("uuid", "name", "email", "password", "createdAt", "updatedAt", "deletedAt") 
VALUES ('019993dd-4496-7000-b80c-290c8e9e8762', 'Muhammad Abdun Nur', 'muhammadabdunnur@students.undip.ac.id', '$argon2id$v=19$m=65536,t=2,p=1$qy/NGweV9mqTirIQfY/ucj7h3+f5cmIxncthi+hIZSM$uxEnhIG6RZY3eM3r+QmlUINEgBlFvELVQdcGTLUg92s', '2025-09-29 05:06:15.831', '2025-09-29 05:06:15.831', NULL)
ON CONFLICT ("email") DO NOTHING;
INSERT INTO public."User" ("uuid", "name", "email", "password", "createdAt", "updatedAt", "deletedAt") 
VALUES ('01999592-a979-7000-bdde-650e9711f6a4', 'Raras Anggi Nastiti', 'rarasangginastiti@students.undip.ac.id', '$argon2id$v=19$m=65536,t=2,p=1$AQNsfEpcwLDbqYdUcN241//4Wq2L5FfmUp1oYp0WDfA$9SnWz5gYTUg7LVFGbWq3WHQWsQsi94qzANo+LhnIrpM', '2025-09-29 13:04:00.889', '2025-09-29 13:04:00.889', NULL)
ON CONFLICT ("email") DO NOTHING;
INSERT INTO public."User" ("uuid", "name", "email", "password", "createdAt", "updatedAt", "deletedAt") 
VALUES ('01999977-74f4-7000-93bf-bee3f96268ea', 'Ladya Kalascha', 'ladyakalascha@students.undip.ac.id', '$argon2id$v=19$m=65536,t=2,p=1$9PXQp+f4RjMBs/NLRE65celUwePGvzuTf6u32hUAPks$8NONp6wxKPvScymwvXfrVRALMlLIKvri5rOyu2SHQKg', '2025-09-30 07:12:46.836', '2025-09-30 07:12:46.836', NULL)
ON CONFLICT ("email") DO NOTHING;
INSERT INTO public."User" ("uuid", "name", "email", "password", "createdAt", "updatedAt", "deletedAt") 
VALUES ('01992950-89c4-7000-9186-1c2fd0384980', 'Prof. Dr. Drs. Tarno, M.Si.', 'tarno@lecturer.undip.ac.id', '$argon2id$v=19$m=65536,t=2,p=1$XPA13pXLlfT6+WR7Hv/Jod+zUpPnSM+b0TONQyyePQ8$0f9eSOr2sa/beryQgp3cHbj6mlTHadxMmEMhgXnOYwA', '2025-09-08 12:32:48.068', '2025-10-01 02:38:54.266', NULL)
ON CONFLICT ("email") DO NOTHING;
INSERT INTO public."User" ("uuid", "name", "email", "password", "createdAt", "updatedAt", "deletedAt") 
VALUES ('0199a02f-cb60-7000-a621-b9b440ee0974', 'Habibi Hibatullah', 'habibihibatullah@students.undip.ac.id', '$argon2id$v=19$m=65536,t=2,p=1$OwDGeVtqbnJaZHkcc54X0VbiQLYdat7HzorDZuCzqYg$43YKADPA64bdI9AHWbrncBa70+LXRdFlnlig8VukHvY', '2025-10-01 14:31:50.88', '2025-10-01 14:31:50.88', NULL)
ON CONFLICT ("email") DO NOTHING;
INSERT INTO public."User" ("uuid", "name", "email", "password", "createdAt", "updatedAt", "deletedAt") 
VALUES ('0199a89e-d400-7000-b494-cc0ed6159ea3', 'Givandra Haikal Adjie', 'givhaikal@students.undip.ac.id', '$argon2id$v=19$m=65536,t=2,p=1$qlMAnRRbi4r2zY+hGmgskwl/YTJtFcHBTQqJAKh21kg$lPfPbRUUDqYBenpTHW0j56W31Md0riZPO86HbrTLLsM', '2025-10-03 05:50:05.312', '2025-10-03 05:50:05.312', NULL)
ON CONFLICT ("email") DO NOTHING;
