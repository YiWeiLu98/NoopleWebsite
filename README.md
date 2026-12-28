# NoopleWebsite

Noople Noodle House（牛婆婆面饺荟）餐厅官网，地址 7-3003 Kingsway, Burnaby, BC。

线上网址：https://yiweilu98.github.io/NoopleWebsite/

使用原生 HTML、CSS 和 JavaScript 开发，没有框架，不需要安装依赖或构建。支持电脑、平板和手机。

## 页面

| 文件 | 内容 |
|---|---|
| `html/index.html` | 首页：轮播、招聘、地址、品牌介绍 |
| `html/menu.html` | 菜单：七大分类和全部菜品 |
| `html/location.html` | 地址和联系方式 |
| `html/press.html` | 媒体报道 |
| `html/team.html` | 团队 |
| `html/photos.html` | 相册 |
| `html/catering.html` | 宴会和外卖订餐 |
| `html/group-deals.html` | 团购优惠 |

## 目录结构

```
Noople_Website/
├── index.html               网址入口，自动打开 html/index.html
├── html/                    八个页面
├── css/style.css            全站样式
├── js/script.js             汉堡菜单、轮播、进入动画、相册大图
└── images/
    ├── brand/               品牌 Logo
    ├── menu/                菜品照片，按菜单分类存放
    │   ├── noodles/
    │   │   ├── signatures/      特色招牌
    │   │   ├── noodle-soups/    汤面
    │   │   ├── dry-noodles/     拌面
    │   │   ├── combos/          超值套餐
    │   │   └── add-ons/         加料
    │   ├── wontons/             馄饨
    │   ├── dim-sum/             点心
    │   ├── fish-and-chips/      炸鱼配薯条
    │   ├── fried-chicken/       炸鸡
    │   ├── appetizers/          小吃
    │   ├── rice-bowls/          餐盒
    │   └── drinks/              饮品
    ├── restaurant/          餐厅环境照片
    ├── team/                团队照片
    └── gallery/             其他展示照片
```

空文件夹里的 `.gitkeep` 只用来让 Git 保留文件夹，放入照片后可以删除。

## 本地运行

需要安装 Python 3。在项目根目录运行：

```
python -m http.server 8000 --bind 127.0.0.1
```

然后打开 http://127.0.0.1:8000/html/index.html 。如果看到旧内容，按 `Ctrl+F5` 强制刷新。

## 发布

网站通过 GitHub Pages 从 `main` 分支发布。推送到 `main` 后会自动更新，通常需要几分钟。

## 图片命名规则

- 中式菜品用简短拼音，例如 `xiaolongbao.jpg`；西式菜品用简短英文，例如 `basa.jpg`。
- 全部小写，不用空格和中文。
- 加料统一加 `jialiao-` 前缀，例如 `jialiao-jiandan.jpg`，避免和面食重名。
- 七大分类图用 `category-` 前缀，放在 `images/menu/` 下，例如 `category-wontons.jpg`。
- 首页和 Menu 页面共用同一份菜品照片，不重复保存。

## 日常维护

**添加或更换菜品照片**：在 `html/menu.html` 里找到这道菜的 `<img>`，按 `src` 里的文件名把照片放进对应文件夹即可，不用改代码。还没有照片的菜品会自动显示 Logo。菜品照片需要是 `.jpg`，建议宽 1200–1600px、4:3、200 KB 以内。

**修改菜名或价格**：在 `html/menu.html` 里搜索菜品编号（例如 `S1`），修改对应卡片。

**更换首页轮播**：修改 `html/index.html` 里 `hero_slide` 的图片路径和 `alt` 文字，指示点数量会自动更新。

**更换其他页面的占位图**：修改 `<img>` 的 `src`，并删除 `is_placeholder` 类。

**修改导航栏或页脚**：八个页面各有一份相同的代码，需要同步修改。

## 待补充

- Order Now、Instagram 和小红书的正式链接（目前是 `href="#"`）
- 营业时间
- Group Deals 页面的微信、WhatsApp 和团购宣传图片
- Press 和 Team 页面的正式内容
- 其余菜品、团队和餐厅照片
