"use client";

import { useEffect, useRef, useState } from "react";

declare global {
  interface Window {
    TradingView: any;
  }
}

export default function Home() {
  const [input, setInput] = useState("BTC/USDT");
  const [exchange, setExchange] = useState("BINANCE");
  const [theme, setTheme] = useState<"light" | "dark">("light");
  const chartRef = useRef<HTMLDivElement>(null);
  const [scriptLoaded, setScriptLoaded] = useState(false);

  useEffect(() => {
    if (!document.getElementById("tradingview-widget-script")) {
      const script = document.createElement("script");
      script.id = "tradingview-widget-script";
      script.src = "https://s3.tradingview.com/tv.js";
      script.async = true;
      script.onload = () => setScriptLoaded(true);
      document.body.appendChild(script);
    } else {
      setScriptLoaded(true);
    }
  }, []);

  useEffect(() => {
    if (!scriptLoaded || !chartRef.current || !window.TradingView) return;

    chartRef.current.innerHTML = "";

    new window.TradingView.widget({
      autosize: true,
      symbol: `${exchange}:${input.replace("/", "").toUpperCase()}`,
      interval: "60",
      timezone: "Etc/UTC",
      theme: theme,
      style: "1",
      locale: "en",
      container_id: "tradingview_chart",
    });
  }, [input, exchange, theme, scriptLoaded]);

  return (
    <div
      style={{
        fontFamily: "Inter, sans-serif",
        minHeight: "100vh",
        background: theme === "light" ? "#f5f5f5" : "#1e1e1e",
        padding: "50px 20px",
        transition: "background 0.3s",
      }}
    >
      <h1
        style={{
          textAlign: "center",
          marginBottom: 30,
          fontSize: 28,
          color: theme === "light" ? "#333" : "#f5f5f5",
          fontWeight: 600,
        }}
      >
        TradingView نمودار کندل ارز با 📊
      </h1>


      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          gap: 15,
          justifyContent: "center",
          marginBottom: 30,
        }}
      >
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="مثلاً BTC/USDT"
          style={{
            flex: "1 1 200px",
            padding: "12px 15px",
            fontSize: 16,
            borderRadius: 8,
            border: "1px solid #ccc",
            outline: "none",
          }}
        />
        <select
          value={exchange}
          onChange={(e) => setExchange(e.target.value)}
          style={{
            padding: "12px 15px",
            fontSize: 16,
            borderRadius: 8,
            border: "1px solid #ccc",
            background: theme === "light" ? "#fff" : "#333",
            color: theme === "light" ? "#000" : "#f5f5f5",
          }}
        >
          <option value="BINANCE">Binance</option>
          <option value="COINBASE">Coinbase</option>
          <option value="KRAKEN">Kraken</option>
        </select>
        <select
          value={theme}
          onChange={(e) => setTheme(e.target.value as "light" | "dark")}
          style={{
            padding: "12px 15px",
            fontSize: 16,
            borderRadius: 8,
            border: "1px solid #ccc",
            background: theme === "light" ? "#fff" : "#333",
            color: theme === "light" ? "#000" : "#f5f5f5",
          }}
        >
          <option value="light">Light</option>
          <option value="dark">Dark</option>
        </select>
      </div>

      <div
        style={{
          maxWidth: 900,
          margin: "0 auto",
          background: theme === "light" ? "#fff" : "#2c2c2c",
          padding: 15,
          borderRadius: 12,
          boxShadow: theme === "light" ? "0 4px 20px rgba(0,0,0,0.1)" : "0 4px 20px rgba(0,0,0,0.5)",
        }}
      >
        <div
          id="tradingview_chart"
          ref={chartRef}
          style={{ height: 600, borderRadius: 12 }}
        />
      </div>
    </div>
  );
}
