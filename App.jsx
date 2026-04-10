import React, { useState } from 'react';
import TaxForm from './components/TaxForm';
import TaxResult from './components/TaxResult';
import TaxBreakdown from './components/TaxBreakdown';
import './App.css';

function App() {
  const [taxData, setTaxData] = useState({
    annualIncome: 50000,
    deductions: 12500,
    taxCredits: 2000,
    filingStatus: 'single',
    retirementContribution: 0,
    healthInsurancePremium: 0
  });

  const [calculatedTax, setCalculatedTax] = useState(null);

  const taxBrackets = {
    single: [
      { rate: 0.10, min: 0, max: 11000 },
      { rate: 0.12, min: 11001, max: 44725 },
      { rate: 0.22, min: 44726, max: 95375 },
      { rate: 0.24, min: 95376, max: 182100 },
      { rate: 0.32, min: 182101, max: 231250 },
      { rate: 0.35, min: 231251, max: 578125 },
      { rate: 0.37, min: 578126, max: Infinity }
    ],
    married: [
      { rate: 0.10, min: 0, max: 22000 },
      { rate: 0.12, min: 22001, max: 89450 },
      { rate: 0.22, min: 89451, max: 190750 },
      { rate: 0.24, min: 190751, max: 364200 },
      { rate: 0.32, min: 364201, max: 462500 },
      { rate: 0.35, min: 462501, max: 693750 },
      { rate: 0.37, min: 693751, max: Infinity }
    ],
    headOfHousehold: [
      { rate: 0.10, min: 0, max: 15700 },
      { rate: 0.12, min: 15701, max: 59850 },
      { rate: 0.22, min: 59851, max: 95350 },
      { rate: 0.24, min: 95351, max: 182100 },
      { rate: 0.32, min: 182101, max: 231250 },
      { rate: 0.35, min: 231251, max: 578100 },
      { rate: 0.37, min: 578101, max: Infinity }
    ]
  };

  const calculateTax = (data) => {
    const taxableIncome = Math.max(0, data.annualIncome - data.deductions - data.retirementContribution - data.healthInsurancePremium);
    const brackets = taxBrackets[data.filingStatus];
    
    let totalTax = 0;
    let remainingIncome = taxableIncome;
    let bracketDetails = [];

    for (let bracket of brackets) {
      if (remainingIncome <= 0) break;
      
      const bracketMax = bracket.max === Infinity ? remainingIncome : bracket.max;
      const taxableInBracket = Math.min(remainingIncome, bracketMax - bracket.min + 1);
      const taxForBracket = taxableInBracket * bracket.rate;
      
      if (taxableInBracket > 0) {
        bracketDetails.push({
          rate: bracket.rate,
          amount: taxableInBracket,
          tax: taxForBracket,
          range: `${formatCurrency(bracket.min)} - ${bracket.max === Infinity ? 'Above' : formatCurrency(bracket.max)}`
        });
        totalTax += taxForBracket;
        remainingIncome -= taxableInBracket;
      }
    }

    // Apply tax credits
    const finalTax = Math.max(0, totalTax - data.taxCredits);
    
    // Calculate effective tax rate
    const effectiveRate = data.annualIncome > 0 ? (finalTax / data.annualIncome) * 100 : 0;

    return {
      totalTax: finalTax,
      taxableIncome: taxableIncome,
      grossIncome: data.annualIncome,
      effectiveTaxRate: effectiveRate,
      bracketDetails: bracketDetails,
      afterTaxIncome: data.annualIncome - finalTax,
      totalDeductions: data.deductions + data.retirementContribution + data.healthInsurancePremium
    };
  };

  const handleCalculate = () => {
    const result = calculateTax(taxData);
    setCalculatedTax(result);
  };

  const handleInputChange = (field, value) => {
    setTaxData(prev => ({
      ...prev,
      [field]: parseFloat(value) || 0
    }));
  };

  const formatCurrency = (value) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    }).format(value);
  };

  return (
    <div className="app">
      <header className="app-header">
        <h1>💰 Tax Estimation Tool</h1>
        <p>Calculate your estimated tax liability with precision</p>
      </header>
      
      <div className="app-container">
        <div className="form-section">
          <TaxForm 
            taxData={taxData} 
            onInputChange={handleInputChange}
            onCalculate={handleCalculate}
            formatCurrency={formatCurrency}
          />
        </div>
        
        {calculatedTax && (
          <div className="results-section">
            <TaxResult 
              result={calculatedTax} 
              formatCurrency={formatCurrency}
            />
            <TaxBreakdown 
              result={calculatedTax}
              formatCurrency={formatCurrency}
            />
          </div>
        )}
      </div>
    </div>
  );
}

export default App;