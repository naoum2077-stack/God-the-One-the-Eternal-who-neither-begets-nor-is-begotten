/**
 * Main Application Controller
 * Orchestrates the entire ForexAI Pro system
 */

// Global variables
let API_KEY = 'd64fffadfa3942409352e31b63b874fa'; // Default API key

// DOM Elements
let pairSelect, timeframeSelect, analyzeBtn, resultDiv, predictionText, confidencePercent;
let apiKeyInput, updateApiKeyBtn, statusMessage, chartContainer, technicalAnalysis;
let indicatorsAnalysis, strategyInfo, timeframesContainer;
let mfiValue, rsiValue, stochValue, adxValue, atrValue;

/**
 * Show status message to user
 */
function showStatus(message, type) {
    statusMessage.textContent = message;
    statusMessage.className = 'status';
    
    if (type === 'loading') {
        statusMessage.classList.add('loading');
    } else if (type === 'error') {
        statusMessage.classList.add('error');
    }
    
    statusMessage.style.display = 'block';
    setTimeout(() => { statusMessage.style.display = 'none'; }, 5000);
}

/**
 * Initialize the application
 */
function initApp() {
    // Get DOM elements
    pairSelect = document.getElementById('pair-select');
    timeframeSelect = document.getElementById('timeframe-select');
    analyzeBtn = document.getElementById('analyze-btn');
    resultDiv = document.getElementById('analysis-result');
    predictionText = document.getElementById('prediction-text');
    confidencePercent = document.getElementById('confidence-percent');
    apiKeyInput = document.getElementById('api-key-input');
    updateApiKeyBtn = document.getElementById('update-api-key-btn');
    statusMessage = document.getElementById('status-message');
    chartContainer = document.getElementById('tradingview-chart');
    technicalAnalysis = document.getElementById('technical-analysis');
    indicatorsAnalysis = document.getElementById('indicators-analysis');
    strategyInfo = document.getElementById('strategy-info');
    timeframesContainer = document.getElementById('timeframes');
    
    // Indicator value elements
    mfiValue = document.getElementById('mfi-value');
    rsiValue = document.getElementById('rsi-value');
    stochValue = document.getElementById('stoch-value');
    adxValue = document.getElementById('adx-value');
    atrValue = document.getElementById('atr-value');
    
    // Event listeners
    analyzeBtn.addEventListener('click', performAnalysis);
    updateApiKeyBtn.addEventListener('click', updateApiKey);
    pairSelect.addEventListener('change', hideResults);
    
    // Timeframe button events
    timeframesContainer.addEventListener('click', (e) => {
        if (e.target.classList.contains('timeframe-btn')) {
            timeframeSelect.value = e.target.dataset.timeframe;
            
            // Update active classes
            document.querySelectorAll('.timeframe-btn').forEach(btn => {
                btn.classList.remove('active');
            });
            e.target.classList.add('active');
            
            // Hide previous results
            hideResults();
        }
    });
    
    // Load TradingView library
    loadTradingViewLibrary();
    
    // Activate default timeframe
    document.querySelector('.timeframe-btn[data-timeframe="1h"]').classList.add('active');
}

/**
 * Perform professional trading analysis
 */
async function performAnalysis() {
    // Hide previous results
    hideResults();
    
    const pair = pairSelect.value;
    const timeframe = timeframeSelect.value;
    
    if (!pair || !timeframe) {
        showStatus("Please select a currency pair and timeframe.", 'error');
        return;
    }
    
    showStatus(`Performing professional analysis of ${pair} on ${timeframe} timeframe...`, 'loading');
    
    try {
        // 1. Fetch data from API
        const response = await fetch(
            `https://api.twelvedata.com/time_series?symbol=${pair}&interval=${timeframe}&apikey=${API_KEY}&outputsize=100&format=JSON`
        );
        const data = await response.json();
        
        if (data.status === 'error' || !data.values || data.values.length < 30) {
            throw new Error(data.status ? data.status : 'Insufficient data for analysis');
        }
        
        // 2. Process data
        const values = data.values.reverse(); // Oldest to newest
        const opens = values.map(item => parseFloat(item.open));
        const highs = values.map(item => parseFloat(item.high));
        const lows = values.map(item => parseFloat(item.low));
        const closes = values.map(item => parseFloat(item.close));
        const volumes = values.map(item => parseFloat(item.volume) || 1);
        
        const currentPrice = closes[closes.length - 1];
        
        // 3. Calculate indicators
        const mfi = calculateMFI(highs, lows, closes, volumes);
        const rsi = calculateRSI(closes);
        const stochastic = calculateStochastic(highs, lows, closes);
        const adx = calculateADX(highs, lows, closes);
        const atr = calculateATR(highs, lows, closes);
        const ema = calculateEMA(closes);
        
        // 4. Display indicators
        mfiValue.textContent = mfi.toFixed(2);
        rsiValue.textContent = rsi.toFixed(2);
        stochValue.textContent = `${stochastic.k.toFixed(2)}, ${stochastic.d.toFixed(2)}`;
        adxValue.textContent = adx.toFixed(2);
        atrValue.textContent = atr.toFixed(5);
        
        // Color code indicators
        mfiValue.className = 'indicator-value ' + (mfi < 30 ? 'up' : mfi > 70 ? 'down' : '');
        rsiValue.className = 'indicator-value ' + (rsi < 30 ? 'up' : rsi > 70 ? 'down' : '');
        adxValue.className = 'indicator-value ' + (adx > 25 ? 'up' : '');
        
        // 5. Analyze indicators
        const indicatorData = {
            mfi, rsi, 
            stochK: stochastic.k, 
            stochD: stochastic.d, 
            adx, atr, ema, 
            currentPrice
        };
        
        const analysis = analyzeIndicators(indicatorData);
        
        // 6. Display results
        predictionText.textContent = `Predicted Direction: ${analysis.signal}`;
        confidencePercent.textContent = `${analysis.confidence}%`;
        
        // Set result styling
        resultDiv.className = 'result';
        if (analysis.signal === "BUY") {
            resultDiv.classList.add('prediction-up');
        } else if (analysis.signal === "SELL") {
            resultDiv.classList.add('prediction-down');
        } else {
            resultDiv.classList.add('prediction-wait');
        }
        
        resultDiv.style.display = 'block';
        
        // 7. Display indicator analysis
        indicatorsAnalysis.innerHTML = '<ul>' + analysis.signals.map(signal => `<li>${signal}</li>`).join('') + '</ul>';
        
        // 8. Display timeframe strategy
        const timeframeStrategy = getTimeframeStrategy(timeframe);
        strategyInfo.innerHTML = `
            <p><strong>Strategy:</strong> ${timeframeStrategy.name}</p>
            <p><strong>Description:</strong> ${timeframeStrategy.description}</p>
            <p><strong>Risk Level:</strong> ${timeframeStrategy.risk}</p>
            <p><strong>Position Size:</strong> ${timeframeStrategy.positionSize}</p>
        `;
        
        technicalAnalysis.style.display = 'block';
        
        // 9. Load chart
        loadChart(pair, timeframe);
        
        showStatus(`Analysis complete for ${pair} on ${timeframe} timeframe.`, 'loading');
        setTimeout(() => { statusMessage.style.display = 'none'; }, 3000);
        
    } catch (error) {
        console.error("Analysis error:", error);
        showStatus(`Analysis failed: ${error.message}`, 'error');
    }
}

/**
 * Update API key
 */
function updateApiKey() {
    const newKey = apiKeyInput.value.trim();
    if (newKey) {
        API_KEY = newKey;
        showStatus('API key updated successfully.', 'loading');
        setTimeout(() => { statusMessage.style.display = 'none'; }, 2000);
        apiKeyInput.value = '';
    } else {
        showStatus('Please enter a valid API key.', 'error');
    }
}

/**
 * Hide analysis results
 */
function hideResults() {
    resultDiv.style.display = 'none';
    technicalAnalysis.style.display = 'none';
    chartContainer.style.display = 'none';
}

/**
 * Load TradingView library
 */
function loadTradingViewLibrary() {
    if (document.getElementById('tradingview-widget-copyright')) return;
    
    const script = document.createElement('script');
    script.id = 'tradingview-widget-loading-script';
    script.src = 'https://s3.tradingview.com/tv.js';
    script.type = 'text/javascript';
    script.onload = function() {
        // TradingView library loaded
    };
    document.head.appendChild(script);
}

// Initialize app when DOM is loaded
document.addEventListener('DOMContentLoaded', initApp);

// Fallback initialization
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initApp);
} else {
    initApp();
}