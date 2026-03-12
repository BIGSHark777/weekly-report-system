import { NetlifyKV } from '@netlify/kv';

export default async () => {
  try {
    // 连接 Netlify KV 存储
    const kv = new NetlifyKV({
      url: Deno.env.get('NETLIFY_KV_URL'),
    });

    // 读取之前保存的周报数据（键名和保存时一致：weeklyReportData）
    const data = await kv.get('weeklyReportData') || '{}';

    // 返回数据给前端
    return new Response(JSON.stringify({ success: true, data: JSON.parse(data) }), {
      headers: { 'Content-Type': 'application/json' }
    });
  } catch (err) {
    return new Response(JSON.stringify({ success: false, msg: '读取失败：' + err.message }), {
      status: 500,
      headers: { 'Content-Type': 'application/json' }
    });
  }
};

// 只允许 GET 请求（前端读取数据时用 GET）
export const config = {
  method: ['GET'],
};