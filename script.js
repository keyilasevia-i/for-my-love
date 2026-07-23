const message = `Di tanggal 17 Oktober ini...
ada satu orang yang paling berharga buat aku sedang bertambah usia.

Selamat ulang tahun ya, Fahril. 🤍

Semoga semua doa dan harapan kamu bisa tercapai.
Semoga kamu selalu sehat, bahagia, dan selalu dikelilingi orang-orang yang sayang sama kamu.

Terima kasih karena sudah hadir di hidup aku.
Terima kasih karena sudah menjadi salah satu alasan kenapa banyak hari terasa lebih indah.

Happy Birthday ❤️`;

let i = 0;

function openGift(){

    document.getElementById("page1").classList.remove("active");
    document.getElementById("page2").classList.add("active");

    typeWriter();

}

function typeWriter(){

    if(i < message.length){

        document.getElementById("typing").innerHTML += message.charAt(i);

        i++;

        setTimeout(typeWriter,35);

    }

}

function nextPage(){

    document.getElementById("page2").classList.remove("active");
    document.getElementById("page3").classList.add("active");

}

function nextGallery(){

    alert("Coming Soon ❤️\n\nNanti di sini kita isi foto-foto kalian 🥹");

}
