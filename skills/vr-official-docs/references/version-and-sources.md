# 版本与来源

## 读版本的顺序

越靠前越接近"实际在跑的版本"。前一项能读到就不用后一项；两项读出来不一致时，以前一项为准并在小结里指出不一致。

1. 已安装的包：用包管理器列出实际装上的版本。
2. 锁文件：记录了上次安装解析出的确切版本。
3. 依赖清单：通常只是一个范围，只在前两项都没有时用，并在出处里注明"按清单范围的下限/上限查"。

| 生态 | 已装版本（命令） | 锁文件 | 依赖清单 | 运行时版本写在哪 |
|---|---|---|---|---|
| Node.js | `npm ls <包>`、`pnpm why <包>`、`yarn why <包>` | `package-lock.json`、`pnpm-lock.yaml`、`yarn.lock` | `package.json` | `.nvmrc`、`.node-version`、`package.json` 的 `engines`、`node -v` |
| Python | `pip show <包>`、`uv pip show <包>` | `uv.lock`、`poetry.lock`、`Pipfile.lock`、钉死版本的 `requirements.txt` | `pyproject.toml`、`requirements*.in` | `.python-version`、`requires-python`、`python --version` |
| Java / Kotlin | `mvn dependency:tree`、`gradle dependencies` | `gradle.lockfile`（启用时） | `pom.xml`、`build.gradle(.kts)`、版本目录 `libs.versions.toml` | `maven.compiler.release`、`toolchain` 配置、`.sdkmanrc` |
| Go | `go list -m <模块>` | `go.sum` | `go.mod` | `go.mod` 的 `go` / `toolchain` 行 |
| Rust | `cargo tree -i <包>` | `Cargo.lock` | `Cargo.toml` | `rust-toolchain.toml` |
| .NET | `dotnet list package` | `packages.lock.json`（启用时） | `*.csproj`、`Directory.Packages.props` | `global.json`、`TargetFramework` |
| PHP | `composer show <包>` | `composer.lock` | `composer.json` | `composer.json` 的 `require.php` |

没有列出的生态照同样的思路找：先找"装了什么"，再找"锁了什么"，最后才看"声明了什么"。

还要注意：

- 框架的插件、适配器和框架本体各有版本，文档也各自分开，分别记。
- 构建工具、测试框架、代码生成器的配置写法同样依赖版本，改它们的配置时也要先读版本。
- 外部服务（云服务、第三方 HTTP 接口）看接口版本：请求头、网址里的版本段或 SDK 版本，按那个版本的接口文档查。

## 找对应版本的文档

- 文档网址里常带版本段，例如 `docs.sqlalchemy.org/en/20/`、`docs.djangoproject.com/en/5.1/`、`nodejs.org/docs/latest-v20.x/api/`。把它换成项目装的版本。
- 页面上有版本切换器时，切换后确认网址或页眉里的版本确实变了。
- 只提供最新版文档的项目：打开它的发布说明或 CHANGELOG，从项目装的版本读到文档对应的版本，确认用到的 API 在这一段里没有改动、弃用或新增。这时出处写两条：文档页和发布说明。
- 平台特性（浏览器 API、语言新语法）还要确认目标环境支持：看标准文档和官方或公认的兼容性数据，结合项目声明的目标浏览器或运行时版本判断。

## 退到已装包里的材料

文档不可用时，锁定版本的包本身就是这个版本最直接的说明：

| 材料 | 常见位置 |
|---|---|
| 类型声明 | `node_modules/<包>/*.d.ts`、Python 包里的 `.pyi` 或类型注解 |
| 文档字符串与源码 | 虚拟环境的 `site-packages/<包>/`、Go 模块缓存、`~/.cargo/registry/src/` |
| 包自带的 README、CHANGELOG | 包目录根下 |

出处写成"包名 版本 + 包内相对路径 + 行号或符号名"。源码说明的是"现在怎么实现"，不等于官方承诺的行为；依据源码做出的判断，仍要由阶段 4 的测试验证一次。
