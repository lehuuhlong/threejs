# Three.js Learning Project - Professional Igloo Scene

Dự án học Three.js được tái cấu trúc theo kiến trúc chuyên nghiệp, lấy cảm hứng từ trang web Igloo.inc.

## 🏗️ **Kiến trúc chuyên nghiệp**

### 📁 **Cấu trúc dự án**

```
threejs-learning-project/
├── 📁 src/                          # Source code chính
│   ├── 📁 js/                       # JavaScript modules
│   │   ├── 📄 main.js               # Entry point chính
│   │   ├── 📁 components/           # Các component 3D
│   │   │   ├── 📄 SceneManager.js   # Quản lý scene chính
│   │   │   ├── 📄 LightManager.js   # Hệ thống ánh sáng
│   │   │   ├── 📄 TerrainManager.js # Địa hình và núi
│   │   │   ├── 📄 IglooManager.js   # Xây dựng igloo
│   │   │   └── 📄 UIManager.js      # Giao diện người dùng
│   │   └── 📁 utils/                # Utilities và helpers
│   │       ├── 📄 config.js         # Cấu hình ứng dụng
│   │       └── 📄 EventManager.js   # Xử lý sự kiện
│   ├── 📁 css/                      # CSS modular
│   │   ├── 📄 main.css              # CSS chính
│   │   ├── 📁 base/                 # Base styles
│   │   ├── 📁 components/           # Component styles
│   │   └── 📁 utils/                # Utility styles
│   └── 📁 assets/                   # Tài nguyên tĩnh
│       ├── 📁 textures/             # Textures 3D
│       └── 📁 models/               # Models 3D
├── 📁 docs/                         # Tài liệu
│   ├── 📄 DEVELOPMENT.md            # Hướng dẫn phát triển
│   └── 📄 API.md                    # Tài liệu API
├── 📁 public/                       # Static files
├── 📄 index.html                    # HTML chính
├── 📄 package.json                  # Dependencies
├── 📄 CHANGELOG.md                  # Lịch sử thay đổi
└── 📄 README.md                     # Tài liệu này
```

## 🎯 **Tính năng chính**

### 🎮 **Tương tác 3D**
- ✅ Camera theo dõi chuột smooth
- ✅ Scroll để điều khiển camera
- ✅ Igloo xoay tự động
- ✅ Responsive trên mọi thiết bị

### 🎨 **Đồ họa 3D**
- ✅ Igloo được xây từ các khối thực tế
- ✅ Hệ thống ánh sáng phức tạp (ambient, directional, point)
- ✅ Địa hình procedural với độ cao ngẫu nhiên
- ✅ Núi non được tạo động
- ✅ Bóng đổ realistic
- ✅ Fog effects cho độ sâu

### 🖥️ **UI/UX chuyên nghiệp**
- ✅ Giao diện inspired by Igloo.inc
- ✅ Typography và layout cao cấp
- ✅ Button âm thanh có tương tác
- ✅ Loading state management
- ✅ Animations CSS mượt mà

## 🚀 **Bắt đầu nhanh**

### 1. **Cài đặt**
```bash
# Clone hoặc tải project
cd threejs-learning-project

# Cài dependencies
npm install
```

### 2. **Chạy development**
```bash
npm run dev
```

### 3. **Mở trình duyệt**
Truy cập: `http://localhost:5173`

## 🔧 **Công nghệ sử dụng**

### Core Technologies
- **Three.js r160+**: Thư viện 3D hàng đầu
- **Vite**: Build tool hiện đại, nhanh
- **ES6+ Modules**: JavaScript modular
- **WebGL**: Rendering 3D hardware-accelerated

### Architecture Patterns
- **Component-based**: Tách biệt từng phần
- **Manager Pattern**: Quản lý tài nguyên
- **Event-driven**: Xử lý sự kiện tập trung
- **Configuration-driven**: Cấu hình tập trung

## 📚 **Học từ dự án này**

### 🏗️ **Kiến trúc chuyên nghiệp**
1. **Separation of Concerns**: Mỗi class có trách nhiệm riêng
2. **Modular Design**: Dễ maintain và mở rộng
3. **Configuration Management**: Cấu hình tập trung
4. **Event System**: Xử lý sự kiện clean

### 🎯 **Three.js Concepts**
1. **Scene Management**: Quản lý scene phức tạp
2. **Component System**: Tổ chức objects
3. **Lighting System**: Hệ thống ánh sáng professional
4. **Animation Loop**: Optimization và performance
5. **Memory Management**: Quản lý tài nguyên đúng cách

### 🎨 **Advanced Techniques**
- **Procedural Generation**: Tạo terrain và objects động
- **Shadow Mapping**: Bóng đổ realistic
- **Camera Controls**: Tương tác người dùng mượt
- **Performance Optimization**: Best practices

## 🛠️ **Development Commands**

```bash
# Development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview

# Lint code (if configured)
npm run lint

# Format code (if configured)
npm run format
```

## 📖 **Tài liệu**

- 📋 **[API Reference](docs/API.md)** - Chi tiết về classes và methods
- 🔧 **[Development Guide](docs/DEVELOPMENT.md)** - Hướng dẫn phát triển
- 📝 **[Changelog](CHANGELOG.md)** - Lịch sử phát triển

## 🚀 **Mở rộng dự án**

### Tính năng có thể thêm:
- [ ] **Audio System**: Âm thanh 3D và ambient
- [ ] **Particle Effects**: Tuyết rơi, gió
- [ ] **Texture System**: Materials cao cấp
- [ ] **Post-processing**: Visual effects
- [ ] **VR/AR Support**: Immersive experience
- [ ] **Physics Engine**: Cannon.js hoặc Ammo.js
- [ ] **Model Loading**: GLTF/GLB models
- [ ] **Animation System**: Complex animations

### Performance Optimizations:
- [ ] **Level of Detail (LOD)**: Multi-resolution objects
- [ ] **Instancing**: Render nhiều objects hiệu quả
- [ ] **Occlusion Culling**: Ẩn objects không nhìn thấy
- [ ] **Texture Streaming**: Load textures on demand

## 🎓 **Learning Path**

### Beginner (Hiện tại)
1. ✅ Basic Three.js concepts
2. ✅ Scene, Camera, Renderer
3. ✅ Geometries và Materials
4. ✅ Lighting và Shadows
5. ✅ Basic animations

### Intermediate (Tiếp theo)
1. 🔄 Advanced materials và textures
2. 🔄 Post-processing effects
3. 🔄 Complex animations
4. 🔄 Physics integration
5. 🔄 Audio system

### Advanced (Tương lai)
1. ⏳ Custom shaders (GLSL)
2. ⏳ Compute shaders
3. ⏳ VR/AR development
4. ⏳ Performance optimization
5. ⏳ Real-time networking

## 🤝 **Đóng góp**

Dự án này được tạo cho mục đích học tập. Mọi ý kiến đóng góp và cải thiện đều được hoan nghênh!

## 📄 **License**

MIT License - Dự án học tập, sử dụng tự do.

---

**💡 Tip**: Bắt đầu bằng cách đọc code trong `src/js/main.js` và khám phá từng component!
