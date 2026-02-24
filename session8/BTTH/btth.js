const squad = [
    ["Nguyen Van A", 10, "FW"],
    ["Tran Van B", 5, "MF"],
    ["Le Van C", 2, "DF"],
    ["Pham Van D", 12, "FW"],
    ["Hoang Van E", 0, "GK"],
    ["Dang Van F", 7, "MF"]
];

while(true){
    let choice = +prompt(`
            ---QUẢN LÝ ĐỘI BÓNG---
        1. Xem danh sách cầu thủ
        2.Tìm kiếm cầu thủ
        3. Lọc cầu thủ theo vị trí
        4.Thống kê tổng bàn thắng
        5.Kiểm tra hiệu suất
        0.Thoát chương trình
        `);

        switch(choice){
            case 1:{
                const displayListPerson = (listPerson) =>{
                    listPerson.forEach((item) =>{
                        console.log(`${item[0]} (${item[2]}) : ${item[1]} Bàn thắng`)
                    });
                };

                displayListPerson(squad);
                break;
            }

            case 2: {
                 const searchName = prompt("Nhập tên cầu thủ muốn tìm: ");
                 const foundPlayer = squad.find((p) => {
                  return p[0].toLowerCase().includes(searchName.toLowerCase());
                });

                if (foundPlayer) {
                console.log(`${foundPlayer[0]} (${foundPlayer[2]}) - ${foundPlayer[1]} bàn thắng` );
            } else {
                 console.log(" Không tìm thấy cầu thủ nào phù hợp.");
            }

                break;
            }

          
        }
       
}
