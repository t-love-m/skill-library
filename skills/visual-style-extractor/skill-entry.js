// 将以下对象插入到 index.html 中 "我的 Skill" (id: "mine") 的 skills 数组末尾，
// 在 better-microcopy 对象之后、skills 数组闭合 ] 之前。

{
  id: "visual-style-extractor",
  en: "visual-style-extractor",
  zh: "视觉风格提取器",
  stage: "build",
  desc: "从任意参考图片提取可复用视觉风格 DNA，输出结构化 JSON，用于稳定生成同风格的封面、海报、系列插画。",
  when: "看到喜欢的图片想提取画风反复使用时；做自媒体封面、产品海报需要风格一致时；建立个人图片风格库时。",
  tips: [
    "先在目标模型跑 2-3 张对比图再正式保存 style.json。",
    "字体只能提取大方向，精确字号需后期校准。",
    "一个 style.json 可适配多种媒介（摄影 / 3D / UI / 图表）。"
  ],
  func: ["提取", "风格", "JSON"],
  scene: ["做新界面", "打磨细节"],
  kw: "visual style extractor 视觉风格 提取 JSON 画风",
  status: "已收集",
  author: "你（fan）内化",
  license: "自用",
  install: "见 skills/visual-style-extractor/SKILL.md",
  src: "https://github.com/t-love-m/skill-library/blob/master/skills/visual-style-extractor/SKILL.md"
}
