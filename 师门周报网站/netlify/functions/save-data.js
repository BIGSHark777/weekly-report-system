import { NetlifyKV } from '@netlify/kv';

export default async (req) => {
  try {
    // 解析前端传过来的周报数据
    const body = await req.json();
    if (!body) {
      return new Response(JSON.stringify({ success: false, msg: '没有接收到数据' }), {
        status: 400,
        headers: { 'Content-Type': 'application/json' }
      });
    }

    // 连接 Netlify KV 存储（数据存这里，所有人都能访问）
    const kv = new NetlifyKV({
      url: Deno.env.get('NETLIFY_KV_URL'),
    });

    // 把数据存入 KV，键名固定为 "weeklyReportData"
    await kv.set('weeklyReportData', JSON.stringify(body));

    // 返回保存成功的提示
    return new Response(JSON.stringify({ success: true, msg: '数据保存到服务器成功' }), {
      headers: { 'Content-Type': 'application/json' }
    });
  } catch (err) {
    // 出错时返回提示
    return new Response(JSON.stringify({ success: false, msg: '保存失败：' + err.message }), {
      status: 500,
      headers: { 'Content-Type': 'application/json' }
    });
  }
};

// 只允许 POST 请求（前端保存数据时用 POST）
export const config = {
  method: ['POST'],
};