import React from 'react';

const TaxBreakdown = ({ result, formatCurrency }) => {
  return (
    <div className="tax-breakdown">
      <h3>Tax Bracket Breakdown</h3>
      <div className="brackets-container">
        {result.bracketDetails.map((bracket, index) => (
          <div key={index} className="bracket-item">
            <div className="bracket-range">{bracket.range}</div>
            <div className="bracket-details">
              <span className="bracket-rate">{(bracket.rate * 100).toFixed(0)}%</span>
              <span className="bracket-amount">{formatCurrency(bracket.amount)}</span>
              <span className="bracket-tax">Tax: {formatCurrency(bracket.tax)}</span>
            </div>
            <div className="bracket-progress">
              <div 
                className="bracket-progress-bar"
                style={{ 
                  width: `${(bracket.amount / result.taxableIncome) * 100}%`,
                  backgroundColor: `hsl(${index * 30}, 70%, 50%)`
                }}
              ></div>
            </div>
          </div>
        ))}
      </div>
      
      <div className="tax-insights">
        <h4>Tax Insights</h4>
        <ul>
          <li>💡 Your marginal tax rate is {(result.bracketDetails[result.bracketDetails.length - 1]?.rate * 100).toFixed(0)}%</li>
          <li>💡 Adding ${formatCurrency(1000)} to deductions would save approximately ${formatCurrency(1000 * (result.bracketDetails[result.bracketDetails.length - 1]?.rate || 0.22))}</li>
          <li>💡 Consider maximizing retirement contributions to reduce taxable income</li>
        </ul>
      </div>
    </div>
  );
};

export default TaxBreakdown;