/**
 * 文本绘制工具
 * 用于 Canvas 2D 绘制时按像素宽度裁剪文本
 */

/**
 * 将文本截断到指定像素宽度内，并追加省略号。
 *
 * 调用方负责判断是否需要截断（本函数无条件追加 '...'）；
 * measureWidth 通常来自 ctx.measureText(text).width，依赖调用前已设置好的 ctx.font。
 */
export function truncateWithEllipsis(
  text: string,
  maxWidth: number,
  measureWidth: (text: string) => number,
): string {
  let truncated = text;
  while (truncated.length > 0 && measureWidth(truncated + '...') > maxWidth) {
    truncated = truncated.slice(0, -1);
  }
  return truncated + '...';
}
