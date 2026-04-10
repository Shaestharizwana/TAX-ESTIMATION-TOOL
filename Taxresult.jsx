import React from 'react';

const TaxResult = ({ result, formatCurrency }) => {
  return (
    <div className="tax-result">
      <h2>Tax Summary</h2>
      <div className="result-grid">
        <div className="result-card">
          <div className="result-label">Gross Income</div>
          <div className="result-value">{formatCurrency(result.grossIncome)}</div>
        </div>
        
        <div className="result-card">
          <div className="result-label">Total Deductions</div>
          <div className="result-value deduction">
            -{formatCurrency(result.totalDeductions)}
          </div>
        </div>
        
        <div className="result-card highlight">
          <div className="result-label">Taxable Income</div>
          <div className="result-value taxable">
            {formatCurrency(result.taxableIncome)}
          </div>
        </div>
        
        <div className="result-card">
          <div className="result-label">Total Tax Liability</div>
          <div className="result-value tax">
            {formatCurrency(result.totalTax)}
          </div>
        </div>
        
        <div className="result-card">
          <div className="result-label">Effective Tax Rate</div>
          <div className="result-value rate">
            {result.effectiveTaxRate.toFixed(1)}%
          </div>
        </div>
        
        <div className="result-card success">
          <div className="result-label">After-Tax Income</div>
          <div className="result-value after-tax">
            {formatCurrency(result.afterTaxIncome)}
          </div>
        </div>
      </div>
    </div>
  );
};

export default TaxResult;