// prisma/seed.ts
import { PrismaClient, Status } from '@prisma/client';

const prisma = new PrismaClient();

// ✅ SPPS Schema JSON
const SPPS_SCHEMA = {
  id: "spps",
  nama_surat: "Surat Pernyataan Perkembangan Skripsi/Tugas Akhir",
  description: "Surat pernyataan untuk dokumentasi kemajuan skripsi/tugas akhir mahasiswa",
  fields: {
    data_mahasiswa: {
      nim: { type: "string", required: true, source: "auto_fill_from_session" },
      nama: { type: "string", required: true, source: "auto_fill_from_session" },
      prodi: { type: "string", required: true, source: "auto_fill_from_session" }
    },
    data_skripsi: {
      judul_skripsi: { 
        type: "text", 
        required: true, 
        max_length: 500, 
        placeholder: "Masukkan judul skripsi/tugas akhir" 
      },
      semester_pengambilan: {
        type: "select",
        required: true,
        options: ["Ganjil 2024/2025", "Genap 2024/2025", "Ganjil 2025/2026"],
        placeholder: "Pilih semester pengambilan skripsi"
      },
      target_lulus: {
        type: "select",
        required: true,
        options: ["Ganjil 2024/2025", "Genap 2024/2025", "Ganjil 2025/2026", "Genap 2025/2026"],
        placeholder: "Target semester kelulusan"
      },
      persentase_kemajuan: {
        type: "number",
        required: true,
        min: 0,
        max: 100,
        suffix: "%",
        placeholder: "Persentase kemajuan skripsi"
      }
    },
    dosen_pembimbing: {
      dosen_pembimbing_1: {
        type: "user_select",
        required: true,
        role_filter: "dosen_pembimbing",
        placeholder: "Pilih dosen pembimbing 1"
      },
      dosen_pembimbing_2: {
        type: "user_select",
        required: true,
        role_filter: "dosen_pembimbing",
        placeholder: "Pilih dosen pembimbing 2"
      }
    },
    lampiran_pendukung: {
      krs_semester_ini: {
        type: "file",
        required: true,
        accept: "application/pdf",
        max_size: "5MB",
        description: "KRS semester saat ini"
      },
      draft_skripsi: {
        type: "file",
        required: false,
        accept: "application/pdf,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document",
        max_size: "10MB",
        description: "Draft skripsi/bab yang sudah diselesaikan"
      }
    }
  },
  workflow: {
    description: "Workflow untuk persetujuan surat pernyataan perkembangan skripsi",
    steps: [
      {
        step: 1,
        name: "submission",
        description: "Mahasiswa submit form",
        actor: "mahasiswa",
        action: "create_surat_masuk",
        auto_progress: {
          status: "MENUNGGU_VERIFIKASI_DOSEN_PEMBIMBING",
          create_multiple: true,
          targets: ["dosen_pembimbing_1", "dosen_pembimbing_2"]
        }
      },
      {
        step: 2,
        name: "dosen_pembimbing_approval",
        description: "Approval kedua dosen pembimbing",
        actor: "dosen_pembimbing",
        required_signature: true,
        actions: {
          approve: {
            next_status: "DISETUJUI_DOSEN_PEMBIMBING",
            require_signature_id: true,
            check_completion: "both_dosen_approved"
          },
          reject: {
            next_status: "DITOLAK_DOSEN_PEMBIMBING",
            end_workflow: true
          },
          request_revision: {
            next_status: "PERLU_DIREVISI_DOSEN_PEMBIMBING",
            back_to_step: 1
          }
        }
      },
      {
        step: 3,
        name: "completed",
        description: "Surat siap diunduh",
        actor: "system",
        auto_trigger: {
          condition: "both_dosen_approved",
          create_surat_keluar: {
            template: "surat_pernyataan_perkembangan_skripsi",
            include_signatures: true
          }
        }
      }
    ]
  },
  validation: {
    required_fields: [
      "judul_skripsi", "semester_pengambilan", "target_lulus", 
      "persentase_kemajuan", "dosen_pembimbing_1", "dosen_pembimbing_2"
    ],
    business_rules: [
      {
        rule: "dosen_pembimbing_different",
        condition: "dosen_pembimbing_1 !== dosen_pembimbing_2",
        error_message: "Dosen pembimbing 1 dan 2 harus berbeda"
      },
      {
        rule: "persentase_valid",
        condition: "persentase_kemajuan >= 0 && persentase_kemajuan <= 100",
        error_message: "Persentase kemajuan harus antara 0-100%"
      }
    ]
  }
};

async function main() {
  console.log('🌱 Starting SPPS seeding process...');

  try {
    // ✅ 1. CREATE ROLE "Dosen Pembimbing" IF NOT EXISTS
    console.log('📝 Creating Dosen Pembimbing role...');
    const dosenPembimbingRole = await prisma.role.upsert({
      where: { nama: 'Dosen Pembimbing' },
      update: {},
      create: {
        nama: 'Dosen Pembimbing',
        createdAt: new Date(),
      },
    });
    console.log(`✅ Role created/found: ${dosenPembimbingRole.nama} (ID: ${dosenPembimbingRole.id})`);

    // ✅ 2. CREATE MASTER SURAT SPPS IF NOT EXISTS
    console.log('📄 Creating Master Surat SPPS...');
    const masterSuratSPPS = await prisma.masterSurat.upsert({
      where: { id: 'spps' },
      update: {
        schema: JSON.stringify(SPPS_SCHEMA),
        updatedAt: new Date(),
      },
      create: {
        id: 'spps',
        nama_surat: 'Surat Pernyataan Perkembangan Skripsi/Tugas Akhir',
        schema: JSON.stringify(SPPS_SCHEMA),
        createdAt: new Date(),
      },
    });
    console.log(`✅ Master Surat SPPS created/updated: ${masterSuratSPPS.nama_surat}`);

    // ✅ 3. FIND EXISTING DOSEN AND ASSIGN DOSEN PEMBIMBING ROLE
    console.log('👨‍🏫 Finding existing dosen...');
    const existingDosen = await prisma.user.findMany({
      where: {
        deletedAt: null,
        Pegawai: {
          jabatan: {
            in: ['Dosen Tetap', 'Guru Besar', 'Lektor', 'Lektor Kepala', 'Asisten Ahli', 'Dosen', 'Profesor']
          },
          deletedAt: null,
        },
      },
      include: {
        Pegawai: true,
        HakAkses: {
          include: { roleRef: true }
        }
      },
      take: 10, // Limit to first 10 dosen
    });

    console.log(`👥 Found ${existingDosen.length} existing dosen`);

    // ✅ 4. ASSIGN DOSEN PEMBIMBING ROLE TO EXISTING DOSEN
    let assignedCount = 0;
    for (const dosen of existingDosen) {
      // Check if already has Dosen Pembimbing role
      const hasRole = dosen.HakAkses.some(hakAkses => 
        hakAkses.roleRef.nama === 'Dosen Pembimbing'
      );

      if (!hasRole) {
        await prisma.hakAkses.create({
          data: {
            uuid: dosen.uuid,
            role: dosenPembimbingRole.id,
            createdAt: new Date(),
          },
        });
        assignedCount++;
        console.log(`✅ Assigned Dosen Pembimbing role to: ${dosen.name}`);
      }
    }
    console.log(`📋 Assigned role to ${assignedCount} dosen`);

    // ✅ 5. CREATE SAMPLE SIGNATURES FOR DOSEN PEMBIMBING
    console.log('✍️ Creating sample signatures...');
    const dosenPembimbing = await prisma.user.findMany({
      where: {
        deletedAt: null,
        HakAkses: {
          some: {
            roleRef: {
              nama: 'Dosen Pembimbing'
            }
          }
        }
      },
      include: {
        Pegawai: true,
        TandaTangan: true,
      },
      take: 8,
    });

    let signatureCount = 0;
    for (const dosen of dosenPembimbing) {
      // Check if already has signature
      const hasSignature = dosen.TandaTangan.some(tt => 
        tt.jabatan === 'Dosen Pembimbing' && tt.deletedAt === null
      );

      if (!hasSignature) {
        const signatureUrl = `/uploads/signatures/${dosen.name.toLowerCase().replace(/[^a-z0-9]/g, '-')}-signature.png`;
        
        await prisma.tandaTangan.create({
          data: {
            uuid_user: dosen.uuid,
            nama_lengkap: dosen.name,
            jabatan: 'Dosen Pembimbing',
            signature_url: signatureUrl,
            is_active: true,
            createdAt: new Date(),
          },
        });
        signatureCount++;
        console.log(`✅ Created signature for: ${dosen.name}`);
      }
    }
    console.log(`✍️ Created ${signatureCount} signatures`);

    // ✅ 6. CREATE SAMPLE SPPS SUBMISSION FOR TESTING
    console.log('📝 Creating sample SPPS submission...');
    
    // Get sample mahasiswa
    const sampleMahasiswa = await prisma.mahasiswa.findFirst({
      where: { deletedAt: null },
      include: { user: true },
    });

    if (!sampleMahasiswa) {
      console.log('⚠️ No mahasiswa found for sample submission');
    } else {
      // Get 2 dosen pembimbing for sample
      const sampleDosenPembimbing = await prisma.user.findMany({
        where: {
          deletedAt: null,
          HakAkses: {
            some: {
              roleRef: { nama: 'Dosen Pembimbing' }
            }
          }
        },
        take: 2,
      });

      if (sampleDosenPembimbing.length >= 2) {
        // Check if sample SPPS already exists
        const existingSPPS = await prisma.suratMahasiswa.findFirst({
          where: { tipe_suratId: 'spps' }
        });

        if (!existingSPPS) {
          const sampleInformation = {
            data_skripsi: {
              judul_skripsi: 'Implementasi Sistem E-Office untuk Manajemen Surat Mahasiswa',
              semester_pengambilan: 'Ganjil 2024/2025',
              target_lulus: 'Genap 2024/2025',
              persentase_kemajuan: '80'
            },
            dosen_pembimbing: {
              dosen_pembimbing_1: sampleDosenPembimbing[0].uuid,
              dosen_pembimbing_2: sampleDosenPembimbing[1].uuid
            }
          };

          const sppsSubmission = await prisma.suratMahasiswa.create({
            data: {
              uuid_mahasiswa: sampleMahasiswa.uuid,
              nim_mahasiswa: sampleMahasiswa.nim || 'SAMPLE_NIM',
              tanggal_pengajuan: new Date(),
              tipe_suratId: 'spps',
              status: Status.MENUNGGU_VERIFIKASI_DOSEN_PEMBIMBING,
              keterangan_surat: 'Sample surat pernyataan perkembangan skripsi untuk testing',
              information: JSON.stringify(sampleInformation),
              createdAt: new Date(),
            },
          });

          console.log(`✅ Created sample SPPS submission: ID ${sppsSubmission.id}`);

          // ✅ 7. CREATE PROGRESS ENTRIES FOR SAMPLE SPPS
          console.log('📊 Creating progress entries...');
          
          const progressEntries = sampleDosenPembimbing.map((dosen, index) => ({
            id_surat: sppsSubmission.id,
            roleId: dosenPembimbingRole.id,
            uuidTujuan: dosen.uuid,
            keterangan: `Menunggu verifikasi dosen pembimbing: ${dosen.name}`,
            status: Status.MENUNGGU_VERIFIKASI_DOSEN_PEMBIMBING,
            tanggal: new Date(),
            createdAt: new Date(),
          }));

          await prisma.progress.createMany({
            data: progressEntries,
            skipDuplicates: true,
          });

          console.log(`📊 Created ${progressEntries.length} progress entries`);
        } else {
          console.log('ℹ️ Sample SPPS submission already exists');
        }
      } else {
        console.log('⚠️ Need at least 2 dosen pembimbing for sample submission');
      }
    }

    // ✅ 8. SUMMARY
    console.log('\n🎉 SEEDING COMPLETED!');
    console.log('=====================================');
    
    const summary = {
      roles: await prisma.role.count({ where: { nama: 'Dosen Pembimbing' }}),
      masterSurat: await prisma.masterSurat.count({ where: { id: 'spps' }}),
      signatures: await prisma.tandaTangan.count({ where: { jabatan: 'Dosen Pembimbing' }}),
      dosenPembimbing: await prisma.hakAkses.count({
        where: {
          roleRef: { nama: 'Dosen Pembimbing' }
        }
      }),
      sppSubmissions: await prisma.suratMahasiswa.count({ where: { tipe_suratId: 'spps' }}),
      progressEntries: await prisma.progress.count({
        where: {
          surat: { tipe_suratId: 'spps' }
        }
      }),
    };

    console.log('📊 Summary:');
    console.log(`   - Dosen Pembimbing roles: ${summary.roles}`);
    console.log(`   - Master Surat SPPS: ${summary.masterSurat}`);
    console.log(`   - Signatures created: ${summary.signatures}`);
    console.log(`   - Users with Dosen Pembimbing role: ${summary.dosenPembimbing}`);
    console.log(`   - Sample SPPS submissions: ${summary.sppSubmissions}`);
    console.log(`   - Progress entries: ${summary.progressEntries}`);

    // ✅ 9. SHOW SAMPLE DOSEN PEMBIMBING WITH SIGNATURES
    const dosenWithSignatures = await prisma.user.findMany({
      where: {
        deletedAt: null,
        HakAkses: {
          some: {
            roleRef: { nama: 'Dosen Pembimbing' }
          }
        }
      },
      include: {
        TandaTangan: {
          where: { 
            jabatan: 'Dosen Pembimbing',
            deletedAt: null 
          }
        },
        Pegawai: true,
      },
      take: 10,
    });

    console.log('\n👨‍🏫 Dosen Pembimbing dengan Signature:');
    dosenWithSignatures.forEach(dosen => {
      const hasSignature = dosen.TandaTangan.length > 0;
      console.log(`   - ${dosen.name} (${dosen.email}) - ${hasSignature ? '✅ Has Signature' : '❌ No Signature'}`);
    });

  } catch (error) {
    console.error('❌ Error during seeding:', error);
    throw error;
  }
}

main()
  .then(async () => {
    await prisma.$disconnect();
    console.log('✅ Database connection closed');
  })
  .catch(async (e) => {
    console.error('❌ Seeding failed:', e);
    await prisma.$disconnect();
    process.exit(1);
  });