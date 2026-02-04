let soLanSai = 0;
let dangNhapThanhCong = false;

while (soLanSai < 3 && dangNhapThanhCong === false) {
    let tk = prompt("Nhập tài khoản:");
    let mk = prompt("Nhập mật khẩu:");

    if (tk === "admin" && mk === "12345") {
        dangNhapThanhCong = true;
    } else {
        soLanSai = soLanSai + 1;
        alert("Sai thông tin! Bạn còn " + (3 - soLanSai) + " lần.");
    }
}

if (dangNhapThanhCong === false) {
    alert("Tài khoản đã bị khóa!");
} else {

    let libraries = ["Toán", "Văn", "Anh"];

    let chon = 0;

    while (chon !== 7) {
        chon = +prompt(
            "=== MENU THƯ VIỆN ===\n" +
            "1. Nhập thêm lô sách mới\n" +
            "2. Hiển thị danh sách sách\n" +
            "3. Tìm kiếm sách\n" +
            "4. Cập nhật tên sách\n" +
            "5. Đảo ngược thứ tự kệ sách\n" +
            "6. Nhập kho từ nguồn khác\n" +
            "7. Thoát chương trình\n" +
            "Mời chọn:"
        );

        if (chon === 1) {
            let lo = prompt("Nhập các tên sách (cách nhau bằng dấu phẩy):");

            if (lo !== null && lo.trim() !== "") {
                let tach = lo.split(",");
                let demThem = 0;

                for (let i = 0; i < tach.length; i++) {
                    let sach = tach[i].trim();
                    if (sach !== "") {
                        libraries.push(sach);
                        demThem = demThem + 1;
                    }
                }

                alert("Đã thêm " + demThem + " cuốn sách vào kho.");
            } else {
                alert("Dữ liệu rỗng, không thêm sách.");
            }
        }
        else if (chon === 2) {
            console.log("=== DANH SÁCH SÁCH ===");
            for (let i = 0; i < libraries.length; i++) {
                console.log((i + 1) + ". " + libraries[i]);
            }
        }
        else if (chon === 3) {
            let ten = prompt("Nhập tên sách cần tìm:");

            let timThay = false;
            let viTri = -1;

            for (let i = 0; i < libraries.length; i++) {
                if (libraries[i].toLowerCase() === ten.toLowerCase()) {
                    timThay = true;
                    viTri = i;
                }
            }

            if (timThay === true) {
                alert("Sách '" + ten + "' được tìm thấy tại vị trí " + viTri);
            } else {
                alert("Không tìm thấy sách!");
            }
        }
        else if (chon === 4) {
            let cu = prompt("Nhập tên sách cần sửa:");
            let moi = prompt("Nhập tên mới:");

            let tim = false;

            for (let i = 0; i < libraries.length; i++) {
                if (libraries[i].toLowerCase() === cu.toLowerCase()) {
                    libraries[i] = moi;
                    tim = true;
                }
            }

            if (tim === true) {
                alert("Đã cập nhật tên sách thành công!");
            } else {
                alert("Không tìm thấy sách cần sửa!");
            }
        }
        else if (chon === 5) {
            libraries.reverse();

            console.log("=== DANH SÁCH SAU KHI ĐẢO ===");
            for (let i = 0; i < libraries.length; i++) {
                console.log(i + ": " + libraries[i]);
            }
        }

        else if (chon === 6) {
            let chiNhanh = ["Sách Kỹ Năng", "Truyện Tranh"];

            for (let i = 0; i < chiNhanh.length; i++) {
                libraries.push(chiNhanh[i]);
            }

            alert("Đã gộp kho sách thành công!");
        }

        else if (chon === 7) {
            alert("Hẹn gặp lại!");
        }

        else {
            alert("Lựa chọn không hợp lệ!");
        }
    }
}
