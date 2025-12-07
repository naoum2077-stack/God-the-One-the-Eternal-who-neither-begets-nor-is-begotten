/**
 * Professional Trading Analysis Engine
 * Advanced AI-powered decision making system for forex trading
 */

/**
 * Analyze multiple technical indicators to generate trading signals
 * This is the core AI engine that powers the professional analysis
 */
function analyzeIndicators(data) {
    const { mfi, rsi, stochK, stochD, adx, atr, ema, currentPrice } = data;
    
    let signals = [];
    let overallSignal = "WAIT";
    let confidence = 50;
    
    // MFI Analysis - Money Flow Index
    if (mfi < 20) {
        signals.push("MFI: Strong Buy Signal (Oversold Condition)");
        confidence += 15;
    } else if (mfi > 80) {
        signals.push("MFI: Strong Sell Signal (Overbought Condition)");
        confidence += 15;
    } else if (mfi < 30) {
        signals.push("MFI: Potential Buy Opportunity");
        confidence += 8;
    } else if (mfi > 70) {
        signals.push("MFI: Potential Sell Opportunity");
        confidence += 8;
    }
    
    // RSI Analysis - Relative Strength Index
    if (rsi < 30) {
        signals.push("RSI: Strong Buy Signal (Oversold)");
        confidence += 12;
    } else if (rsi > 70) {
        signals.push("RSI: Strong Sell Signal (Overbought)");
        confidence += 12;
    } else if (rsi < 40) {
        signals.push("RSI: Weak Buy Signal");
        confidence += 5;
    } else if (rsi > 60) {
        signals.push("RSI: Weak Sell Signal");
        confidence += 5;
    }
    
    // Stochastic Analysis
    if (stochK < 20 && stochD < 20) {
        signals.push("Stochastic: Strong Buy Signal");
        confidence += 10;
    } else if (stochK > 80 && stochD > 80) {
        signals.push("Stochastic: Strong Sell Signal");
        confidence += 10;
    } else if (stochK > stochD && stochK < 30) {
        signals.push("Stochastic: Bullish Crossover Possible");
        confidence += 7;
    } else if (stochK < stochD && stochK > 70) {
        signals.push("Stochastic: Bearish Crossover Possible");
        confidence += 7;
    }
    
    // ADX Analysis - Trend Strength
    if (adx > 25) {
        signals.push("ADX: Strong Trend Detected (" + adx.toFixed(1) + ")");
        confidence += 8;
    } else if (adx < 20) {
        signals.push("ADX: Weak Trend (" + adx.toFixed(1) + ")");
        confidence -= 5;
    }
    
    // EMA Analysis - Price vs Moving Average
    if (currentPrice > ema) {
        signals.push("Price Above EMA: Bullish Trend");
        confidence += 6;
    } else if (currentPrice < ema) {
        signals.push("Price Below EMA: Bearish Trend");
        confidence += 6;
    }
    
    // Determine overall signal based on consensus
    const buySignals = signals.filter(s => s.includes("Buy")).length;
    const sellSignals = signals.filter(s => s.includes("Sell")).length;
    
    if (buySignals > sellSignals && buySignals >= 2) {
        overallSignal = "BUY";
        confidence = Math.min(95, confidence);
    } else if (sellSignals > buySignals && sellSignals >= 2) {
        overallSignal = "SELL";
        confidence = Math.min(95, confidence);
    } else {
        overallSignal = "WAIT";
        confidence = Math.max(30, Math.min(70, confidence));
    }
    
    return {
        signal: overallSignal,
        confidence: Math.round(confidence),
        signals: signals
    };
}

/**
 * Get timeframe-specific trading strategy
 * Professional strategies based on market research for each timeframe
 */
function getTimeframeStrategy(timeframe) {
    const strategies = {
        "1min": {
            name: "Ultra-Fast Scalping",
            description: "Ultra-fast scalping strategy for very short-term trades. Focus on RSI and Stochastic indicators for entry signals and take quick profits. Extremely high risk, requires tight stop-losses.",
            risk: "Very High",
            positionSize: "Very Small"
        },
        "5min": {
            medium: "Fast Scalping",
            description: "Fast scalping strategy with moderate speed. Use MFI and RSI with moving averages to confirm trend direction. Quick entries and exits with disciplined profit-taking.",
            risk: "High",
            positionSize: "Small"
        },
        "15min": {
            name: "Short-Term Intraday",
            description: "Short-term intraday strategy. Watch candle formations with ADX and Stochastic indicators to identify optimal entry points. Balance speed with risk management.",
            risk: "Medium to High",
            positionSize: "Medium"
        },
        "30min": {
            name: "Medium-Term Intraday",
            description: "Medium-term intraday strategy. Use EMA and MFI with momentum indicators to identify entry and exit points. Focus on trend-following with proper risk controls.",
            risk: "Medium",
            positionSize: "Medium to Large"
        },
        "45min": {
            name: "Longer Intraday",
            description: "Longer intraday strategy. Focus on overall trend direction with ADX and ATR for risk management. Patiently wait for high-probability setups.",
            risk: "Medium to Low",
            positionSize: "Large"
        },
        "1h": {
            name: "Short-Term Swing",
            description: "Short-term swing strategy. Monitor candle patterns with momentum and trend indicators to identify good entry points. Balance patience with opportunity capture.",
            risk: "Medium",
            positionSize: "Large"
        },
        "2h": {
            name: "Medium Swing",
            description: "Medium swing strategy. Watch candle formations with momentum and trend analysis to identify quality entry points. Emphasize risk-reward optimization.",
            risk: "Low to Medium",
            positionSize: "Very Large"
        },
        "3h": {
            name: "Medium to Long Swing",
            description: "Medium to long swing strategy. Focus on overall trend direction and major economic influences. Wait for confluence of multiple factors before entering.",
            risk: "Low",
            positionSize: "Very Large"
        },
        "4h": {
            name: "Medium-Term Trend Following",
            description: "Medium-term trend following strategy. Use EMA and ADX with Fibonacci levels to identify entry points. Focus on riding significant trends with proper stops.",
            risk: "Low",
            positionSize: "Very Large"
        },
        "1day": {
            name: "Long-Term Trend Following",
            description: "Long-term trend following strategy. Focus on overall market direction with momentum indicators and major support/resistance levels. Patience is key for large moves.",
            risk: "Very Low",
            positionSize: "Very Large"
        },
        "1week": {
            name: "Long-Term Investment",
            description: "Long-term investment strategy. Monitor major economic indicators and overall market sentiment. Look for fundamental shifts that drive long-term directional moves.",
            risk: "Very Low",
            positionSize: "Very Large"
        }
    };
    
    // Fix the typo in 5min strategy
    strategies["5min"] = {
        name: "Fast Scalping",
        description: "Fast scalping strategy with moderate speed. Use MFI and RSI with moving averages to confirm trend direction. Quick entries and exits with disciplined profit-taking.",
        risk: "High",
        positionSize: "Small"
    };
    
    return strategies[timeframe] || strategies["1h"];
}

/**
 * Load TradingView chart with professional settings
 */
function loadChart(pair, timeframe) {
    // Format symbol for TradingView (remove slash)
    const formattedPair = pair.replace('/', '');
    
    // Convert timeframe to TradingView format
    let tvTimeframe = timeframe;
    if (timeframe === '1min') tvTimeframe = '1';
    if (timeframe === '5min') tvTimeframe = '5';
    if (timeframe === '15min') tvTimeframe = '15';
    if (timeframe === '30min') tvTimeframe = '30';
    if (timeframe === '45min') tvTimeframe = '45';
    if (timeframe === '1h') tvTimeframe = '60';
    if (timeframe === '2h') tvTimeframe = '120';
    if (timeframe === '3h') tvTimeframe = '180';
    if (timeframe === '4h') tvTimeframe = '240';
    if (timeframe === '1day') tvTimeframe = 'D';
    if (timeframe === '1week') tvTimeframe = 'W';
    
    // Clear container
    const chartContainer = document.getElementById('tradingview-chart');
    chartContainer.innerHTML = '';
    
    // Create chart div
    const chartDiv = document.createElement('div');
    chartDiv.id = 'tv-chart-container';
    chartDiv.style.height = '100%';
    chartContainer.appendChild(chartDiv);
    
    // Load TradingView widget
    new TradingView.widget({
        "autosize": true,
        "symbol": `FX_IDC:${formattedPair}`,
        "interval": tvTimeframe,
        "timezone": "Etc/UTC",
        "theme": "dark",
        "style": "1",
        "locale": "en",
        "toolbar_bg": "#f1f3f6",
        "enable_publishing": false,
        "hide_top_toolbar": false,
        "hide_legend": false,
        "save_image": false,
        "container_id": 'tv-chart-container',
        "overrides": {
            "mainSeriesProperties.style": 1,
            "mainSeriesProperties.candleStyle.upColor": "#26a69a",
            "mainSeriesProperties.candleStyle.downColor": "#ef5350",
            "mainSeriesProperties.candleStyle.borderUpColor": "#26a69a",
            "mainSeriesProperties.candleStyle.borderDownColor": "#ef5350",
            "mainSeriesProperties.candleStyle.wickUpColor": "#26a69a",
            "mainSeriesProperties.candleStyle.wickDownColor": "#ef5350",
            "mainSeriesProperties.candleStyle.drawWick": true,
            "mainSeriesProperties.candleStyle.drawBorder": true,
            "mainSeriesProperties.candleStyle.borderColor": "#26a69a",
            "mainSeriesProperties.candleStyle.borderDownColor": "#ef5350"
        }
    });
    
    // Show container
    chartContainer.style.display = 'block';
}

// Export functions for use in other modules
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        analyzeIndicators,
        getTimeframeStrategy,
        loadChart
    };
}