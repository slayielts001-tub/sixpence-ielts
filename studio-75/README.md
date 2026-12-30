# Sixpence IELTS · Louis 的英语研习室

## 本地浏览

双击 `index.html` 打开首页。点击导航栏的「主讲老师」或首页的「认识主讲老师Louis」进入 `louis.html`，查看个人照片和完整履历。使用压缩包时，请先完整解压，保留两个 HTML 文件与 `assets` 文件夹的相对位置。

课程内容、课件、督学与成绩记录均可离线浏览。预约按钮沿用 Louis 的 [Calendly 30 分钟预约页](https://calendly.com/louis-yst/30min)，预约和查看 QS 外部榜单需要联网。

## 页面操作

- 在「课程内容」中选择学习方向。雅思备考默认展开。
- 在「备考规划」中点选三个阶段，查看当期任务、练习示例和灵动课程安排。
- 在「四科教学」切换科目。使用键盘时，方向键可切换选项，Home 和 End 可跳至第一项和最后一项。
- 点开课件、督学记录或成绩截图，可在同一组内翻页。点图片可放大局部，点「原图」可单独打开图片。按 Esc 关闭预览。

## 常用设置

| 项目 | 位置 | 当前设置 |
| --- | --- | --- |
| 字体和品牌色 | `assets/site.css` 顶部的 `:root` | `--display` 大标题，`--font` 正文和控件，`--ink` 标题，`--body` 正文，`--blue` 主色，`--accent` 点缀色 |
| 内容宽度与留白 | 同上 | `--measure` 上限 1180px，`--gutter` 左右边距，`--section` 区块间距，`--gap` 列间距 |
| 响应式布局 | `assets/site.css` 末段 | 990px 及以下使用折叠导航，740px 及以下采用手机布局，590px 及以下督学卡片单列 |
| 默认科目 | `index.html` 的 `data-default-panel` | `writing`，其他选项为 `speaking`、`listening`、`reading` |
| 三阶段示例 | `index.html` 的 `data-stage-summary` | 与三个阶段按钮一一对应，示例说明教学方法 |
| 图片预览 | `assets/skills.js` 的 `zoomFactor` 和 `maxDetailWidth` | 写作区放大至原始尺寸，其他图片放大系数 2，原图细节宽度参考上限 1440px |
| 预约地址 | `index.html` 与 `louis.html` | 两个页面的 Calendly 链接指向同一预约日程 |

页面尊重系统的「减少动态效果」偏好。修改课程结构时，保持按钮的 `data-panel` 与相应内容的 `id` 一致。替换图片时，同步更新放大链接、图片路径、替代文字及尺寸。

## 素材和来源

- 头像、品牌标志、课堂课件和学习记录沿用研习室现有素材。装饰插画在 `assets/london-line.svg`，首页纸飞机在 `index.html` 中。
- `assets/lessons` 包含《雅思课程简介 1.pptx》中的课件和补充的四科教学示例。写作和口语使用相同的 16∶9 预览框。写作区等比放大展示作文批注和前两条讨论记录，点击预览可查看完整文档，再点「放大」可按原始尺寸阅读。`writing-error-log.png` 使用 Louis 提供的新版 Task 1 / Task 2 作文错误统计表截图。
- `assets/supervision` 保留打卡、作业、词汇、讲义、按题型统计和已脱敏的微信反馈拼图。对外使用新截图前，请先检查姓名、头像和账号。
- 往期成绩统计中的前三项沿用《雅思课程简介 1.pptx》第 2 页，雅思 8.0 分的 3 位学员由 Louis 补充。四份案例的图片来自第 12 至 13 页，位于 `assets/results`。统计仅描述往期记录。
- 原始静态页面结构基于 Start Bootstrap Landing Page，许可在 `LICENSE-template.txt`。

## 本地字体

| 用途 | 字体 | 字重与排版 |
| --- | --- | --- |
| 首页主标题、各版块中文大标题 | [Noto Serif SC](https://github.com/google/fonts/tree/main/ofl/notoserifsc) | 600，标题字距 0.02–0.025em |
| 中文段落 | [Noto Sans SC](https://github.com/google/fonts/tree/main/ofl/notosanssc) | 400，正文默认行高 1.8 倍 |
| 导航、课程卡片小标题和操作按钮 | Noto Sans SC 与 Manrope | 600，当前导航项加重 |
| 品牌和英文标题、英文正文、成绩数字 | [Manrope](https://github.com/google/fonts/tree/main/ofl/manrope) | 标题 600–700，正文 400–500，成绩 650–700，成绩使用等宽数字 |

三个可变字体均以 WOFF2 格式存放在 `assets/fonts`，对应许可见同目录下的 `*-OFL.txt`。页面不请求外部字体服务。浏览器先用系统字体显示内容，字体加载好后自动切换。

中文宋体按两页大标题取字，黑体覆盖静态文案、课程切换、图片预览和其他控件。后续新增汉字若不在子集中，会使用设备上的中文字体。更新文案后，可在原项目根目录运行 `python3 work/subset-studio-fonts.py` 重建字库。构建脚本、原始字体和转换工具只保存在本地项目的 `work` 目录中，浏览网站无需安装工具。
