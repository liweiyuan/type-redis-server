// 解析 RESP 协议
export function parseRESP(data: string): string[] {
  const lines = data.split('\r\n');
  const result: string[] = [];
  
  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    if (line.startsWith('*')) {
      // 数组长度行，跳过
      continue;
    } else if (line.startsWith('$')) {
      // 参数长度行，跳过
      continue;
    } else if (line.length > 0) {
      // 参数值行
      result.push(line);
    }
  }
  
  return result;
}

// 格式化 RESP 响应
export function formatRESP(response: string): string {
  if (response === '(nil)') {
    return '$-1'; // Redis 中 nil 的表示
  }
  if (response.startsWith('ERR')) {
    return '-' + response; // 错误信息
  }
  return '+' + response; // 简单字符串
}