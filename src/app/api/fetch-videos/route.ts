import { NextResponse } from "next/server";

export async function POST() {
  const webhookUrl = process.env.N8N_WEBHOOK_URL;

  if (!webhookUrl) {
    return NextResponse.json(
      { success: false, error: "N8N_WEBHOOK_URL 未設定" },
      { status: 500 }
    );
  }

  try {
    const response = await fetch(webhookUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ action: "fetch-latest" }),
    });

    if (!response.ok) {
      return NextResponse.json(
        {
          success: false,
          error: `n8n 回應錯誤：${response.status} ${response.statusText}`,
        },
        { status: 502 }
      );
    }

    const data = await response.json();

    // n8n 回傳的資料可能是陣列或物件，統一處理
    const videos = Array.isArray(data)
      ? data
      : data.videos || data.items || [];

    return NextResponse.json({
      success: true,
      videos,
      count: videos.length,
      fetchedAt: new Date().toISOString(),
    });
  } catch {
    return NextResponse.json(
      { success: false, error: "無法連線到 n8n workflow" },
      { status: 502 }
    );
  }
}
