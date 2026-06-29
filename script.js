// ===============================
// PENCARIAN MENU
// ===============================

function cariMenu() {

    let input = document.getElementById("searchInput").value.toUpperCase();

    let card = document.getElementsByClassName("card");

    for (let i = 0; i < card.length; i++) {

        let text = card[i].textContent.toUpperCase();

        if (text.indexOf(input) > -1) {

            card[i].style.display = "";

        } else {

            card[i].style.display = "none";

        }

    }

}

// ===============================
// MEMBUKA FORM PESANAN
// ===============================

function bukaForm(menu, harga) {

    document.getElementById("menuPage").style.display = "none";

    document.getElementById("formPage").style.display = "block";

    document.getElementById("menu").value = menu;

    document.getElementById("harga").value = "Rp " + harga;

}

// ===============================
// KEMBALI KE MENU
// ===============================

function kembali() {

    document.getElementById("formPage").style.display = "none";

    document.getElementById("menuPage").style.display = "block";

    document.getElementById("nama").value = "";

    document.getElementById("menu").value = "";

    document.getElementById("harga").value = "";

    document.getElementById("jam").selectedIndex = 0;

    document.getElementById("pilihMeja").innerHTML = "Meja Dipilih : -";

    mejaDipilih = "";

    seats.forEach(function(seat){

        seat.classList.remove("selected");

    });

}

// ===============================
// PILIH MEJA
// ===============================

let mejaDipilih = "";

const seats = document.querySelectorAll(".seat");

seats.forEach(function(seat){

    seat.addEventListener("click",function(){

        seats.forEach(function(s){

            s.classList.remove("selected");

        });

        this.classList.add("selected");

        mejaDipilih = this.innerHTML;

        document.getElementById("pilihMeja").innerHTML =
        "Meja Dipilih : " + mejaDipilih;

    });

});

// ===============================
// KONFIRMASI PESANAN
// ===============================

function pesan(){

    let nama = document.getElementById("nama").value;

    let menu = document.getElementById("menu").value;

    let harga = document.getElementById("harga").value;

    let jam = document.getElementById("jam").value;

    if(nama==""){

        alert("Silakan isi nama pemesan.");

        return;

    }

    if(mejaDipilih==""){

        alert("Silakan pilih meja.");

        return;

    }

    alert(

        "===== PESANAN BERHASIL =====\n\n" +

        "Nama : " + nama +

        "\nMenu : " + menu +

        "\nHarga : " + harga +

        "\nJam : " + jam +

        "\nMeja : " + mejaDipilih +

        "\n\nTerima kasih telah melakukan reservasi di Rasa Nusantara."

    );

    kembali();

}