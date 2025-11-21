# TypeScript Learning Project 🚀

Chào mừng bạn đến với dự án học TypeScript! Dự án này được thiết kế để giúp bạn học TypeScript từ cơ bản đến nâng cao thông qua các ví dụ thực tế và bài tập.

## 📋 Mục lục

1. [Cài đặt](#cài-đặt)
2. [Cấu trúc dự án](#cấu-trúc-dự-án)
3. [Cách chạy](#cách-chạy)
4. [Nội dung học](#nội-dung-học)
5. [Bài tập thực hành](#bài-tập-thực-hành)
6. [Scripts hữu ích](#scripts-hữu-ích)

## 🛠️ Cài đặt

### Yêu cầu hệ thống
- Node.js (version 16 trở lên)
- npm hoặc yarn
- VS Code (khuyến nghị)

### Cài đặt dependencies
```bash
npm install
```

## 📁 Cấu trúc dự án

```
typescript-learning-project/
├── src/                      # Source code TypeScript
│   ├── 01-basics/           # Kiểu dữ liệu cơ bản
│   │   └── types.ts
│   ├── 02-functions/        # Functions và methods
│   │   └── functions.ts
│   ├── 03-objects/          # Objects, Interfaces, Classes
│   │   └── objects.ts
│   ├── exercises/           # Bài tập lớn
│   │   └── todo-app.ts
│   ├── basics.ts            # Bài tập cơ bản
│   ├── functions.ts         # Bài tập Functions
│   ├── classes.ts           # Bài tập Classes & Interfaces
│   └── index.ts             # Entry point
├── dist/                    # JavaScript đã compile
├── .github/
│   └── copilot-instructions.md
├── package.json
├── tsconfig.json           # Cấu hình TypeScript
└── README.md
```

## 🚀 Cách chạy

### 1. Build dự án
```bash
npm run build
```

### 2. Chạy dự án
```bash
npm start
```

### 3. Development mode (tự động rebuild)
```bash
npm run dev
```

### 4. Clean build artifacts
```bash
npm run clean
```

## 📚 Nội dung học

### 🎯 1. TypeScript Cơ Bản (`src/01-basics/`)
- **Kiểu dữ liệu nguyên thủy**: string, number, boolean
- **Arrays và Tuples**: Mảng với type safety
- **Enums**: Định nghĩa hằng số có tên
- **Union Types**: Kết hợp nhiều kiểu
- **Type Aliases**: Đặt tên cho kiểu phức tạp
- **Literal Types**: Kiểu với giá trị cụ thể
- **Any vs Unknown**: Khi nào dùng loại nào

### 🔧 2. Functions (`src/02-functions/`)
- **Type Annotations**: Khai báo kiểu cho parameters và return
- **Optional Parameters**: Tham số tùy chọn
- **Default Parameters**: Giá trị mặc định
- **Rest Parameters**: Tham số không giới hạn
- **Function Overloads**: Nhiều signature cho một function
- **Arrow Functions**: Cú pháp ngắn gọn
- **Higher-order Functions**: Functions nhận/trả về functions
- **Generic Functions**: Functions tổng quát
- **Async/Await**: Xử lý bất đồng bộ

### 🏗️ 3. Objects & Classes (`src/03-objects/`)
- **Interfaces**: Định nghĩa cấu trúc object
- **Optional Properties**: Thuộc tính tùy chọn
- **Readonly Properties**: Thuộc tính chỉ đọc
- **Index Signatures**: Thuộc tính động
- **Interface Inheritance**: Kế thừa interface
- **Classes**: Lập trình hướng đối tượng
- **Access Modifiers**: public, private, protected
- **Abstract Classes**: Lớp trừu tượng
- **Generic Interfaces**: Interface tổng quát
- **Utility Types**: Partial, Required, Pick, Omit

## 💪 Bài tập thực hành

Mỗi module đều có bài tập thực hành:

1. **Bài tập 1**: Định nghĩa biến với các kiểu TypeScript
2. **Bài tập 2**: Tạo functions với type safety
3. **Bài tập 3**: Xây dựng hệ thống quản lý thư viện

### Cách làm bài tập:
1. Mở file tương ứng trong VS Code
2. Tìm phần `// TODO:` 
3. Hoàn thành code theo yêu cầu
4. Chạy `npm run build` để kiểm tra lỗi
5. Chạy `npm start` để xem kết quả

## 🛠️ Scripts hữu ích

| Script | Mô tả |
|--------|-------|
| `npm run build` | Compile TypeScript thành JavaScript |
| `npm run dev` | Watch mode - tự động compile khi có thay đổi |
| `npm start` | Chạy ứng dụng đầy đủ với tất cả modules |
| `npm run functions` | Chạy riêng demo Functions (basics.ts + functions.ts) |
| `npm run classes` | Chạy riêng demo Classes & Interfaces |
| `npm run clean` | Xóa thư mục dist |

## 📖 Tài nguyên học thêm

- [TypeScript Handbook](https://www.typescriptlang.org/docs/)
- [TypeScript Playground](https://www.typescriptlang.org/play)
- [VS Code TypeScript](https://code.visualstudio.com/docs/languages/typescript)

## 🎯 Mục tiêu học tập

Sau khi hoàn thành dự án này, bạn sẽ:
- ✅ Hiểu và sử dụng thành thạo type system của TypeScript
- ✅ Viết code TypeScript an toàn và dễ bảo trì
- ✅ Sử dụng interfaces và classes hiệu quả
- ✅ Áp dụng generic types và utility types
- ✅ Tự tin phát triển ứng dụng với TypeScript

## 🚧 Bước tiếp theo

1. **Hoàn thành tất cả bài tập** trong từng module
2. **Thử nghiệm** với các tính năng nâng cao
3. **Xây dựng dự án thực tế** sử dụng TypeScript
4. **Khám phá** các framework như React + TypeScript, Node.js + TypeScript

---

## 🤝 Đóng góp

Nếu bạn tìm thấy lỗi hoặc muốn cải thiện dự án, vui lòng tạo issue hoặc pull request.

## 📄 License

MIT License - Xem file [LICENSE](LICENSE) để biết thêm chi tiết.

---

**Happy Learning TypeScript! 🎉**
