/**
 * Technical Indicators Library for Forex AI Pro
 * Advanced mathematical calculations for professional trading analysis
 */

/**
 * Calculate Money Flow Index (MFI)
 * Measures buying and selling pressure using price and volume
 */
function calculateMFI(high, low, close, volume, period = 14) {
    if (high.length < period + 1) return 50;
    
    const typicalPrice = [];
    const moneyFlow = [];
    const positiveMF = [];
    const negativeMF = [];
    
    // Calculate Typical Price
    for (let i = 0; i < close.length; i++) {
        typicalPrice.push((high[i] + low[i] + close[i]) / 3);
    }
    
    // Calculate Money Flow
    for (let i = 0; i < typicalPrice.length; i++) {
        if (i === 0) {
            moneyFlow.push(typicalPrice[i] * volume[i]);
        } else {
            moneyFlow.push(typicalPrice[i] * volume[i]);
            if (typicalPrice[i] > typicalPrice[i - 1]) {
                positiveMF.push(moneyFlow[i]);
                negativeMF.push(0);
            } else if (typicalPrice[i] < typicalPrice[i - 1]) {
                positiveMF.push(0);
                negativeMF.push(moneyFlow[i]);
            } else {
                positiveMF.push(0);
                negativeMF.push(0);
            }
        }
    }
    
    // Calculate Positive and Negative Money Flow over the period
    const positiveMFSum = [];
    const negativeMFSum = [];
    
    for (let i = period - 1; i < positiveMF.length; i++) {
        let posSum = 0;
        let negSum = 0;
        for (let j = i - period + 1; j <= i; j++) {
            posSum += positiveMF[j] || 0;
            negSum += negativeMF[j] || 0;
        }
        positiveMFSum.push(posSum);
        negativeMFSum.push(negSum);
    }
    
    // Calculate MFI
    const mfiValues = [];
    for (let i = 0; i < positiveMFSum.length; i++) {
        const moneyRatio = positiveMFSum[i] / (negativeMFSum[i] || 1);
        const mfi = 100 - (100 / (1 + moneyRatio));
        mfiValues.push(mfi);
    }
    
    return mfiValues[mfiValues.length - 1] || 50;
}

/**
 * Calculate Relative Strength Index (RSI)
 * Measures the speed and change of price movements
 */
function calculateRSI(prices, period = 14) {
    if (prices.length < period + 1) return 50;
    
    let gains = 0;
    let losses = 0;
    
    // Calculate gains and losses for the initial period
    for (let i = 1; i <= period; i++) {
        const change = prices[i] - prices[i - 1];
        if (change > 0) {
            gains += change;
        } else {
            losses -= change;
        }
    }
    
    let avgGain = gains / period;
    let avgLoss = losses / period;
    
    // Calculate RSI using smoothing method
    let rs = avgGain / (avgLoss || 1);
    let rsi = 100 - (100 / (1 + rs));
    
    // Continue calculating for remaining periods
    for (let i = period + 1; i < prices.length; i++) {
        const change = prices[i] - prices[i - 1];
        let gain = 0;
        let loss = 0;
        
        if (change > 0) {
            gain = change;
        } else {
            loss = -change;
        }
        
        avgGain = ((avgGain * (period - 1)) + gain) / period;
        avgLoss = ((avgLoss * (period - 1)) + loss) / period;
        
        rs = avgGain / (avgLoss || 1);
        rsi = 100 - (100 / (1 + rs));
    }
    
    return rsi;
}

/**
 * Calculate Stochastic Oscillator
 * Compares closing price to price range over a period
 */
function calculateStochastic(high, low, close, kPeriod = 14, dPeriod = 3) {
    if (high.length < kPeriod) return { k: 50, d: 50 };
    
    const highestHigh = [];
    const lowestLow = [];
    
    // Calculate highest high and lowest low over the period
    for (let i = kPeriod - 1; i < high.length; i++) {
        let maxHigh = high[i];
        let minLow = low[i];
        
        for (let j = i - kPeriod + 1; j <= i; j++) {
            if (high[j] > maxHigh) maxHigh = high[j];
            if (low[j] < minLow) minLow = low[j];
        }
        
        highestHigh.push(maxHigh);
        lowestLow.push(minLow);
    }
    
    // Calculate %K
    const kValues = [];
    for (let i = 0; i < highestHigh.length; i++) {
        const currentIndex = i + kPeriod - 1;
        const k = ((close[currentIndex] - lowestLow[i]) / (highestHigh[i] - lowestLow[i] || 1)) * 100;
        kValues.push(k);
    }
    
    // Calculate %D (moving average of %K)
    const dValues = [];
    for (let i = dPeriod - 1; i < kValues.length; i++) {
        let sum = 0;
        for (let j = i - dPeriod + 1; j <= i; j++) {
            sum += kValues[j];
        }
        dValues.push(sum / dPeriod);
    }
    
    return {
        k: kValues[kValues.length - 1] || 50,
        d: dValues[dValues.length - 1] || 50
    };
}

/**
 * Calculate Average Directional Index (ADX)
 * Measures trend strength
 */
function calculateADX(high, low, close, period = 14) {
    if (high.length < period + 1) return 20;
    
    // Calculate +DI and -DI
    const plusDM = [];
    const minusDM = [];
    
    for (let i = 1; i < high.length; i++) {
        const upMove = high[i] - high[i - 1];
        const downMove = low[i - 1] - low[i];
        
        if (upMove > downMove && upMove > 0) {
            plusDM.push(upMove);
            minusDM.push(0);
        } else if (downMove > upMove && downMove > 0) {
            plusDM.push(0);
            minusDM.push(downMove);
        } else {
            plusDM.push(0);
            minusDM.push(0);
        }
    }
    
    // Calculate TR (True Range)
    const tr = [];
    for (let i = 1; i < high.length; i++) {
        const method1 = high[i] - low[i];
        const method2 = Math.abs(high[i] - close[i - 1]);
        const method3 = Math.abs(low[i] - close[i - 1]);
        tr.push(Math.max(method1, method2, method3));
    }
    
    // Calculate moving averages of DM and TR
    let plusDMSum = 0;
    let minusDMSum = 0;
    let trSum = 0;
    
    for (let i = 0; i < period; i++) {
        plusDMSum += plusDM[i] || 0;
        minusDMSum += minusDM[i] || 0;
        trSum += tr[i] || 0;
    }
    
    // Calculate +DI and -DI
    const plusDI = (plusDMSum / (trSum || 1)) * 100;
    const minusDI = (minusDMSum / (trSum || 1)) * 100;
    
    // Calculate DX
    const dx = (Math.abs(plusDI - minusDI) / (plusDI + minusDI || 1)) * 100;
    
    // Calculate ADX
    let adx = dx;
    if (high.length > period) {
        // Simplified ADX calculation
        adx = dx;
    }
    
    return adx;
}

/**
 * Calculate Average True Range (ATR)
 * Measures market volatility
 */
function calculateATR(high, low, close, period = 14) {
    if (high.length < period + 1) return (Math.max(...high) - Math.min(...low)) / 2;
    
    const tr = [];
    
    // Calculate True Range
    for (let i = 1; i < high.length; i++) {
        const method1 = high[i] - low[i];
        const method2 = Math.abs(high[i] - close[i - 1]);
        const method3 = Math.abs(low[i] - close[i - 1]);
        tr.push(Math.max(method1, method2, method3));
    }
    
    // Calculate ATR using simple moving average
    let atrSum = 0;
    for (let i = tr.length - period; i < tr.length; i++) {
        atrSum += tr[i] || 0;
    }
    
    return atrSum / period;
}

/**
 * Calculate Exponential Moving Average (EMA)
 * Type of moving average that gives more weight to recent prices
 */
function calculateEMA(prices, period = 14) {
    if (prices.length < period) return prices[prices.length - 1] || 0;
    
    // Calculate SMA for the first period
    let sma = 0;
    for (let i = 0; i < period; i++) {
        sma += prices[i];
    }
    sma /= period;
    
    // Calculate EMA multiplier
    const multiplier = 2 / (period + 1);
    
    // Calculate EMA
    let ema = sma;
    for (let i = period; i < prices.length; i++) {
        ema = (prices[i] - ema) * multiplier + ema;
    }
    
    return ema;
}

// Export functions for use in other modules
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        calculateMFI,
        calculateRSI,
        calculateStochastic,
        calculateADX,
        calculateATR,
        calculateEMA
    };
}