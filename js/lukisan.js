import * as THREE from 'three';
import { M } from './config.js';
import { scene } from './state.js';

/* ---------- 3 lukisan ---------- */
export function buildMonaLisa() {
  const loader = new THREE.TextureLoader();

  const paintings = [
    {
      image: './assets/Monalisa.jpeg',
      title: 'Mona Lisa',
      artist: 'Leonardo da Vinci',
      description: 'Mona Lisa merupakan lukisan karya Leonardo da Vinci yang diperkirakan dibuat pada awal abad ke-16. Karya ini menampilkan potret seorang perempuan dengan ekspresi wajah yang tenang dan senyum yang kerap dianggap misterius. Da Vinci menggunakan teknik sfumato, yaitu perpaduan warna dan bayangan secara halus sehingga batas antara bentuk terlihat lembut dan alami. Latar belakang berupa lanskap berliku menambah kedalaman ruang pada komposisi. Mona Lisa menjadi salah satu karya paling dikenal dalam sejarah seni Renaisans karena pengamatan anatomi, pencahayaan, dan penggambaran karakter yang sangat cermat.',
      x: M(785),
      z: M(28) + 0.186,
      rotation: 0
    },
    {
      image: './assets/Girl With a Pearl Earring.jpeg',
      title: 'Girl with a Pearl Earring',
      artist: 'Johannes Vermeer',
      description: 'Girl with a Pearl Earring merupakan lukisan karya Johannes Vermeer yang dibuat sekitar tahun 1665. Karya ini menampilkan seorang perempuan muda yang menoleh ke arah penonton dengan mengenakan kain penutup kepala berwarna biru dan kuning serta anting mutiara besar. Vermeer memanfaatkan kontras antara latar belakang gelap dan cahaya yang jatuh pada wajah untuk menonjolkan sosok utama. Sapuan warna yang lembut membuat kulit, kain, dan kilau mutiara tampak hidup. Lukisan ini sering disebut sebagai potret karakter karena ekspresinya yang terbuka dan pose yang terasa spontan.',
      x: M(890),
      z: M(28) + 0.186,
      rotation: 0
    },
    {
      image: './assets/Self-Portrait.jpeg',
      title: 'Self-Portrait',
      artist: 'Vincent van Gogh',
      description: 'Self-Portrait merupakan salah satu potret diri Vincent van Gogh yang memperlihatkan sang seniman sedang memandang ke arah penonton. Van Gogh menggunakan sapuan kuas pendek dan berulang untuk membentuk wajah, pakaian, serta latar belakang. Perpaduan warna yang kuat dan garis-garis berirama menciptakan kesan gerak pada permukaan lukisan. Karya potret dirinya menjadi sarana bagi Van Gogh untuk mengeksplorasi ekspresi, kondisi batin, dan identitas artistiknya. Lukisan ini juga memperlihatkan ciri khas gaya pasca-Impresionisme yang menekankan warna dan sapuan kuas ekspresif.',
      x: M(971) - 0.186,
      z: M(220),
      rotation: -Math.PI / 2
    },
    {
      image: './assets/starry night.jpeg',
      title: 'The Starry Night',
      artist: 'Vincent van Gogh',
      description: 'The Starry Night merupakan lukisan karya Vincent van Gogh yang dibuat pada tahun 1889. Karya ini menggambarkan pemandangan malam dengan langit berputar, bintang-bintang bercahaya, bulan, serta sebuah desa di bawahnya. Van Gogh menggunakan sapuan kuas tebal dan berirama untuk menciptakan kesan gerakan pada langit. Warna biru yang dominan berpadu dengan cahaya kuning pada bintang dan bulan sehingga menghasilkan kontras yang kuat. Lukisan ini memperlihatkan cara Van Gogh mengolah pemandangan alam melalui perasaan, imajinasi, dan bahasa visual yang khas.',
      x: M(971) - 0.186,
      z: M(100),
      rotation: -Math.PI / 2
    },
    {
      image: './assets/Wavee.jpeg',
      title: 'The Great Wave off Kanagawa',
      artist: 'Katsushika Hokusai',
      description: 'The Great Wave off Kanagawa merupakan karya cetak kayu karya Katsushika Hokusai yang dibuat sekitar tahun 1831. Gambar ini menampilkan gelombang laut besar yang melengkung di atas perahu-perahu kecil, sementara Gunung Fuji tampak di kejauhan. Hokusai menyusun komposisi melalui perbandingan ukuran ombak dan gunung untuk menonjolkan kekuatan alam sekaligus kerapuhan manusia. Garis-garis tegas dan penggunaan warna biru menjadi ciri visual yang mudah dikenali. Karya ini merupakan bagian dari seri Thirty-six Views of Mount Fuji dan menjadi salah satu contoh seni ukiyo-e Jepang yang paling dikenal.',
      x: M(770),
      z: M(520) - 0.186,
      rotation: Math.PI
    },
    {
      image: './assets/lady.jpeg',
      title: 'Lady with an Ermine',
      artist: 'Leonardo da Vinci',
      description: 'Lady with an Ermine merupakan lukisan karya Leonardo da Vinci yang dibuat sekitar akhir abad ke-15. Karya ini menggambarkan Cecilia Gallerani sedang menggendong seekor cerpelai putih dengan posisi tubuh yang sedikit berputar. Gerakan kepala dan tangan membuat sosok perempuan terlihat alami, seolah sedang menanggapi sesuatu di luar bidang lukisan. Da Vinci memperhatikan anatomi, pencahayaan, dan detail tekstur untuk membangun kesan tiga dimensi. Hewan yang digendong juga memberi lapisan makna simbolis sekaligus menjadi bagian penting dari komposisi potret Renaisans ini.',
      x: M(708) + 0.186,
      z: M(415),
      rotation: Math.PI / 2
    },
    {
      image: './assets/wanderer.jpeg',
      title: 'Wanderer above the Sea of Fog',
      artist: 'Caspar David Friedrich',
      description: 'Wanderer above the Sea of Fog merupakan lukisan karya Caspar David Friedrich yang dibuat sekitar tahun 1818. Karya ini memperlihatkan seorang pria berdiri membelakangi penonton di atas puncak berbatu, menghadap hamparan kabut dan pegunungan. Sosok manusia ditempatkan di tengah sehingga perhatian penonton ikut diarahkan menuju lanskap luas di hadapannya. Friedrich menggunakan suasana berkabut dan jarak pandang yang tidak sepenuhnya jelas untuk membangun kesan misteri. Lukisan ini sering dikaitkan dengan Romantisisme, terutama gagasan tentang perenungan manusia, kebesaran alam, dan hal-hal yang belum diketahui.',
      x: M(708) + 0.186,
      z: M(260),
      rotation: Math.PI / 2
    },
    {
      image: './assets/the scream.jpeg',
      title: 'The Scream',
      artist: 'Edvard Munch',
      description: 'The Scream merupakan karya Edvard Munch yang dibuat pada tahun 1893. Lukisan ini menampilkan sosok manusia dengan kedua tangan di dekat wajah dan mulut terbuka, seolah sedang mengalami kecemasan yang mendalam. Garis-garis bergelombang pada langit dan lanskap sekitarnya memperkuat suasana tidak tenang. Munch menggunakan warna-warna kontras, terutama merah, jingga, dan biru, untuk membangun ketegangan emosional. Karya ini tidak sekadar menggambarkan seseorang yang berteriak, tetapi menyampaikan pengalaman batin berupa ketakutan dan kegelisahan yang terasa universal.',
      x: M(885),
      z: M(312) + 0.186,
      rotation: 0
    },
    {
      image: './assets/cafe.jpeg',
      title: 'Café Terrace at Night',
      artist: 'Vincent van Gogh',
      description: 'Café Terrace at Night merupakan lukisan karya Vincent van Gogh yang dibuat pada tahun 1888. Karya ini menggambarkan suasana sebuah kafe di Arles pada malam hari, dengan teras yang diterangi cahaya kuning dan langit biru gelap di atasnya. Kontras warna hangat dan dingin membuat area kafe tampak menonjol di tengah jalan yang lebih redup. Van Gogh menggunakan sapuan kuas yang terlihat jelas untuk membangun tekstur bangunan, langit, dan permukaan jalan. Lukisan ini menunjukkan ketertarikannya pada pengaruh cahaya malam serta kemampuan warna dalam membentuk suasana.',
      x: M(885),
      z: M(305) - 0.186,
      rotation: Math.PI
    },
    {
      image: './assets/persistence.jpeg',
      title: 'The Persistence of Memory',
      artist: 'Salvador Dalí',
      description: 'The Persistence of Memory merupakan lukisan surealis karya Salvador Dalí yang dibuat pada tahun 1931. Karya ini menampilkan jam-jam yang tampak meleleh di atas benda dan permukaan lanskap yang sunyi. Bentuk jam yang tidak lagi kaku menghadirkan gambaran waktu yang terasa tidak pasti dan berbeda dari pengalaman sehari-hari. Dalí memadukan objek yang dilukis dengan detail realistis dengan situasi yang mustahil sehingga menciptakan suasana seperti mimpi. Lukisan ini sering dibahas dalam kaitannya dengan ingatan, persepsi, dan cara manusia memahami waktu.',
      x: M(900),
      z: M(520) - 0.186,
      rotation: Math.PI
    },
    {
      image: './assets/watch.jpeg',
      title: 'The Night Watch',
      artist: 'Rembrandt van Rijn',
      description: 'The Night Watch merupakan lukisan karya Rembrandt van Rijn yang diselesaikan pada tahun 1642. Karya ini menggambarkan sekelompok anggota milisi yang sedang bergerak, dipimpin oleh dua tokoh utama di bagian depan komposisi. Rembrandt menggunakan pencahayaan dramatis untuk mengarahkan perhatian pada sejumlah figur dan menciptakan kedalaman ruang. Banyak tokoh ditampilkan dalam pose serta aktivitas yang berbeda sehingga suasana terasa dinamis, bukan seperti barisan potret yang kaku. Lukisan ini dikenal karena komposisinya yang kompleks dan penggunaan terang-gelap yang menjadi ciri penting karya Rembrandt.',
      x: M(971) - 0.186,
      z: M(415),
      rotation: -Math.PI / 2
    },
    {
      image: './assets/athens.jpeg',
      title: 'The School of Athens',
      artist: 'Raphael',
      description: 'The School of Athens merupakan lukisan dinding karya Raphael yang dibuat sekitar tahun 1509–1511 di Vatikan. Karya ini menggambarkan para filsuf dan pemikir Yunani Kuno yang berkumpul dalam bangunan berarsitektur megah. Plato dan Aristoteles ditempatkan di bagian tengah, menjadi pusat perhatian dalam komposisi. Raphael menggunakan perspektif linear untuk menciptakan kesan ruang yang dalam dan teratur. Lukisan ini mencerminkan semangat Renaisans yang menghargai ilmu pengetahuan, filsafat, dialog, dan pencarian kebijaksanaan melalui pemikiran manusia.',
      x: M(120),
      z: M(648) - 0.186,
      rotation: Math.PI
    },
    {
      image: './assets/sunflowers.jpeg',
      title: 'Sunflowers',
      artist: 'Vincent van Gogh',
      description: 'Sunflowers merupakan nama yang digunakan untuk beberapa lukisan bunga matahari karya Vincent van Gogh, terutama rangkaian yang dibuat pada tahun 1888 dan 1889. Lukisan-lukisan ini menampilkan bunga matahari dalam vas dengan kondisi yang beragam, mulai dari kuncup hingga bunga yang mulai layu. Van Gogh memakai variasi warna kuning dan oranye serta sapuan kuas tebal untuk membangun tekstur kelopak dan latar. Susunan bunga yang memenuhi bidang gambar membuat vas menjadi pusat perhatian. Rangkaian ini juga berkaitan dengan keinginan Van Gogh menghias rumahnya di Arles dan menyambut kedatangan Paul Gauguin.',
      x: M(47) + 0.186,
      z: M(575),
      rotation: Math.PI / 2
    },
    {
      image: './assets/guenica.jpeg',
      title: 'Guernica',
      artist: 'Pablo Picasso',
      description: 'Guernica merupakan lukisan karya Pablo Picasso yang dibuat pada tahun 1937 sebagai tanggapan terhadap pengeboman kota Guernica selama Perang Saudara Spanyol. Karya berukuran monumental ini menampilkan manusia dan hewan dalam komposisi penuh ketegangan, dengan tubuh yang terfragmentasi serta ekspresi penderitaan. Picasso menggunakan warna hitam, putih, dan abu-abu sehingga suasana duka dan kehancuran terasa semakin kuat. Bentuk-bentuk yang terdistorsi memperlihatkan dampak kekerasan terhadap kehidupan masyarakat sipil. Guernica kemudian dikenal luas sebagai karya anti-perang dan simbol penolakan terhadap penderitaan akibat konflik.',
      x: M(407) - 0.186,
      z: M(570),
      rotation: -Math.PI / 2
    },
    {
      image: './assets/mirror.jpeg',
      title: 'Girl before a Mirror',
      artist: 'Pablo Picasso',
      description: 'Girl before a Mirror merupakan lukisan karya Pablo Picasso yang dibuat pada tahun 1932 dan menggambarkan Marie-Thérèse Walter berdiri di hadapan cermin. Picasso membangun sosok perempuan dan bayangannya melalui bidang geometris, garis tegas, serta warna-warna yang kontras. Perbedaan antara figur dan pantulan cermin menciptakan dua tampilan yang saling berhubungan tetapi tidak sepenuhnya sama. Komposisi ini sering dikaitkan dengan tema identitas, penampilan, dan refleksi diri. Melalui pendekatan visual yang tidak realistis, Picasso mengajak penonton mempertimbangkan hubungan antara diri seseorang dan cara ia memandang dirinya sendiri.',
      x: M(47) + 0.186,
      z: M(460),
      rotation: Math.PI / 2
    },
    {
      image: './assets/cat.jpeg',
      title: 'Crazy Woman with Cats',
      artist: 'Pablo Picasso',
      description: 'Crazy Woman with Cats merupakan lukisan yang dikaitkan dengan Pablo Picasso dan menampilkan seorang perempuan bersama dua ekor kucing. Sosok perempuan dan hewan-hewan tersebut disusun melalui bentuk yang tegas serta warna-warna yang kuat. Penggambaran yang tidak sepenuhnya realistis membuat perhatian tertuju pada ekspresi, hubungan antarbentuk, dan suasana komposisi. Karya ini memperlihatkan ketertarikan Picasso dalam mengeksplorasi figur manusia dan objek sehari-hari melalui pendekatan artistik yang ekspresif. Untuk pembacaan sejarah yang lebih tepat, judul dan atribusi karya ini sebaiknya tetap dicocokkan dengan sumber katalog gambar yang digunakan.',
      x: M(220),
      z: M(648) - 0.186,
      rotation: Math.PI
    },
    {
      image: './assets/gitar.jpeg',
      title: 'The Old Guitarist',
      artist: 'Pablo Picasso',
      description: 'The Old Guitarist merupakan lukisan karya Pablo Picasso yang dibuat pada tahun 1903–1904 dalam Periode Biru. Karya ini menggambarkan seorang pria tua bertubuh kurus yang duduk membungkuk sambil memainkan gitar. Dominasi warna biru dan bentuk tubuh yang tampak rapuh membangun suasana kesepian serta kesedihan. Gitar berwarna cokelat menjadi aksen hangat yang menonjol di antara bidang-bidang kebiruan. Melalui figur yang terasing dan suasana melankolis, Picasso menghadirkan perhatian terhadap kemiskinan, penderitaan, dan kehidupan orang-orang yang berada di pinggiran masyarakat.',
      x: M(325),
      z: M(648) - 0.186,
      rotation: Math.PI
    },
    {
      image: './assets/taman.jpeg',
      title: 'The Swing',
      artist: 'Jean-Honore Fragonard',
      description: 'The Swing merupakan lukisan karya Jean-Honoré Fragonard yang dibuat sekitar tahun 1767–1768. Karya ini menampilkan seorang perempuan mengenakan gaun merah muda yang sedang berayun di taman, sementara seorang pria mengamatinya dari balik semak-semak. Sosok lain terlihat menggerakkan ayunan dari bagian belakang. Fragonard mengisi latar dengan pepohonan rimbun, bunga, patung, dan permainan cahaya yang lembut. Suasana ringan, dekoratif, dan penuh gerak menjadikan lukisan ini contoh terkenal gaya Rococo yang menonjolkan keindahan, kesenangan, serta kehidupan sosial kalangan bangsawan.',
      x: M(343),
      z: M(485) + 0.186,
      rotation: 0
    },
    {
      image: './assets/apel.jpeg',
      title: 'The Son of Man',
      artist: 'Rene Magritte',
      description: 'The Son of Man merupakan lukisan karya René Magritte yang dibuat pada tahun 1964. Karya ini menampilkan seorang pria mengenakan mantel gelap dan topi bowler, sementara sebuah apel hijau melayang menutupi sebagian besar wajahnya. Di belakang sosok tersebut terlihat langit, laut, dan dinding rendah yang membentuk latar sederhana. Magritte melukis objek sehari-hari dengan tampilan realistis, tetapi menempatkannya dalam situasi yang tidak biasa. Kontras antara hal yang terlihat dan bagian wajah yang tersembunyi membuat karya ini sering dikaitkan dengan misteri identitas, persepsi, dan keterbatasan penglihatan manusia.',
      x: M(291) - 0.186,
      z: M(430),
      rotation: -Math.PI / 2
    },
    {
      image: './assets/woman.jpeg',
      title: 'The Weeping Woman',
      artist: 'Pablo Picasso',
      description: 'The Weeping Woman merupakan lukisan karya Pablo Picasso yang dibuat pada tahun 1937. Karya ini menggambarkan seorang perempuan yang menangis dengan wajah yang dibentuk melalui bidang-bidang geometris, garis tajam, dan sudut pandang yang terfragmentasi. Warna-warna cerah dan kontras memperkuat ekspresi kesedihan serta ketegangan emosional pada figur. Lukisan ini berkaitan dengan rangkaian karya Picasso yang merespons penderitaan akibat Perang Saudara Spanyol dan memiliki hubungan tematik dengan Guernica. Melalui distorsi bentuk dan ekspresi yang kuat, Picasso menyampaikan duka manusia dalam situasi kekerasan.',
      x: M(220),
      z: M(378) + 0.186,
      rotation: 0
    },
    {
      image: './assets/bedtime.jpeg',
      title: 'Bedtime Aviation',
      artist: 'Rob Gonsalves',
       description: 'Bedtime Aviation merupakan karya Rob Gonsalves yang menggabungkan suasana kamar tidur dengan imajinasi tentang dunia penerbangan. Melalui penyusunan bentuk dan perspektif, elemen-elemen dalam ruang sehari-hari tampak berubah menjadi gambaran yang berkaitan dengan pesawat dan perjalanan di udara. Peralihan visual tersebut membuat batas antara kenyataan dan khayalan terasa samar. Detail yang dilukis secara realistis membantu ilusi tampak menyatu, meskipun hubungan antarbagiannya tidak mungkin terjadi dalam dunia nyata. Karya ini mencerminkan ciri realisme magis Gonsalves yang mengajak penonton melihat kemungkinan lain dari objek yang akrab.',
      x: M(47) + 0.186,
      z: M(290),
      rotation: Math.PI / 2
    },
    {
      image: './assets/floating.jpeg',
      title: 'The Phenomenon of Floating',
      artist: 'Rob Gonsalves',
       description: 'The Phenomenon of Floating merupakan karya Rob Gonsalves yang mengeksplorasi kesan melayang melalui permainan perspektif dan hubungan antarbentuk. Objek-objek dalam lukisan disusun sehingga tampak kehilangan keterikatan pada ruang atau permukaan tempat biasanya benda berada. Gonsalves memadukan penggambaran yang realistis dengan situasi yang tidak biasa untuk membangun ilusi optik. Penonton diajak memperhatikan bagaimana perubahan sudut pandang dapat mengubah makna suatu objek. Karya ini memperlihatkan karakter realisme magis yang menggabungkan dunia nyata dengan kemungkinan imajinatif secara visual.',
      x: M(47) + 0.186,
      z: M(205),
      rotation: Math.PI / 2
    },
    {
      image: './assets/arborial.jpeg',
      title: 'The Arboreal Office',
      artist: 'Rob Gonsalves',
      description: 'The Arboreal Office merupakan karya Rob Gonsalves yang mempertemukan suasana ruang kerja dengan unsur pepohonan dan alam. Bentuk-bentuk arsitektur serta elemen alami disusun agar saling beralih dalam satu komposisi, sehingga batas antara ruang buatan manusia dan lingkungan luar menjadi tidak jelas. Detail realistis membuat perubahan visual tersebut tampak menyatu ketika dilihat dari jarak tertentu. Karya ini mengajak penonton memperhatikan hubungan antara ruang, alam, dan aktivitas manusia. Seperti karya Gonsalves lainnya, lukisan ini menggunakan ilusi perspektif untuk menghadirkan pengalaman melihat yang mengejutkan.',
      x: M(47) + 0.186,
      z: M(125),
      rotation: Math.PI / 2
    },
    {
      image: './assets/dancing.jpeg',
      title: 'Water Dancing',
      artist: 'Rob Gonsalves',
      description: 'Water Dancing merupakan karya Rob Gonsalves yang menggunakan ilusi visual untuk mempertemukan gerakan air dengan bentuk-bentuk alam di sekitarnya. Aliran dan permukaan air disusun sehingga dapat terbaca sebagai bagian dari pemandangan yang lebih luas. Perubahan hubungan antara objek membuat penonton melihat lebih dari satu gambaran dalam komposisi yang sama. Gonsalves melukis detail dengan pendekatan realistis, tetapi menggabungkannya melalui transisi yang bersifat imajinatif. Karya ini menunjukkan bagaimana perspektif dan pengamatan dapat mengubah cara seseorang memahami pemandangan yang tampak sederhana.',
      x: M(120),
      z: M(54) + 0.186,
      rotation: 0
    },
    {
      image: './assets/accolade.jpeg',
      title: 'The Accolade',
      artist: 'Edmund Blair Leighton',
      description: 'The Accolade merupakan lukisan karya Edmund Blair Leighton yang dibuat pada tahun 1901. Karya ini menggambarkan sebuah upacara pemberian gelar kesatria, ketika seorang perempuan bangsawan menyentuhkan pedang kepada seorang pria yang berlutut di hadapannya. Tokoh-tokoh berpakaian abad pertengahan ditempatkan dalam suasana istana yang megah dan teratur. Leighton memperhatikan detail kostum, perlengkapan, serta gestur untuk membangun kesan historis dan seremonial. Lukisan ini mengangkat tema kehormatan, keberanian, kesetiaan, dan tradisi kesatriaan yang sering muncul dalam gambaran romantis tentang Abad Pertengahan.',
      x: M(220),
      z: M(54) + 0.186,
      rotation: 0
    },
    {
      image: './assets/the last.jpeg',
      title: 'The Last Supper',
      artist: 'Leonardo da Vinci',
       description: 'The Last Supper merupakan lukisan karya Leonardo da Vinci yang dibuat sekitar tahun 1495–1498 pada dinding ruang makan biara Santa Maria delle Grazie di Milan. Karya ini menggambarkan momen ketika Yesus menyampaikan kepada kedua belas muridnya bahwa salah seorang dari mereka akan mengkhianatinya. Reaksi para murid ditampilkan melalui gestur dan ekspresi yang berbeda-beda, sementara Yesus menjadi pusat komposisi. Da Vinci menggunakan perspektif untuk mengarahkan pandangan menuju figur utama dan menciptakan kesan ruang yang mendalam. Lukisan ini dikenal karena susunan komposisi, penggambaran emosi, serta pengaruhnya yang besar dalam sejarah seni Barat.',
      x: M(231),
      z: M(305) - 0.186,
      rotation: Math.PI,
    },
  ];

  // Tekstur bingkai
  const frameTexture = loader.load('./assets/kayu.jpg');

  frameTexture.colorSpace = THREE.SRGBColorSpace;

  frameTexture.wrapS = THREE.RepeatWrapping;
  frameTexture.wrapT = THREE.RepeatWrapping;

  const frameMaterial = new THREE.MeshStandardMaterial({
    map: frameTexture,
    metalness: 0.35,
    roughness: 0.45
  });

  // Tekstur untuk seluruh sisi bingkai
  const frameMaterials = [
    frameMaterial, // kanan
    frameMaterial, // kiri
    frameMaterial, // atas
    frameMaterial, // bawah
    frameMaterial, // depan
    frameMaterial  // belakang
  ];

  const backMat = new THREE.MeshStandardMaterial({
    color: 0x33200c
  });

  const centerY = 1.8;
  const W = 1;
  const H = 1.25;
  const border = 0.06;

  paintings.forEach((item, index) => {
    const group = new THREE.Group();

    group.position.set(
      item.x,
      centerY,
      item.z
    );

    group.rotation.y = item.rotation;

    const texture = loader.load(
      item.image,
      () => console.log(item.title + ' berhasil dimuat'),
      undefined,
      (error) => console.error('Gagal memuat ' + item.title, error)
    );

    texture.colorSpace = THREE.SRGBColorSpace;

    // Bagian belakang bingkai
    const back = new THREE.Mesh(
      new THREE.BoxGeometry(W, H, 0.07),
      frameMaterials
    );

    back.position.z = -0.07;
    group.add(back);

    // Bingkai atas dan bawah
    const horizontal = new THREE.BoxGeometry(
      W,
      border,
      0.12
    );

    for (const y of [
      -H / 2 + border / 2,
      H / 2 - border / 2
    ]) {
      const frame = new THREE.Mesh(horizontal, frameMaterials);

      frame.position.set(0, y, 0);

      group.add(frame);
    }

    // Bingkai kiri dan kanan
    const vertical = new THREE.BoxGeometry(
      border,
      H,
      0.12
    );

    for (const x of [
      -W / 2 + border / 2,
      W / 2 - border / 2
    ]) {
      const frame = new THREE.Mesh(vertical, frameMaterials);

      frame.position.set(x, 0, 0);

      group.add(frame);
    }

    // Permukaan lukisan
    const canvasMat = new THREE.MeshStandardMaterial({
      map: texture,
      roughness: 0.8,
      metalness: 0
    });

    const painting = new THREE.Mesh(
      new THREE.PlaneGeometry(
        W - border * 2,
        H - border * 2
      ),
      canvasMat
    );

    painting.position.z = 0.066;

    painting.name = `painting_${index + 1}`;

    painting.userData = {
      title: item.title,
      artist: item.artist,
      description: item.description
    };

    group.add(painting);
    scene.add(group);
  });
}
