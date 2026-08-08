import { defineConfig } from 'vitepress'

export default defineConfig({
  title: '視覺敘事工作室',
  description: '高三文科：用 AIGC 與影像編輯，把觀點轉成可信、清楚、可展示的視覺作品',
  base: '/F6_media/',
  lang: 'zh-Hant',
  lastUpdated: true,
  vite: { server: { watch: { ignored: ['**/.vitepress/dist/**'] } } },
  themeConfig: {
    logo: '/images/media-mark.svg',
    siteTitle: '視覺敘事工作室',
    nav: [
      { text: '課程首頁', link: '/' },
      { text: '第 0 課開始', link: '/unit-0/lesson-00-visual-communication' },
      { text: '創作資源', link: '/resources/' }
    ],
    sidebar: [
      { text: '課程導入', collapsed: false, items: [
        { text: '第 0 課：一張圖、一段影片，也是一種公共溝通', link: '/unit-0/lesson-00-visual-communication' }
      ] },
      { text: '單元一：從主題到一張圖文主視覺', collapsed: false, items: [
        { text: '單元地圖與作品', link: '/unit-1-visual-story/' },
        { text: '第 1 課：先說清楚你想讓誰看懂甚麼', link: '/unit-1-visual-story/lesson-01-creative-brief' },
        { text: '第 2 課：用 TapNow 生成第一張視覺草稿', link: '/unit-1-visual-story/lesson-02-prompt-design' },
        { text: '第 3 課：用 TapNow 圖生圖修改圖片', link: '/unit-1-visual-story/lesson-03-composition' },
        { text: '第 4 課：選出適合 Canva 排版的圖片', link: '/unit-1-visual-story/lesson-04-image-editing' },
        { text: '第 5 課：用 Canva 把文字放進畫面', link: '/unit-1-visual-story/lesson-05-typography-layout' },
        { text: '第 6 課：AI 圖像可以用，但不能不交代', link: '/unit-1-visual-story/lesson-06-responsible-ai' },
        { text: '第 7 課：用回饋把草稿改成可交付作品', link: '/unit-1-visual-story/lesson-07-feedback-iteration' },
        { text: '第 8 課：完成一張公共資訊圖文作品', link: '/unit-1-visual-story/lesson-08-final-poster' }
      ] },
      { text: '後續單元預告', collapsed: true, items: [
        { text: '單元二：AI 影片與剪映敘事', link: '/unit-2-video-story/' },
        { text: '單元三：用 Canva 完成公開展示', link: '/unit-3-publish/' }
      ] },
      { text: '創作資源與作品', collapsed: true, items: [
        { text: '創作資源', link: '/resources/' },
        { text: '作品交付格式', link: '/projects/' }
      ] }
    ],
    outline: { level: [2, 3], label: '本課內容' },
    search: { provider: 'local' },
    docFooter: { prev: '上一課', next: '下一課' },
    returnToTopLabel: '回到頁首', sidebarMenuLabel: '課程目錄',
    darkModeSwitchLabel: '顯示模式', lightModeSwitchTitle: '切換至淺色模式', darkModeSwitchTitle: '切換至深色模式',
    lastUpdated: { text: '更新日期' }
  }
})


