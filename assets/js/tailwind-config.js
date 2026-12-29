/* Konfigurasi Tailwind bersama untuk semua halaman.
   fontSize sengaja DIGANTI (bukan extend): hanya ada tiga ukuran teks.
   Warna menunjuk ke variabel di styles.css, jadi mode gelap ikut otomatis. */
if (window.tailwind) {
  tailwind.config = {
    darkMode: 'class',
    theme: {
      fontSize: {
        display: 'var(--t-display)',
        title: 'var(--t-title)',
        body: 'var(--t-body)'
      },
      fontFamily: {
        sans: ['Montserrat', 'system-ui', 'sans-serif'],
        serif: ['Newsreader', 'Georgia', 'serif']
      },
      extend: {
        colors: {
          latar: 'var(--latar)', permukaan: 'var(--permukaan)',
          judul: 'var(--judul)', teks: 'var(--teks)', redup: 'var(--redup)',
          aksen: 'var(--aksen)', garis: 'var(--garis)'
        }
      }
    }
  };
}
