# SmartFarm

智慧农场监测系统，面向鸡舍环境监测和农作物产量预测，提供本机开发用的注册、登录和主功能工作台。

## 项目结构

基于 Flask 的单体应用，采用「后端路由 + Jinja2 模板 + 静态资源 + SQLite 存储」结构：

```

SmartFarm/
├── app.py                  # Flask 应用主入口：路由、认证、CSRF、SQLite 数据库
├── requirements.txt        # Python 依赖声明（Flask / Flask-WTF / email-validator）
├── README.md               # 项目说明
├── .gitignore              # Git 忽略规则（含 instance/ 与虚拟环境）
├── templates/              # Jinja2 服务端模板
│   ├── index.html          # 首页（产品介绍落地页）
│   ├── login.html          # 登录页
│   ├── register.html       # 注册页
│   └── dashboard.html      # 登录后的工作台（主功能占位）
├── static/                 # 静态资源
│   ├── css/
│   │   └── style.css       # 全站样式
│   └── js/
│       └── main.js         # 前端交互脚本（轮播、菜单等）
└── tests/
    └── test_app.py         # 认证流程单元测试
```

运行时会在项目根目录自动生成 `instance/`（已被 `.gitignore` 忽略），其中 `smartfarm.sqlite3` 保存用户数据，`users` 表的密码仅以 Werkzeug 哈希形式存储。

## 运行应用

从工作区根目录运行：

```powershell
pip install -r .\requirements.txt
$env:SECRET_KEY = (& python -c "import secrets; print(secrets.token_hex(32))")
python app.py
```

也可以进入本项目目录后运行：

```powershell
python -m venv .venv
.\.venv\Scripts\Activate.ps1
pip install -r .\requirements.txt
$env:SECRET_KEY = (& python -c "import secrets; print(secrets.token_hex(32))")
python app.py
```

打开 <http://127.0.0.1:5000>。用户数据保存在 `instance\smartfarm.sqlite3`，密码只以 Werkzeug 哈希形式存储。

**安全提示：** 当前开发服务器使用本机 HTTP。POST 表单不会把密码放进 URL，但 HTTP 不加密网络传输；仅在本机回环地址使用，不要开放到局域网或互联网。正式部署前需配置 HTTPS 和强随机 `SECRET_KEY`。

## 测试账号

本机 `instance\smartfarm.sqlite3` 中已有一个可用的测试账号（来自 `tests\test_app.py` 用例数据，仅存于本地数据库，不随 git 提交）：

| 字段 | 值 |
|------|-----|
| 用户 ID | `farm-owner` |
| 邮箱 | `owner@example.com` |
| 密码 | `Farm2026` |

登录页的账号框可填用户 ID 或邮箱。其他机器 clone 后没有这个账号，需先访问 `/register` 注册（密码 8–64 位，仅限字母和数字且两者都要包含）。

## 运行测试

在项目目录运行：

```powershell
python -m unittest discover -s tests
```

从工作区根目录运行：

```powershell
python -m unittest discover -s .\SmartFarm\tests
```
