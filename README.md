# 天文光谱数据立方体可视化平台 (AstroCube Visualizer)

基于 Vue 3 + Three.js + Julia Genie 的天文光谱数据立方体（Data Cube）Web 端可视化分析平台。

## 🌟 功能特性

### 前端特性
- **3D 体渲染**：基于 Three.js 自定义 ShaderMaterial 实现光线投射（Ray Casting）算法
- **多波段 RGB 融合**：支持基于光谱线物理红移计算伪彩色
- **传输函数编辑器**：可交互编辑 1D/2D/3D 传输函数（RGBA 通道）
- **源目标标记**：在 3D 空间中标记星系/星云位置，支持光谱特征弹窗
- **光谱剖面实时绘制**：点击 3D 空间任意点提取该坐标的光谱曲线
- **实时参数调节**：采样率、亮度、密度、阈值等渲染参数实时调整

### 后端特性
- **FITS 数据解析**：使用 FITSIO.jl 解析标准天文 FITS 文件
- **WCS 坐标转换**：使用 WCS.jl 进行世界坐标系统转换
- **Zarr 降采样金字塔**：多分辨率层级存储，支持按需加载
- **源目标检测**：基于 Photometry.jl 的源提取和测光（3D 连通区域分析）
- **TileDB 集成**：支持时空分块和压缩的光谱数据存储
- **WebSocket 协作**：多用户实时协作标注，操作历史广播
- **VO Table 导出**：符合 IVOA 标准的批量导出功能

## 📁 项目结构

```
p87/
├── frontend/                 # Vue 3 前端项目
│   ├── src/
│   │   ├── components/       # Vue 组件
│   │   │   ├── Viewer3D.vue       # 3D 体渲染主组件
│   │   │   ├── Sidebar.vue        # 侧边控制面板
│   │   │   ├── SpectrumPopup.vue  # 光谱弹窗
│   │   │   └── SourceInfoPanel.vue # 源信息面板
│   │   ├── shaders/          # GLSL 着色器
│   │   │   ├── volumeVertex.glsl   # 顶点着色器
│   │   │   └── volumeFragment.glsl # 片元着色器（光线投射）
│   │   ├── stores/           # Pinia 状态管理
│   │   ├── utils/            # 工具函数
│   │   ├── App.vue           # 根组件
│   │   └── main.js           # 入口文件
│   ├── package.json
│   └── vite.config.js
│
└── backend/                  # Julia Genie 后端项目
    ├── src/
    │   ├── app.jl            # 主应用和 API 路由
    │   ├── FITSProcessor.jl  # FITS 文件处理模块
    │   ├── SourceDetection.jl # 源目标检测模块
    │   ├── ZarrPyramid.jl    # Zarr 金字塔模块
    │   └── VOExport.jl       # VO Table 导出模块
    ├── data/                 # 数据存储目录
    │   ├── zarr/             # Zarr 金字塔数据
    │   └── tiledb/           # TileDB 数据
    └── Project.toml
```

## 🚀 快速开始

### 前端开发

```bash
cd frontend
npm install
npm run dev      # 开发模式 (http://localhost:5173)
npm run build    # 生产构建
```

### 后端开发

```bash
cd backend
julia --project=.
using Pkg
Pkg.instantiate()
include("src/app.jl")  # 启动服务器 (http://localhost:8080)
```

## 🎨 核心技术

### 体渲染算法（光线投射）

```glsl
// volumeFragment.glsl 核心逻辑
for (int i = 0; i < 512; i++) {
    vec3 pos = ro + rd * t;
    vec3 uvw = (pos - boxMin) / (boxMax - boxMin);
    float intensity = texture3D(uVolumeData, uvw).r;
    vec4 color = applyTransferFunction(intensity);
    
    // 前向合成（Front-to-Back Compositing）
    dst.rgb += (1.0 - dst.a) * color.rgb * color.a;
    dst.a += (1.0 - dst.a) * color.a;
}
```

### 传输函数

传输函数将体数据强度值映射到 RGBA 颜色：
- R/G/B 通道：控制颜色输出
- Alpha 通道：控制不透明度

用户可通过拖拽控制点实时调整传输函数曲线。

## 📡 API 接口

### 数据立方体
- `GET /api/cube/:id` - 获取数据立方体信息
- `GET /api/cube/:id/slice` - 获取数据切片
- `GET /api/cubes` - 列出可用立方体

### 光谱数据
- `GET /api/spectrum?x=&y=&z=` - 获取指定位置光谱

### 源目标管理
- `GET /api/sources` - 获取源列表
- `POST /api/sources` - 添加源
- `PUT/DELETE /api/sources/:id` - 更新/删除源
- `POST /api/sources/export` - 导出 VO Table
- `POST /api/detect-sources` - 自动检测源

### 文件上传
- `POST /api/fits/upload` - 上传 FITS 文件

### 坐标转换
- `POST /api/wcs/convert` - 像素坐标转世界坐标

## 🔧 技术栈

**前端**：
- Vue 3 (Composition API)
- Three.js + 自定义 GLSL Shaders
- Pinia 状态管理
- Vite 构建工具
- Chart.js 光谱绘制

**后端**：
- Julia + Genie 框架
- FITSIO.jl - FITS 文件 IO
- WCS.jl - 世界坐标系统
- Photometry.jl - 测光分析
- Zarr - 分块数组存储
- TileDB - 多维数组数据库
- WebSockets - 实时协作

## 📊 数据流程

1. **上传**：用户上传 FITS 格式光谱立方体
2. **预处理**：解析 WCS 信息，创建 Zarr 降采样金字塔
3. **存储**：原始数据存入 TileDB，多分辨率数据存入 Zarr
4. **可视化**：前端按需加载数据块，使用光线投射渲染
5. **交互**：用户标记源、调整传输函数、提取光谱
6. **导出**：支持 VO Table 格式导出标注结果

## 🤝 多用户协作

使用 WebSocket + CRDT（无冲突复制数据类型）实现：
- 标注操作实时广播
- 操作历史自动合并
- 离线操作同步支持

## 📄 IVOA 兼容

导出的 VO Table 符合国际虚拟天文台联盟（IVOA）标准，支持：
- 标准 XML 格式
- 可扩展字段定义
- 单位和描述元数据

---

**项目状态**：核心功能已实现，可用于演示和开发
