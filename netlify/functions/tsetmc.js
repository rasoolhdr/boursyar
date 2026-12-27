
exports.handler = async function(event) {
  const symbol = (event.queryStringParameters?.symbol || "").trim();

  if (!symbol) {
    return {
      statusCode: 400,
      body: JSON.stringify({error:"نام نماد وارد نشده است"})
    };
  }

  try {
    const url =
      "https://cdn.tsetmc.com/api/Instrument/GetInstrumentSearch/" +
      encodeURIComponent(symbol);

    const response = await fetch(url, {
      headers: {
        "User-Agent": "Mozilla/5.0",
        "Referer": "https://www.tsetmc.com/"
      }
    });

    if (!response.ok) {
      throw new Error("خطا در دریافت اطلاعات بازار");
    }

    const data = await response.json();

    return {
      statusCode: 200,
      headers: {
        "Content-Type": "application/json; charset=utf-8",
        "Access-Control-Allow-Origin": "*"
      },
      body: JSON.stringify({
        success: true,
        symbol: symbol,
        updatedAt: new Date().toISOString(),
        data: data
      })
    };
  } catch (error) {
    return {
      statusCode: 502,
      body: JSON.stringify({
        success: false,
        error: error.message
      })
    };
  }
};
