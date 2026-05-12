/**
 * Electron-demo renderer UI strings only.
 *
 * Maintenance: add keys to `en`, mirror under `zhCN`. New locales: add a
 * partial map + branch in `resolveMessages`.
 */
/** All UI message keys; English is the source of truth for required keys. */
export const en = {
  close: "Close",
  settings_title: "Settings",

  toolbar_vault: "Vault",
  toolbar_vault_tip: "Open a folder as a vault",
  toolbar_open: "Open",
  toolbar_save: "Save",
  toolbar_save_as: "Save As",
  toolbar_tip_vault_panel: "Toggle vault panel",
  toolbar_tip_outline: "Toggle outline",
  toolbar_tip_backlinks: "Toggle backlinks panel",
  toolbar_tip_search: "Search (Ctrl+F)",
  toolbar_tip_settings: "Settings",

  status_untitled: "Untitled",
  status_modified: " [modified]",
  status_stats: " | {words} words, {lines} lines",
  status_vault: " | Vault: {name}",
  status_error: " — Error: {message}",

  confirm_discard_unsaved: "You have unsaved changes. Discard them and switch files?",

  error_open_vault_for_wikilinks: "Open a vault before following wiki links.",

  vault_title: "Vault",
  vault_open_tip: "Open vault…",
  vault_new_file_tip: "New file at root",
  vault_new_folder_tip: "New folder at root",
  vault_empty_no_vault: "No vault opened. Click the folder button to choose a folder.",
  vault_empty_tree: "Vault is empty. Click + to create a note.",
  vault_ctx_new_file_here: "New file here",
  vault_ctx_new_folder_here: "New folder here",
  vault_ctx_open: "Open",
  vault_ctx_new_file_same: "New file in same folder",
  vault_ctx_rename: "Rename",
  vault_ctx_delete: "Delete",
  vault_trashed: "Moved {name} to Trash",

  outline_title: "Outline",
  outline_empty: "No headings",

  backlinks_title: "Backlinks",
  backlinks_no_file: "No active file",
  backlinks_header_scanning: "Backlinks · {linked} linked · … mentions",
  backlinks_header_done: "Backlinks · {linked} linked · {n} mentions",
  backlinks_header_done_one: "Backlinks · {linked} linked · 1 mention",
  backlinks_linked_section: "Linked mentions",
  backlinks_no_linked: "No linked mentions",
  backlinks_unlinked_section: "Unlinked mentions",
  backlinks_scanning: "Unlinked mentions — scanning…",
  backlinks_no_unlinked: "No unlinked mentions",
  backlinks_empty_snippet: "(empty)",

  search_find_ph: "Find…",
  search_replace_ph: "Replace…",
  search_prev_tip: "Previous match",
  search_next_tip: "Next match",
  search_replace: "Replace",
  search_replace_all: "All",
  search_replace_all_tip: "Replace all",
  search_close_tip: "Close (Esc)",
  search_results_none: "0 results",
  search_results_count: "{current} / {total}",

  settings_close_tip: "Close",
  settings_section_display: "Display",
  settings_section_font: "Font",
  settings_section_behavior: "Behavior",
  settings_language: "Language",
  settings_language_desc:
    "Controls this demo's chrome: translated UI strings (toolbar, side panels, dialogs) and the HTML document language (<html lang>) for accessibility. \"System default\" follows your OS/browser locale. Only English and Simplified Chinese bundles are shipped; other locales use English strings until translated.",
  settings_color_scheme: "Color scheme",
  settings_color_scheme_desc: "Light or dark theme",
  settings_scheme_light: "Light",
  settings_scheme_dark: "Dark",
  settings_line_numbers: "Line numbers",
  settings_line_numbers_desc: "Show line numbers in the gutter",
  settings_live_preview: "Live preview",
  settings_live_preview_desc: "Render markdown in real-time",
  settings_indent_guides: "Indent guides",
  settings_indent_guides_desc: "Show indentation guide lines",
  settings_max_width: "Content max width",
  settings_max_width_desc: "Limit line width for readability (e.g. 720px)",
  settings_max_width_ph: "e.g. 720px",
  settings_text_direction: "Text direction",
  settings_text_direction_desc: "Left-to-right or right-to-left",
  settings_dir_ltr: "Left to right",
  settings_dir_rtl: "Right to left",
  settings_font_size: "Font size",
  settings_font_size_desc: "Editor text size in pixels",
  settings_body_font: "Body font",
  settings_body_font_desc: "Font for prose content",
  settings_body_font_ph: "system-ui, sans-serif",
  settings_code_font: "Code font",
  settings_code_font_desc: "Monospace font for code blocks",
  settings_code_font_ph: "ui-monospace, monospace",
  settings_tab_size: "Tab size",
  settings_tab_size_desc: "Number of spaces per tab",

  lang_system: "System default",
  lang_en: "English",
  lang_zh_cn: "简体中文 (Simplified)",

  editor_img_view_source: "View source",
  editor_img_view_source_aria: "View image markdown source",
  editor_img_resize: "Drag to resize",
  editor_img_not_found: "⚠ image not found: {url}",
} as const;

export type MessageId = keyof typeof en;

const zhCN: Partial<Record<MessageId, string>> = {
  close: "关闭",
  settings_title: "设置",
  toolbar_vault: "库",
  toolbar_vault_tip: "将文件夹作为库打开",
  toolbar_open: "打开",
  toolbar_save: "保存",
  toolbar_save_as: "另存为",
  toolbar_tip_vault_panel: "显示/隐藏库侧栏",
  toolbar_tip_outline: "显示/隐藏大纲",
  toolbar_tip_backlinks: "显示/隐藏反向链接",
  toolbar_tip_search: "搜索 (Ctrl+F)",
  toolbar_tip_settings: "设置",
  status_untitled: "未命名",
  status_modified: " [已修改]",
  status_stats: " | {words} 词，{lines} 行",
  status_vault: " | 库：{name}",
  status_error: " — 错误：{message}",
  confirm_discard_unsaved: "有未保存的更改，确定要放弃并切换文件吗？",
  error_open_vault_for_wikilinks: "跟随维基链接前请先打开一个库。",
  vault_title: "库",
  vault_open_tip: "打开库…",
  vault_new_file_tip: "在根目录新建文件",
  vault_new_folder_tip: "在根目录新建文件夹",
  vault_empty_no_vault: "尚未打开库。点击文件夹按钮选择文件夹。",
  vault_empty_tree: "库为空。点击 + 新建笔记。",
  vault_ctx_new_file_here: "在此处新建文件",
  vault_ctx_new_folder_here: "在此处新建文件夹",
  vault_ctx_open: "打开",
  vault_ctx_new_file_same: "在同文件夹新建文件",
  vault_ctx_rename: "重命名",
  vault_ctx_delete: "删除",
  vault_trashed: "已将「{name}」移入废纸篓",
  outline_title: "大纲",
  outline_empty: "无标题",
  backlinks_title: "反向链接",
  backlinks_no_file: "没有活动文件",
  backlinks_header_scanning: "反向链接 · {linked} 条已链接 · … 提及",
  backlinks_header_done: "反向链接 · {linked} 条已链接 · {n} 处提及",
  backlinks_header_done_one: "反向链接 · {linked} 条已链接 · 1 处提及",
  backlinks_linked_section: "已链接提及",
  backlinks_no_linked: "无已链接提及",
  backlinks_unlinked_section: "未链接提及",
  backlinks_scanning: "未链接提及 — 扫描中…",
  backlinks_no_unlinked: "无未链接提及",
  backlinks_empty_snippet: "（空）",
  search_find_ph: "查找…",
  search_replace_ph: "替换…",
  search_prev_tip: "上一处",
  search_next_tip: "下一处",
  search_replace: "替换",
  search_replace_all: "全部",
  search_replace_all_tip: "全部替换",
  search_close_tip: "关闭 (Esc)",
  search_results_none: "0 条结果",
  search_results_count: "{current} / {total}",
  settings_close_tip: "关闭",
  settings_section_display: "显示",
  settings_section_font: "字体",
  settings_section_behavior: "行为",
  settings_language: "语言",
  settings_language_desc:
    "控制本演示界面：工具栏、侧栏、对话框等翻译文案，以及页面的 HTML 语言（<html lang>，用于无障碍等）。「跟随系统」使用操作系统/浏览器语言。当前仅提供英语与简体中文界面包；其它语言环境暂回退为英语，直到补充翻译。",
  settings_color_scheme: "配色",
  settings_color_scheme_desc: "浅色或深色主题",
  settings_scheme_light: "浅色",
  settings_scheme_dark: "深色",
  settings_line_numbers: "行号",
  settings_line_numbers_desc: "在装订线显示行号",
  settings_live_preview: "实时预览",
  settings_live_preview_desc: "实时渲染 Markdown",
  settings_indent_guides: "缩进参考线",
  settings_indent_guides_desc: "显示缩进对齐线",
  settings_max_width: "内容最大宽度",
  settings_max_width_desc: "限制行宽以提高可读性（如 720px）",
  settings_max_width_ph: "例如 720px",
  settings_text_direction: "文字方向",
  settings_text_direction_desc: "从左到右或从右到左",
  settings_dir_ltr: "从左到右",
  settings_dir_rtl: "从右到左",
  settings_font_size: "字号",
  settings_font_size_desc: "编辑器文字大小（像素）",
  settings_body_font: "正文字体",
  settings_body_font_desc: "正文内容使用的字体",
  settings_body_font_ph: "system-ui, sans-serif",
  settings_code_font: "代码字体",
  settings_code_font_desc: "代码块使用的等宽字体",
  settings_code_font_ph: "ui-monospace, monospace",
  settings_tab_size: "制表符宽度",
  settings_tab_size_desc: "每个制表符对应空格数",
  lang_system: "跟随系统",
  lang_en: "English",
  lang_zh_cn: "简体中文",
  editor_img_view_source: "查看源码",
  editor_img_view_source_aria: "查看图片 Markdown 源码",
  editor_img_resize: "拖动调整大小",
  editor_img_not_found: "⚠ 找不到图片：{url}",
};

function mergeMessages(partial: Partial<Record<MessageId, string>>): Record<MessageId, string> {
  const out = { ...en } as Record<MessageId, string>;
  for (const k of Object.keys(partial) as MessageId[]) {
    const v = partial[k];
    if (v !== undefined) out[k] = v;
  }
  return out;
}

/**
 * Resolve UI message table from a BCP 47 tag (`navigator.language`, stored
 * setting, etc.). Any `zh*` prefix uses the Simplified Chinese bundle; all
 * other tags use English until more bundles exist.
 */
export function resolveMessages(tag: string): Record<MessageId, string> {
  const raw = tag.toLowerCase().trim();
  if (raw.startsWith("zh")) return mergeMessages(zhCN);
  return { ...en } as Record<MessageId, string>;
}
