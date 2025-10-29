const projects = [
  {
    title: "Juara 1 Cerdas Cermat UNDIP",
    img: "CCI undip.jpg",
    desc: "Saya pernah mengikuti lomba cerdas cermat islam yang diadakan oleh Universitas Diponegoro tahun 2023 dan berhasil menjadi juara 1.",
  },
  {
    title: "JUMBARA 2023",
    img: "jumbara.jpg",
    desc: "Saya pernah mengikuti lomba Pertolongan Pertama yang diadakan oleh PMI Kota Semarang dalam acara JUMBARA 2023 dan berhasil mendapat juara 2.",
  },
  {
    title: "Lomba Pertolongan Pertama di UNISSULA",
    img: "unissula.jpg",
    desc: "Saya pernah mengikuti lomba Pertolongan Pertama yang diadakan oleh KSR UNISSULA dan berhasil mendapat juara 2, serta pernah beberapa kali mengikuti lomba Pertolongan Pertama lainnya.",
  },
  {
    title: "Kepanitiaan dalam Event dan Acara di Sekolah",
    img: "panitia.jpg",
    desc: "Saya pernah beberapa kali tergabung dalam kepanitiaan untuk mengadakan event-event, kebanyakan event PMR. Saya pernah menjadi sekretaris,bendahara,ketua panitia, dan yang paling sering menjadi sie acara.",
  },
  {
    title: "Peserta Tari Saman",
    img: "saman.jpg",
    desc: "Saya pernah ikut menjadi penari saman untuk 2 tahun berturut-turut saat diadakan kelulusan kelas 12 dan menggunakan tari saman sebagai pembuka acara / sambutan bagi para tamu.",
  },
];

const projectSection = document.getElementById("projects");

projects.forEach((project) => {
  const card = document.createElement("div");
  card.className =
    "bg-white p-6 rounded-2xl shadow-lg hover:shadow-2xl transition";

  card.innerHTML = `
    <img src="${project.img}" alt="${project.title}" class="w-full h-48 object-cover rounded-xl mb-4 shadow-md">
    <h3 class="text-2xl font-bold text-pink-700 mb-2">${project.title}</h3>
    <p class="text-gray-600">${project.desc}</p>
  `;

  projectSection.appendChild(card);
});
