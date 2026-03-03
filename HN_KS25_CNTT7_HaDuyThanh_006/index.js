let books = [
  {
    id: 1,
    name: "Lập Trình JavaScript",
    price: 1000000,
    author: "Hà Duy Thành",
    category: "Khoa học",
  },
  {
    id: 2,
    name: "Attack on Titan",
    price: 200000,
    author: "Hajime Isayama",
    category: "Khoa học",
  },
  {
    id: 3,
    name: "Doraemon",
    price: 150000,
    author: "Fujiko Fujio",
    category: "Tiểu thuyết",
  },
  {
    id: 4,
    name: "Đắc nhân tâm",
    price: 320000,
    author: "Dale Carnegie",
    category: "Tiểu thuyết",
  },
  {
    id: 5,
    name: "Kỹ Năng Sống",
    price: 200000,
    author: "Hà Duy Thành",
    category: "Tiểu thuyết",
  },
];

nextId = 6;

const displayBooks = () => {
  let output = "Danh Sách Hiển Thị Kho Sách \n";
  books.forEach((book) => {
    output += `ID: ${book.id} | ${book.name} | ${book.price} | ${book.author} | ${book.category} \n`;
  });
  alert(output);
};

const addBooks = () => {
  let name = prompt("Nhập tên sách");
  if (!name || name.trim() === "") {
    alert("Nhập đúng thông tin !");
    return;
  }
  let price = +prompt("Nhập giá sách");
  if (price < 0 || !price) {
    alert("Vui lòng nhập đúng !");
    return;
  }
  let author = prompt("Nhập tên tác giả");
  if (!author || author.trim() === "") {
    alert("Vui lòng nhập đúng !");
    return;
  }
  let category = prompt("Nhập thể loại sách");
  if (
    category !== "Tiểu thuyết" &&
    category !== "Khoa học" &&
    category !== "Lịch sử" &&
    category !== "Kinh tế"
  ) {
    alert("Thể loại không hợp lệ !");
    return;
  }

  const newBooks = {
    id: nextId++,
    name,
    price,
    author,
    category,
  };
  books.push(newBooks);
  alert(`Đã thêm sách: ${newBooks.name}`);
};

const removeBooks = (findName) => {
  let searchName = books.find((f) => f.name === findName);
  if (!searchName) {
    alert("Không tìm thấy tên trong danh sách !");
    return;
  }

  books = books.filter((f) => f.name !== findName);
  alert("Xóa sách thành công !");
};

const updateBooks = (findBook) => {
  let searchBook = books.find((f) => f.name === findBook);
  if (!searchBook) {
    alert("Không tìm thấy tên sách !");
    return;
  }
  let newName = prompt("Nhập tên sách mới");
  if (!newName || newName.trim() === "") {
    alert("Nhập đúng thông tin !");
    return;
  }
  let newPrice = +prompt("Nhập giá sách mới");
  if (newPrice < 0 || !newPrice) {
    alert("Vui lòng nhập đúng !");
    return;
  }
  let newAuthor = prompt("Nhập tên tác giả mới");
  if (!newAuthor || newAuthor.trim() === "") {
    alert("Vui lòng nhập đúng !");
    return;
  }
  let newCategory = prompt("Nhập thể loại sách mới");
  if (
    newCategory !== "Tiểu thuyết" &&
    newCategory !== "Khoa học" &&
    newCategory !== "Lịch sử" &&
    newCategory !== "Kinh tế"
  ) {
    alert("Thể loại không hợp lệ !");
    return;
  }

  searchBook.name = newName;
  searchBook.price = newPrice;
  searchBook.author = newAuthor;
  searchBook.category = newCategory;

  alert(`Đã cập nhật sách: ${newName}`);
};

const searchBooks = (find) => {
  const result = books.filter(
    (f) => f.name.includes(find) || f.author.includes(find),
  );
  if (!result) {
    alert("Không tìm thấy sách và tên tác giả !");
  }
  console.table(result);
};

const sortAscending = () => {
  books.sort((a, b) => {
    return a.price - b.price;
  });
  alert("Sắp xếp giá từ thấp đến cao thành công!");
};
const sortDescending = () => {
  books.sort((a, b) => {
    return b.price - a.price;
  });
  alert("Sắp xếp giá từ cao đến cao thành công!");
};

let total = 0;
const totalPriceBooks = () => {
  for (let i = 0; i < books.length; i++) {
    total += books[i].price;
  }
  alert(`Tổng giá trị tồn kho là: ${total} VND`);
};

const filterBooks = (filterBook) => {
  const searchCategory = books.filter((f) => f.category.includes(filterBook));

  if (
    searchCategory !== "Khoa học" &&
    searchCategory !== "Tiểu thuyết" &&
    searchCategory !== "Lịch sử" &&
    searchCategory !== "King tế"
  ) {
    console.table(searchCategory);
  }
};

let choice;

do {
  choice = +prompt(
    `
        ====== Quản Lí Sách =====
        1. Hiển thị danh sách
        2. Thêm Sách
        3. Xóa Sách
        4. Sửa Sách 
        5. Tìm Sách
        6. Lọc Sách Theo Thể Loại
        7. Tính Tổng Giá Trị Kho
        8. Sắp Xếp Sách Theo Giá
        9. Tìm Kiếm Sách Theo Khoảng Giá
        0. Thoát
        `,
  );
  switch (choice) {
    case 1:
      displayBooks();
      break;
    case 2:
      addBooks();
      break;
    case 3:
      let findName = prompt("Nhập tên sách cần xóa");
      removeBooks(findName);
      break;
    case 4:
      let findBook = prompt("Nhập tên sách cần sửa");
      updateBooks(findBook);
      break;
    case 5:
      let find = prompt("Tìm kiếm thông tin sách qua tên hoặc tác giả");
      if (!find || find === "") {
        alert("Không được để mảng rỗng! ");
        break;
      }
      searchBooks(find);
      break;
    case 6:
      let filterBook = prompt("Lọc sách theo thể loại");
      if (!filterBook || filterBook === "") {
        alert("Không được để mảng rỗng! ");
        break;
      }
      filterBooks(filterBook);
      break;
    case 7:
      totalPriceBooks();
      break;
    case 8:
      let choose = +prompt(`
        ======= MENU SORT =======
        1.Tăng dần : Thấp đến cao
        2.Giảm dần : Cao đến thấp
        `);
      switch (choose) {
        case 1:
          sortAscending();
          break;
        case 2:
          sortDescending();
          break;

        default:
          alert("Vui lòng nhập đúng lựa chọn!");
          break;
      }
      break;
    case 9:
      break;
    case 0:
      alert("Tạm biệt!");
      break;

    default:
      alert("Nhập lại lựa chọn !");
      break;
  }
} while (choice !== 0);
