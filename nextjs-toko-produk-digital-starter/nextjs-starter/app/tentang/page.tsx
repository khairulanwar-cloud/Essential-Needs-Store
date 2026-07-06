import Navbar from "@/components/Navbar";

export default function TentangPage() {
  return (
    <>
      <Navbar />
      <main className="pt-32 pb-20 max-w-3xl mx-auto px-margin-mobile md:px-0">
        <h1 className="font-display-lg text-display-lg-mobile md:text-display-lg text-primary mb-6">
          Tentang Kami
        </h1>
        <p className="font-body-lg text-body-lg text-on-surface-variant mb-6 leading-relaxed">
          Essential Needs Store didirikan dengan satu misi sederhana: menyediakan produk digital pilihan berkualitas tinggi untuk mendukung kreativitas dan produktivitas Anda.
        </p>
        <p className="font-body-md text-body-md text-on-surface-variant mb-6 leading-relaxed">
          Kami percaya bahwa produk digital berkualitas dapat mempermudah pekerjaan dan kreativitas. Dari template presentasi, spreadsheet, hingga ebook edukasi dan buku anak, setiap produk dikurasi dan diuji secara menyeluruh untuk memastikan kualitas terbaik.
        </p>
        <p className="font-body-md text-body-md text-on-surface-variant mb-6 leading-relaxed">
          Kami bangga dapat membantu ribuan pelanggan dalam mempermudah aktivitas harian mereka, menghemat waktu berharga, dan mencapai hasil terbaik.
        </p>
      </main>
    </>
  );
}
